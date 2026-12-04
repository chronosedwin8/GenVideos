---
canal: los-atemporales
tipo: ciencia
tema: ¿Cómo calcular la altura de un avión desde dos puntos en la Tierra?
slug: altura-avion-triangulacion
duracion_objetivo: 9 min
creado_para_ninos: false
publico: bachillerato (10.º a 11.º)
estilo: blueprint
elenco: Profe Edwin, Tempo · invitado: Willebrord Snellius
voces: tempo
estado: aprobado   # Edwin, 30 nov 2026
publicacion: mié 28 abr 2027, 4:00 p. m.
siguiente_video: infinitos-mas-grandes
---

<!-- Cuentas verificadas con Python (ficha.md). Observación de Edwin: triangulación desde dos puntos; no insinuar que los pilotos calculan así. -->

## ESCENA 01 · Gancho
[VISUAL] Fondo normal. Un avión cruza el cielo azul con su estela blanca. Dos estudiantes, muy separados, lo miran desde el suelo. Transición: plano azul con el avión arriba, dos observadores abajo y la cota «h = ?». FOTO: un avión comercial a gran altura con su estela.
[VOZ]
Un avión pasa sobre tu colegio, dejando una línea blanca en el cielo. ¿A qué altura vuela? No puedes subir hasta allá con una cinta métrica, y no tienes acceso a sus instrumentos. Pero si tú y un amigo lo miran al mismo tiempo, desde dos lugares distintos, y miden un ángulo cada uno, pueden calcular su altura. Esa técnica se llama triangulación. Y con ella se hicieron los primeros mapas precisos del mundo.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla con el portal y Tempo. Título «La altura de un AVIÓN desde la Tierra». Etiqueta «Trigonometría · 10.º y 11.º». Tempo en modo plano vuela junto al avión dibujado. Cajetín: «LOS ATEMPORALES · TRIANGULACIÓN · PLANO 01/12».
[VOZ]
[cheerfully] ¡Hola, atemporales! Bienvenidos al canal donde lo que aprendes no pasa de moda. Soy el profe Edwin, y este video es para estudiantes de décimo y once. Es el tercero de nuestra serie de trigonometría. Con el árbol, conocíamos la distancia hasta la base. Con el avión, no sabemos dónde está su base. Por eso hoy necesitamos dos observadores, y un poquito más de trigonometría.
{tempo}Puedo volar hasta el avión y preguntarle. Pero el método de ustedes es más elegante.{/tempo}
Gracias, Tempo. Al final te dejo un reto con dos ángulos iguales.

## ESCENA 03 · El problema: no conocemos la distancia horizontal
[VISUAL] PLANO: un solo observador mira el avión con un ángulo α. La línea de mirada se prolonga, pero el avión podría estar en cualquier punto de esa línea: cerca y bajo, o lejos y alto. Tres aviones posibles sobre la misma línea, con signos de interrogación.
[VOZ]
Primero, entendamos el problema. En el video del árbol medíamos la distancia hasta el tronco y el ángulo de elevación, y con la tangente encontrábamos la altura. Pero con un avión no puedes caminar hasta el punto que está justo debajo de él. Si solo tienes un ángulo, tienes una línea de mirada, y el avión podría estar en cualquier punto de esa línea. Podría estar cerca y bajo, o lejos y muy alto. Un solo ángulo no basta. Necesitamos otra línea que se cruce con la primera. Y el punto donde las dos líneas se cruzan es exactamente donde está el avión.

## ESCENA 04 · Dos observadores, un triángulo
[VISUAL] PLANO: observadores A y B en el suelo, separados por una base conocida «d». El avión P en el aire, entre los dos. Ángulos de elevación «α» en A y «β» en B. Punto Q justo debajo del avión; la base se divide en «x» y «d − x». Dos triángulos rectángulos resaltados.
[VOZ]
Ahora pongamos dos observadores, A y B, separados por una distancia conocida en el suelo. A esa distancia la llamamos la base. El avión pasa por encima, entre los dos. Al mismo tiempo, A mide su ángulo de elevación, alfa, y B mide el suyo, beta. Ahora imagina un punto en el suelo justo debajo del avión. Ese punto divide la base en dos pedazos: uno desde A y otro desde B. Y la altura del avión forma, con cada pedazo, un triángulo rectángulo. Tenemos dos triángulos que comparten la misma altura. Ese es el truco.

