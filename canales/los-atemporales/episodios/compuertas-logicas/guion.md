---
canal: los-atemporales
tipo: ciencia
tema: ¿Cómo toman decisiones los circuitos electrónicos? El lenguaje de los bits y las compuertas lógicas
slug: compuertas-logicas
duracion_objetivo: 9 min
creado_para_ninos: false
publico: bachillerato (8.º a 11.º)
estilo: blueprint
elenco: Profe Edwin, Tempo · invitados: George Boole y Claude Shannon
voces: tempo
estado: aprobado   # Edwin, 30 nov 2026
publicacion: mié 14 abr 2027, 4:00 p. m.
siguiente_video: paradoja-cumpleanos
---

<!-- Cuentas verificadas con Python (ficha.md). Cierre de la serie de electrónica: pila → componentes → compuertas. -->

## ESCENA 01 · Gancho
[VISUAL] Fondo normal. Un microondas: la puerta está abierta y alguien presiona «iniciar»… no pasa nada. Se cierra la puerta, se presiona «iniciar»: funciona. Transición: el microondas se convierte en un plano azul con dos interruptores en fila y la etiqueta «Y».
[VOZ]
Abres la puerta del microondas, presionas iniciar… y no pasa nada. Cierras la puerta, presionas otra vez, y empieza a calentar. El microondas acaba de tomar una decisión: solo funciono si la puerta está cerrada y si presionaste el botón. No tiene cerebro. Tiene compuertas lógicas. Y con esas mismas compuertas, multiplicadas por miles de millones, funciona tu celular.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla con el portal y Tempo. Título «¿Cómo DECIDEN los circuitos?». Etiqueta «Electrónica · 8.º a 11.º». Tempo en modo plano con su pantalla llena de unos y ceros. Cajetín: «LOS ATEMPORALES · COMPUERTAS LÓGICAS · PLANO 01/12».
[VOZ]
[cheerfully] ¡Hola, atemporales! Bienvenidos al canal donde lo que aprendes no pasa de moda. Soy el profe Edwin, y este video es para estudiantes de octavo a once. Es el último de nuestra serie de electrónica. Vimos la pila, y luego el transistor, que funciona como un interruptor. Hoy vamos a combinar interruptores para que los circuitos tomen decisiones.
{tempo}Cero uno uno cero. Traducción: por fin hablaremos mi idioma.{/tempo}
Exacto, Tempo. Y al final, un reto de lógica con una luz de jardín.

## ESCENA 03 · El bit: encendido o apagado
[VISUAL] PLANO: un interruptor con dos posiciones: «0 = apagado = falso» y «1 = encendido = verdadero». Luego 8 interruptores en fila: «1 byte = 8 bits = 256 combinaciones». La letra «A» aparece como «01000001».
[VOZ]
Empecemos por la pieza más pequeña de la información: el bit. Un bit solo puede tener dos valores: cero o uno. Para un circuito, cero significa apagado, sin voltaje, o falso. Y uno significa encendido, con voltaje, o verdadero. Parece muy poco, ¿verdad? Pero si juntas ocho bits, tienes un byte, y un byte puede formar doscientas cincuenta y seis combinaciones distintas. Con eso alcanza para representar todas las letras, los números y los signos. Por ejemplo, para el computador, la letra A mayúscula es cero, uno, cero, cero, cero, cero, cero, uno. Todo lo que ves en una pantalla, al final, son unos y ceros.

## ESCENA 04 · La compuerta NOT: la que lleva la contraria
[VISUAL] PLANO: símbolo de la compuerta NOT (triángulo con un círculo). Tabla de verdad: «entra 0 → sale 1 · entra 1 → sale 0». Ejemplo: sensor de luz y lámpara del alumbrado público: «de día (1) → lámpara apagada (0) · de noche (0) → lámpara encendida (1)».
[VOZ]
Ahora las compuertas. Una compuerta lógica es un circuito pequeño, hecho con transistores, que recibe bits y entrega un bit como respuesta. La más sencilla es la compuerta NOT, que en español quiere decir no. Lleva la contraria. Si le entra un uno, sale un cero. Si le entra un cero, sale un uno. ¿Dónde se usa? Piensa en el alumbrado público. Tiene un sensor que detecta si es de día. Si es de día, el sensor da uno, y la compuerta NOT lo convierte en cero: la lámpara se apaga. Cuando llega la noche, el sensor da cero, y la lámpara recibe un uno: se enciende.

## ESCENA 05 · La compuerta AND: las dos condiciones
[VISUAL] PLANO: dos interruptores en serie con un LED. Símbolo AND (forma de «D»). Tabla de verdad: «0 0 → 0 · 0 1 → 0 · 1 0 → 0 · 1 1 → 1». Ejemplo: el microondas: «puerta cerrada Y botón».
[VOZ]
Segunda compuerta: AND, que quiere decir y. La salida solo es uno si las dos entradas son uno. Si cualquiera de las dos es cero, la salida es cero. Imagina dos interruptores puestos en fila, uno detrás del otro, con una bombilla al final. La corriente solo llega a la bombilla si los dos están cerrados. Eso es una AND. Su tabla de verdad, que es la lista de todas las posibilidades, tiene cuatro filas: cero y cero da cero, cero y uno da cero, uno y cero da cero, y solo uno y uno da uno. El microondas del principio usa esta lógica: funciona si la puerta está cerrada y presionaste el botón.

## ESCENA 06 · La compuerta OR: al menos una
[VISUAL] PLANO: dos interruptores en paralelo con un LED. Símbolo OR (forma de escudo curvo). Tabla de verdad: «0 0 → 0 · 0 1 → 1 · 1 0 → 1 · 1 1 → 1». Ejemplo: el timbre de un bus con dos botones: «adelante O atrás».
[VOZ]
Tercera compuerta: OR, que quiere decir o. La salida es uno si al menos una de las entradas es uno. Ahora imagina dos interruptores puestos uno al lado del otro, en paralelo. La corriente tiene dos caminos, y basta con que uno esté cerrado para que la bombilla se encienda. Su tabla de verdad: cero o cero da cero, y todas las demás dan uno, incluido uno o uno. Piensa en un bus con dos botones de parada, uno adelante y otro atrás. El timbre suena si alguien presiona el de adelante, o el de atrás, o los dos al mismo tiempo. Eso es una OR.

## ESCENA 07 · El error típico: el «o» del lenguaje y el «o» de la lógica
[VISUAL] PLANO: un mesero pregunta «¿té o café?» y la persona elige solo uno: «XOR (o exclusivo)». Al lado, la tabla de OR con la fila «1 1 → 1» resaltada: «En lógica, OR incluye los dos». Bloques de Scratch: «si ‹tocando enemigo› o ‹no tiene escudo›» tachado ✗ y «si ‹tocando enemigo› y ‹no tiene escudo›» ✓.
[VOZ]
Aquí viene el error típico. En el lenguaje de todos los días, cuando alguien pregunta: ¿quieres té o café?, normalmente esperas que elijas uno solo. Pero en lógica, la compuerta OR también acepta los dos. Al «o» que solo acepta uno se le llama o exclusivo, o XOR.
<!-- APORTE: confirmado por Edwin 30 nov 2026 -->
En mis clases de Scratch esto aparece muchísimo. Los estudiantes programan: si toca al enemigo, o no tiene escudo, pierde una vida. ¡Y el personaje pierde vidas aunque tenga el escudo puesto! Cuando hacemos la tabla de verdad en la pizarra, se dan cuenta de que necesitaban una y, no una o. Programar es, en gran parte, pensar con lógica.

## ESCENA 08 · Experimento: AND y OR con interruptores
[VISUAL] PLANO para el laboratorio: una pila de 9 V, una resistencia de 470 Ω, un LED y dos pulsadores. Montaje 1: pulsadores en serie = AND (el LED solo prende con los dos). Montaje 2: pulsadores en paralelo = OR (prende con cualquiera). Tabla para llenar en la libreta. FOTO: un chip de compuertas lógicas sobre una protoboard.
[VOZ]
Puedes construir tus propias compuertas en el laboratorio, con ayuda de tu profesor. Necesitas una pila de nueve voltios, una resistencia de cuatrocientos setenta ohmios, que ya calculamos en el video anterior, un LED y dos pulsadores. Primero, pon los dos pulsadores en serie, uno después del otro. Prueba las cuatro combinaciones y anota en una tabla cuándo se enciende el LED. Acabas de construir una AND. Ahora ponlos en paralelo, uno al lado del otro, y repite la prueba. Eso es una OR. Los computadores no usan pulsadores, sino transistores diminutos, pero la lógica es exactamente la misma.

## ESCENA 09 · Aplicación: cómo suma un computador
[VISUAL] PLANO: suma en binario: «0 + 0 = 0 · 0 + 1 = 1 · 1 + 0 = 1 · 1 + 1 = 10». Circuito semisumador: una compuerta XOR da la «suma» y una AND da el «acarreo». Tabla de verdad del semisumador. Muchos semisumadores en cadena forman un sumador de 8 bits.
[VOZ]
Ahora, la magia. ¿Cómo suma un computador? En binario solo hay dos dígitos, así que uno más uno no puede dar dos. Da diez, que se lee uno cero: escribo cero y me llevo uno, como cuando sumas nueve más uno en decimal. Mira la tabla. La cifra de la suma vale uno cuando una sola de las entradas vale uno: eso es una XOR. Y el número que me llevo, el acarreo, vale uno solo cuando las dos entradas valen uno: eso es una AND. Con una XOR y una AND construyes un circuito que suma dos bits. Si encadenas muchos, sumas números enormes. Con sumas se hacen restas y multiplicaciones. Y así, de compuerta en compuerta, se construye un procesador.