## ESCENA 05 · La fórmula de la triangulación
[VISUAL] PLANO: ecuaciones en cian. «x = h · cot α» y «d − x = h · cot β». Se suman: «d = h · (cot α + cot β)». Se despeja, en amarillo: «h = d / (cot α + cot β)». Tarjeta: «cot = cotangente = 1 / tangente».
[VOZ]
Vamos con las ecuaciones. En el triángulo de A, la tangente de alfa es la altura sobre el primer pedazo de la base. Entonces, ese pedazo es la altura dividida entre la tangente de alfa. A uno dividido entre la tangente se le llama cotangente. Con B pasa lo mismo: el segundo pedazo es la altura por la cotangente de beta. Ahora, los dos pedazos juntos forman la base completa. Sumamos, y la base es igual a la altura por la suma de las dos cotangentes. Despejamos: la altura es la base dividida entre la suma de las cotangentes. Con dos ángulos y una distancia en el suelo, tenemos la altura del avión.

## ESCENA 06 · Un ejemplo con números
[VISUAL] PLANO: «d = 16 km · α = 45° · β = 60°». «cot 45° = 1 · cot 60° ≈ 0,577». «h = 16 / 1,577 ≈ 10,1 km» en amarillo. Comparación de escala: el avión a 10 km junto al pico Cristóbal Colón (5,7 km) de la Sierra Nevada de Santa Marta.
[VOZ]
Probemos con números. Dos observadores están a dieciséis kilómetros uno del otro, y se comunican por teléfono. Cuando el avión pasa entre ellos, cuentan tres, dos, uno, y miden al mismo tiempo. Uno mide cuarenta y cinco grados, y el otro, sesenta. La cotangente de cuarenta y cinco grados es uno. La de sesenta es más o menos cero coma cinco siete siete. Sumamos: uno coma cinco siete siete. Dieciséis entre uno coma cinco siete siete da unos diez coma uno kilómetros. ¡Esa es la altura típica a la que vuelan los aviones comerciales! Casi el doble del pico más alto de Colombia.

## ESCENA 07 · Otra forma: la ley de senos
[VISUAL] PLANO: el triángulo A-B-P completo. Ángulos: «α en A · β en B · 180° − α − β en P». Ley de senos en cian: «AP / sen β = d / sen(α + β)». Luego «h = AP · sen α». Resultado: «10,14 km ✓ (igual)».
[VOZ]
Hay otra forma de resolverlo, que te servirá cuando los observadores no estén alineados de una forma tan sencilla. Mira el triángulo grande formado por A, B y el avión. Conocemos un lado, la base, y dos ángulos, alfa y beta. El tercer ángulo, el del avión, es ciento ochenta menos alfa menos beta. Con la ley de senos, que relaciona cada lado con el seno del ángulo opuesto, calculamos la distancia de A hasta el avión. Y después, la altura es esa distancia por el seno de alfa. Si haces la cuenta, da otra vez diez coma uno kilómetros. Dos caminos distintos, la misma respuesta: así sabes que lo hiciste bien.

## ESCENA 08 · El error típico: medir a destiempo
[VISUAL] PLANO: un avión que se mueve a «≈ 250 m por segundo». Observador A mide en t = 0 s; observador B mide en t = 6 s: el avión ya avanzó 1,5 km, y los dos ángulos corresponden a posiciones distintas: «✗». Luego, ambos miden en «3, 2, 1… ¡ya!»: «✓». Segunda tarjeta: «✗ cot α + cot β cuando los dos están del MISMO lado».
[VOZ]
Ahora el error más común.
<!-- APORTE: confirmado por Edwin 30 nov 2026 -->
Esto lo practicamos con un dron, o con una cometa, en la cancha del colegio. Ponemos un grupo en cada extremo. Y el primer intento siempre falla, porque cada grupo mide cuando quiere. Un avión comercial avanza unos doscientos cincuenta metros cada segundo, así que unos segundos de diferencia lo cambian todo. Desde entonces, contamos tres, dos, uno por el celular, y medimos juntos. Además, el dron muestra su altura en el control, y así comprobamos el cálculo. El otro error es usar la misma fórmula cuando los dos observadores están del mismo lado del avión. En ese caso, las cotangentes se restan, no se suman.

## ESCENA 09 · Aplicación: así se mide en la vida real
[VISUAL] PLANO: la cabina de un avión con un altímetro barométrico «presión → altura», un radioaltímetro que rebota una señal en el suelo, y el GPS. Un transpondedor envía la altura: «ADS-B». Una antena en el techo de una casa recibe la señal. FOTO: una antena receptora de ADS-B en un techo. Tarjeta: «La triangulación sirve para mapas, topografía, satélites y localización».
[VOZ]
Seamos claros: los pilotos no calculan su altura así. Los aviones tienen un altímetro, que mide la presión del aire: cuanto más alto, menos presión. Cerca del suelo usan un radioaltímetro, que envía una señal hacia abajo y mide cuánto tarda en volver. Y también tienen GPS. Además, un aparato llamado transpondedor transmite la altura y la posición del avión, y cualquier persona con una antena puede recibir esos datos. Entonces, ¿para qué sirve la triangulación? Para muchísimas cosas: hacer mapas, medir terrenos, ubicar montañas, localizar señales y verificar mediciones. Y para que tú compruebes, con matemáticas, lo que dicen los instrumentos.

## ESCENA 10 · Caso actual: el día con más vuelos de la historia
[VISUAL] Tempo trae la tarjeta: «23 de julio de 2026 · Flightradar24 · Récord: 153 359 vuelos comerciales en un día». Un mapa del mundo lleno de aviones amarillos. Zoom en plano: tres antenas reciben la señal de un avión en tiempos distintos: «Multilateración (MLAT)».
[VOZ]
{tempo}Archivo de julio de dos mil veintiséis: el día con más vuelos comerciales jamás registrado.{/tempo}
Así es. El veintitrés de julio de dos mil veintiséis, la plataforma Flightradar24 registró ciento cincuenta y tres mil trescientos cincuenta y nueve vuelos comerciales en un solo día. Un récord. ¿Y cómo los sigue? La mayoría de los aviones transmiten su posición y su altura. Pero algunos no lo hacen. Para esos, el sistema usa algo muy parecido a lo que aprendiste hoy: varias antenas reciben la misma señal del avión en instantes un poquito distintos, y con esas diferencias de tiempo se calcula dónde está. Se llama multilateración. Es la idea de la triangulación, llevada al mundo digital.

## ESCENA 11 · Curiosidad histórica: el Eratóstenes holandés
[VISUAL] Fondo normal. Portal del tiempo hacia los Países Bajos, 1615. Etiqueta «HISTORIA · Willebrord Snellius». Un matemático con cuello de encaje, un cuadrante grande y una cadena de medir. Mapa con una cadena de triángulos que une ciudades, de torre de iglesia a torre de iglesia. Libro: «Eratosthenes Batavus, 1617». FOTO: un cuadrante astronómico antiguo.
[VOZ]
{tempo}¡Portal del tiempo, activado! Destino: Países Bajos, año mil seiscientos quince.{/tempo}
Aquí está Willebrord Snellius, un matemático holandés. Quería medir la distancia entre dos ciudades muy lejanas con mucha precisión. Medir todo el camino con cadenas era casi imposible. Entonces midió con cuidado una sola base corta, y desde ahí fue midiendo ángulos entre las torres de las iglesias, que se veían desde lejos. Formó una cadena de unos treinta y tres triángulos, y con la trigonometría calculó todas las distancias. Su libro se llamó Eratosthenes Batavus, el Eratóstenes holandés, en honor al sabio que midió la Tierra en nuestro video anterior. Durante siglos, así se hicieron los mapas.

## ESCENA 12 · Reto final
[VISUAL] PLANO: dos observadores separados «d = 10 km», con el avión entre ellos. Los dos miden «45°». Opciones: «A) 5 km · B) 10 km · C) 7,1 km». Cuenta regresiva de 5 s. Respuesta: A, con «h = 10 / (1 + 1) = 5 km». Nota: «Con ángulos iguales, el avión está justo en la mitad».
[VOZ]
Tu reto. Dos observadores están separados diez kilómetros, y el avión pasa entre ellos. Los dos miden, al mismo tiempo, un ángulo de elevación de cuarenta y cinco grados. ¿A qué altura vuela el avión? A: cinco kilómetros. B: diez kilómetros. C: siete coma un kilómetros. Cinco segundos. ¡La respuesta es la A! La cotangente de cuarenta y cinco es uno, así que la altura es diez entre uno más uno: cinco kilómetros. Además, como los ángulos son iguales, el avión está justo en la mitad, a cinco kilómetros de cada uno. Quien eligió la C multiplicó por el seno. Cuéntame en los comentarios cómo lo resolviste.

## ESCENA 13 · Resumen y cierre
[VISUAL] Tres tarjetas en plano: «1. Un ángulo no basta: se necesitan dos observadores» · «2. h = d / (cot α + cot β), o con la ley de senos» · «3. Medir al mismo tiempo». Cajetín «PLANO 12/12».
[VOZ]
Repasemos. Uno: con un solo ángulo no sabes dónde está el avión; necesitas dos observadores y una base conocida. Dos: la altura es la base dividida entre la suma de las cotangentes, y puedes comprobarla con la ley de senos. Tres: los dos ángulos se miden al mismo tiempo. En el próximo video, una pregunta que parece de ciencia ficción: ¿existen infinitos más grandes que otros? Y después cerraremos la serie de trigonometría con el seno y el coseno. [cheerfully] Recuerda: lo que aprendes hoy, te sirve siempre.