## ESCENA 10 · Caso actual: un ChatGPT dentro de Minecraft
[VISUAL] Tempo trae la tarjeta: «Septiembre de 2025 · CraftGPT · Un modelo de lenguaje hecho solo con circuitos de redstone · ≈ 439 millones de bloques · 5 millones de parámetros · ≈ 2 horas por respuesta». Un mundo de bloques visto desde muy arriba, cubierto de circuitos. Una respuesta que aparece letra por letra.
[VOZ]
{tempo}Archivo de septiembre de dos mil veinticinco: alguien construyó un pequeño ChatGPT dentro de un videojuego.{/tempo}
Así es. Un creador de videos llamado sammyuri construyó, dentro de Minecraft, un modelo de lenguaje, como una versión diminuta de un chatbot. Lo hizo solo con redstone, que son los circuitos del juego. Con redstone se pueden construir compuertas NOT, AND y OR, y con ellas, todo lo demás. Su construcción usa unos cuatrocientos treinta y nueve millones de bloques. Y es lentísima: aun acelerando el juego miles de veces, tarda unas dos horas en responder una frase sencilla. Pero demuestra algo que acabas de aprender: si tienes suficientes compuertas lógicas, puedes construir cualquier computador.

## ESCENA 11 · Curiosidad histórica: Boole y Shannon
[VISUAL] Fondo normal. Portal del tiempo a dos épocas. 1854, Irlanda: George Boole escribe un libro en el que las ideas «verdadero» y «falso» se vuelven 1 y 0. Etiqueta «HISTORIA · George Boole». 1937, MIT: un joven Claude Shannon frente a un tablero de relés que hacen clic. Etiqueta «HISTORIA · Claude Shannon». FOTO: retrato de George Boole (dominio público). FOTO: un relé electromecánico antiguo.
[VOZ]
{tempo}¡Portal del tiempo, activado! Dos paradas: mil ochocientos cincuenta y cuatro, y mil novecientos treinta y siete.{/tempo}
Primera parada: Irlanda. El matemático George Boole quería escribir las leyes del pensamiento con matemáticas. Inventó un álgebra donde solo hay dos valores, verdadero y falso, que hoy escribimos como uno y cero, y operaciones como y, o, y no. En su época, parecía pura filosofía. Segunda parada: Estados Unidos. Un estudiante de veintiún años, Claude Shannon, se dio cuenta de que los interruptores eléctricos podían seguir exactamente el álgebra de Boole. Lo escribió en su tesis de maestría, y con esa idea nació el diseño de los circuitos digitales. Un libro de lógica y una tesis: de ahí viene tu computador.

## ESCENA 12 · Reto final: la luz del jardín
[VISUAL] PLANO: una luz de jardín con dos sensores: «movimiento» y «de día». Circuito: «movimiento AND (NOT de día)». Situación: «Hay movimiento (1) · Es de día (1)». Opciones: «A) Se enciende · B) No se enciende». Cuenta regresiva de 5 s. Respuesta: B, con «NOT 1 = 0 → 1 AND 0 = 0».
[VOZ]
Tu reto. Una luz de jardín tiene dos sensores: uno de movimiento y uno que detecta si es de día. Su circuito es: movimiento AND, NOT de día. Es decir, se enciende si hay movimiento y no es de día. Ahora, una persona pasa caminando al mediodía. Hay movimiento: uno. Es de día: uno. ¿La luz se enciende? A: sí. B: no. Cinco segundos. ¡La respuesta es la B! Primero, NOT de uno da cero. Luego, uno AND cero da cero. La luz se queda apagada, y así ahorra energía. Pregunta extra para los comentarios: ¿qué pasa si la persona pasa a medianoche? Escribe la tabla de verdad completa.

## ESCENA 13 · Resumen y cierre
[VISUAL] Tres tarjetas en plano con los símbolos: «1. Bit = 0 o 1 (apagado o encendido)» · «2. NOT invierte · AND necesita las dos · OR necesita al menos una» · «3. Con compuertas se suma, y con sumas se construye un procesador». Cajetín «PLANO 12/12 · FIN DE LA SERIE DE ELECTRÓNICA».
[VOZ]
Repasemos. Uno: un bit es un cero o un uno, apagado o encendido. Dos: la compuerta NOT invierte, la AND necesita que las dos entradas sean uno, y la OR, que al menos una lo sea. Tres: combinando compuertas, un circuito puede sumar, y con sumas se construye un procesador. Así termina nuestra serie de electrónica: de una pila a un computador. En el próximo video, una paradoja de probabilidad: ¿cuántas personas hacen falta para que dos cumplan años el mismo día? [cheerfully] Recuerda: lo que aprendes hoy, te sirve siempre.
