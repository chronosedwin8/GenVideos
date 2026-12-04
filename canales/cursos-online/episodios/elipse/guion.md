---
canal: cursos-online
tipo: ejercicio
termino: Elementos de una elipse (focos, vértices y excentricidad)
slug: elipse
duracion_objetivo: sin límite (≈ 18 min estimados)
voces: [principal]
creado_para_ninos: false
contenido_sintetico: true
estado: aprobado   # aprobado por Edwin el 4 dic 2026
---

<!--
FORMATO:
- [PIZARRA] → líneas exactas del tablero en LaTeX (KaTeX), una por línea, en el orden en que se escriben.
              Lo que va después de «%%» es la nota de justificación al margen (no es parte de la fórmula).
- [GRAFICA] → curva exacta, ventana de los ejes y elementos que se marcan.
- [VISUAL], [PANTALLA], [VOZ] como en los otros canales. Solo [VOZ] se narra.
Enunciado tomado del ejercicio que envió Edwin («Ejercicio 10»).
Verificación de cada número: codigo/verificar.py (60/60 OK).
-->

## ESCENA 01 · Gancho
[VISUAL] Tablero verde vacío; la tiza escribe el enunciado. Detrás, una elipse vertical en tiza tenue con dos «?» en el lugar de los focos.
[PIZARRA]
3x^2 + y^2 - 24x + 39 = 0
\text{Representa gráficamente y halla los focos, los vértices y la excentricidad.}
[PANTALLA] ¿Dónde están los focos?
[VOZ]
Tienes esta ecuación: tres x al cuadrado, más y al cuadrado, menos veinticuatro x, más treinta y nueve, igual a cero. Te dicen que es una elipse. Pero así escrita no se ve dónde está su centro, ni hacia dónde se alarga, ni dónde están sus focos. Hoy la vamos a transformar paso a paso hasta que la elipse nos diga todo. Vamos a hallar sus focos, sus vértices y su excentricidad, y la vamos a graficar. Y al final verás por qué esta misma curva decide cuándo la Tierra pasa más cerca del Sol.

## ESCENA 02 · Presentación
[VISUAL] Logo de Cursos online + rótulo «La elipse». Lista «Necesitas saber»: completar el cuadrado, distancia entre dos puntos, teorema de Pitágoras.
[PANTALLA] Necesitas: completar el cuadrado · distancia entre puntos · Pitágoras
[VOZ]
Bienvenido a Cursos online. Aquí cada ejercicio se resuelve paso a paso y sin saltos. Para este video necesitas tres herramientas: completar el cuadrado, la fórmula de la distancia entre dos puntos y el teorema de Pitágoras. Ten a mano papel y lápiz. Resuelve conmigo.

## ESCENA 03 · Definición de elipse
[VISUAL] Caja DEFINICIÓN. Animación: dos puntos fijos F₁ y F₂ y un punto P que recorre la curva; los segmentos PF₁ (naranja) y PF₂ (celeste) cambian de longitud,
pero un contador abajo muestra que su suma es siempre la misma. Al final se rotulan los elementos: centro, vértices, covértices, eje mayor y eje menor.
FOTO: el método del jardinero (una cuerda atada a dos estacas trazando una elipse) o un dibujo equivalente con licencia libre.
[PIZARRA]
\textbf{Definición.}\ \text{Elipse: puntos } P \text{ del plano tales que } d(P, F_1) + d(P, F_2) = 2a   %% Lugar geométrico
F_1,\, F_2:\ \text{focos}, \qquad d(F_1, F_2) = 2c, \qquad 2a > 2c > 0
[VOZ]
Empecemos por la definición. Una elipse es el conjunto de todos los puntos del plano cuya suma de distancias a dos puntos fijos es constante. Esos dos puntos fijos se llaman focos: F uno y F dos. A esa suma constante la llamamos dos a. La distancia entre los focos la llamamos dos c. Y para que exista la curva, dos a tiene que ser mayor que dos c. Así se dibuja con una cuerda y dos estacas: la cuerda mide dos a, y al tensarla con el lápiz, la suma de las dos partes nunca cambia. El punto medio entre los focos es el centro. La recta que pasa por los focos corta la elipse en dos puntos llamados vértices. El segmento entre ellos es el eje mayor, y mide dos a. El eje menor es perpendicular, pasa por el centro, y sus extremos se llaman covértices. Su longitud es dos b.

## ESCENA 04 · Teorema: a² = b² + c²
[VISUAL] Elipse horizontal con centro O. Se marca el covértice B(0, b). Los segmentos BF₁ y BF₂ se iluminan iguales. Aparece el triángulo rectángulo O–F₂–B
con los catetos c (horizontal) y b (vertical) y la hipotenusa a, sombreado en amarillo.
[PIZARRA]
d(B, F_1) = d(B, F_2) \ \text{ y } \ d(B, F_1) + d(B, F_2) = 2a \ \Rightarrow\ d(B, F_2) = a   %% Simetría + definición
a^2 = b^2 + c^2   %% Teorema de Pitágoras en el triángulo O F₂ B
\textbf{Corolario.}\ \ c < a \ \text{ y } \ b < a
[VOZ]
Ahora, una relación que vamos a usar en el ejercicio. Mira el covértice B, en el extremo del eje menor. Está a la misma distancia de los dos focos, por simetría. Y por la definición, esas dos distancias suman dos a. Entonces cada una mide exactamente a. Ahora mira el triángulo que forman el centro, el foco F dos y el covértice. Es un triángulo rectángulo. Sus catetos miden c y b, y su hipotenusa mide a. Por el teorema de Pitágoras: a al cuadrado es igual a b al cuadrado más c al cuadrado. De aquí sale un corolario. Como la hipotenusa es el lado más largo, a es mayor que c, y también es mayor que b. Por eso, en la elipse, a siempre es el semieje mayor.

## ESCENA 05 · Teorema: la ecuación canónica (demostración)
[VISUAL] Columna de pasos con los signos igual alineados; cada nota aparece al margen cuando la voz la nombra. Los radicales se resaltan en celeste.
La línea del radio focal, a√(…) = a² − cx, queda marcada con una estrella amarilla: se usa en el problema aplicado.
[PIZARRA]
\sqrt{(x + c)^2 + y^2} + \sqrt{(x - c)^2 + y^2} = 2a   %% Definición con F₁(−c, 0) y F₂(c, 0)
\sqrt{(x + c)^2 + y^2} = 2a - \sqrt{(x - c)^2 + y^2}   %% Despejar un radical
(x + c)^2 + y^2 = 4a^2 - 4a\sqrt{(x - c)^2 + y^2} + (x - c)^2 + y^2   %% Elevar al cuadrado
a\sqrt{(x - c)^2 + y^2} = a^2 - cx   %% Simplificar y dividir entre 4
a^2\left(x^2 - 2cx + c^2 + y^2\right) = a^4 - 2a^2cx + c^2x^2   %% Elevar al cuadrado otra vez
\left(a^2 - c^2\right)x^2 + a^2y^2 = a^2\left(a^2 - c^2\right)   %% Agrupar términos
b^2x^2 + a^2y^2 = a^2b^2   %% b² = a² − c²
\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1   %% Dividir entre a²b² ≠ 0
[VOZ]
Ahora, el teorema central: de la definición sale una ecuación. Ponemos el centro en el origen y los focos sobre el eje x: F uno en menos c, cero, y F dos en c, cero. Un punto x, y está en la elipse si la suma de sus distancias a los focos es dos a. Esa suma tiene dos raíces cuadradas, así que despejamos una de ellas. Elevamos al cuadrado ambos miembros. Al simplificar, x al cuadrado, c al cuadrado y y al cuadrado se cancelan, y dividimos entre cuatro. Queda: a por la raíz, igual a a al cuadrado menos c x. Guarda esta línea, porque la vamos a necesitar al final. Elevamos al cuadrado otra vez y agrupamos. Queda a al cuadrado menos c al cuadrado, por x al cuadrado, más a al cuadrado por y al cuadrado, igual a a al cuadrado por a al cuadrado menos c al cuadrado. Pero a al cuadrado menos c al cuadrado es b al cuadrado, por el teorema anterior. Sustituimos y dividimos entre a al cuadrado por b al cuadrado, que no es cero. Llegamos a la ecuación canónica: x al cuadrado sobre a al cuadrado, más y al cuadrado sobre b al cuadrado, igual a uno. El camino también se puede recorrer de regreso, así que todo punto que cumple esta ecuación está en la elipse.

## ESCENA 06 · Centro (h, k), orientación y excentricidad
[VISUAL] Dos cajas TEOREMA lado a lado, cada una con su mini elipse: horizontal (a bajo x) y vertical (a bajo y). En la vertical se marcan vértices,
covértices y focos con sus coordenadas. Después, caja DEFINICIÓN de la excentricidad con una barra de 0 a 1: elipses de e = 0,1, 0,5 y 0,9.
[PIZARRA]
\dfrac{(x - h)^2}{a^2} + \dfrac{(y - k)^2}{b^2} = 1 \quad \text{(eje mayor horizontal)}   %% Traslación al centro C(h, k)
\dfrac{(x - h)^2}{b^2} + \dfrac{(y - k)^2}{a^2} = 1 \quad \text{(eje mayor vertical)}   %% a² es el mayor denominador
\text{Vertical:}\ \ V(h,\, k \pm a), \quad B(h \pm b,\, k), \quad F(h,\, k \pm c)
\textbf{Definición.}\ \ e = \dfrac{c}{a}, \qquad 0 < e < 1   %% Corolario: c < a
[VOZ]
Si el centro no está en el origen sino en el punto h, k, basta trasladar: cambiamos x por x menos h, y y por y menos k. Además, la elipse puede estar acostada o de pie. La regla para saberlo sale del corolario: a es mayor que b, así que a al cuadrado es el mayor de los dos denominadores. Si el mayor denominador está debajo de x, el eje mayor es horizontal. Si está debajo de y, el eje mayor es vertical. Para una elipse vertical, los vértices están a a unidades arriba y abajo del centro. Los covértices, a b unidades a izquierda y derecha. Y los focos, a c unidades arriba y abajo, sobre el eje mayor. Por último, la excentricidad mide qué tan alargada es la elipse. Se define como e igual a c sobre a. Como c es menor que a, la excentricidad siempre está entre cero y uno. Cerca de cero, la elipse parece una circunferencia. Cerca de uno, se ve muy alargada.

## ESCENA 07 · El plan
[VISUAL] Vuelve el enunciado arriba. Lista numerada en tiza.
[PIZARRA]
3x^2 + y^2 - 24x + 39 = 0
\text{1. Agrupar y factorizar} \quad \text{2. Completar el cuadrado} \quad \text{3. Forma canónica} \quad \text{4. Centro, } a,\ b \quad \text{5. Calcular } c \quad \text{6. Vértices, focos y } e
[VOZ]
Volvamos al ejercicio. El plan tiene seis pasos. Uno, agrupar y sacar factor común. Dos, completar el cuadrado. Tres, llegar a la forma canónica. Cuatro, leer el centro, a y b. Cinco, calcular c. Y seis, hallar los vértices, los focos y la excentricidad. Después vamos a comprobar y a graficar.

## ESCENA 08 · Paso 1: agrupar y factorizar
[VISUAL] Los términos con x se encierran en naranja, el de y en celeste y la constante en blanco; la constante viaja al otro lado y cambia de signo.
[PIZARRA]
3x^2 - 24x + y^2 = -39   %% Agrupar por variable; restar 39 a ambos miembros
3\left(x^2 - 8x\right) + y^2 = -39   %% Factor común 3 en los términos con x
[VOZ]
Paso uno. Agrupamos los términos que tienen x, luego el de y, y pasamos la constante al otro lado. Restamos treinta y nueve en ambos miembros, y queda: tres x al cuadrado, menos veinticuatro x, más y al cuadrado, igual a menos treinta y nueve. Para completar el cuadrado, el coeficiente de x al cuadrado debe ser uno. Por eso sacamos tres como factor común de los términos con x: tres, por el paréntesis x al cuadrado menos ocho x. Veinticuatro entre tres es ocho. El término y al cuadrado ya está completo: no tiene término lineal en y.

## ESCENA 09 · Paso 2: completar el cuadrado
[VISUAL] Dentro del paréntesis aparece «+ 16» en amarillo; del lado derecho aparece «+ 48» en amarillo, con una flecha «3 · 16». La balanza de tiza se mantiene nivelada.
[PIZARRA]
\left(\dfrac{-8}{2}\right)^2 = (-4)^2 = 16   %% Mitad del coeficiente de x, al cuadrado
3\left(x^2 - 8x + 16\right) + y^2 = -39 + 3 \cdot 16   %% Se sumó 3 · 16 = 48 a la izquierda: se suma lo mismo a la derecha
3(x - 4)^2 + y^2 = 9   %% Trinomio cuadrado perfecto; −39 + 48 = 9
[VOZ]
Paso dos. Tomamos la mitad del coeficiente de x, que es menos ocho. Su mitad es menos cuatro, y su cuadrado es dieciséis. Sumamos dieciséis dentro del paréntesis. Pero cuidado: ese paréntesis está multiplicado por tres. Entonces, en realidad, al lado izquierdo le sumamos tres por dieciséis, que es cuarenta y ocho. Por la propiedad uniforme de la igualdad, al lado derecho también sumamos cuarenta y ocho. Menos treinta y nueve más cuarenta y ocho es nueve. Y dentro del paréntesis queda un trinomio cuadrado perfecto: x menos cuatro, al cuadrado. Tenemos: tres por x menos cuatro al cuadrado, más y al cuadrado, igual a nueve.

## ESCENA 10 · Paso 3: forma canónica
[VISUAL] Se divide cada término entre 9 con una raya de fracción que baja en amarillo; luego 3/9 se simplifica a 1/3 con una nota.
[PIZARRA]
\dfrac{3(x - 4)^2}{9} + \dfrac{y^2}{9} = \dfrac{9}{9}   %% Dividir ambos miembros entre 9
\dfrac{(x - 4)^2}{3} + \dfrac{y^2}{9} = 1   %% 3/9 = 1/3: forma canónica
[VOZ]
Paso tres. La forma canónica tiene un uno al lado derecho. Por eso dividimos ambos miembros entre nueve. Tres novenos se simplifica a un tercio, y esa fracción pasa al denominador como un tres. Llegamos a la forma canónica: x menos cuatro al cuadrado, sobre tres, más y al cuadrado sobre nueve, igual a uno.

## ESCENA 11 · Paso 4: centro, a, b y orientación
[VISUAL] Flechas desde (x − 4) a h = 4 y desde y² = (y − 0)² a k = 0. El 9 bajo y² se encierra en amarillo como «el mayor».
[PIZARRA]
\dfrac{(x - 4)^2}{3} + \dfrac{(y - 0)^2}{9} = 1 \ \Rightarrow\ C(4,\, 0)   %% Comparar con (x − h)² y (y − k)²
a^2 = 9 > b^2 = 3 \ \Rightarrow\ \text{eje mayor vertical}   %% El mayor denominador está bajo y
a = 3, \qquad b = \sqrt{3} \approx 1{,}73   %% a, b > 0: raíz principal
[VOZ]
Paso cuatro. Comparamos con la forma general. Como aparece x menos cuatro, h es cuatro. Y como y al cuadrado es lo mismo que y menos cero, al cuadrado, k es cero. El centro es el punto C de coordenadas cuatro, cero. Ahora los denominadores. El mayor es nueve, y está debajo de y. Entonces a al cuadrado es nueve, b al cuadrado es tres, y el eje mayor es vertical: la elipse está de pie. Como a y b son longitudes, tomamos la raíz positiva. a es tres, y b es raíz de tres, aproximadamente uno coma setenta y tres.

## ESCENA 12 · Paso 5: calcular c
[VISUAL] Aparece el triángulo rectángulo de la escena 4 en miniatura, con los valores 3, √3 y √6.
[PIZARRA]
c^2 = a^2 - b^2   %% Teorema: a² = b² + c²
= 9 - 3 = 6
c = \sqrt{6} \approx 2{,}45   %% c > 0
[VOZ]
Paso cinco. Para los focos necesitamos c. Del teorema, a al cuadrado es igual a b al cuadrado más c al cuadrado. Despejamos: c al cuadrado es a al cuadrado menos b al cuadrado. Nueve menos tres es seis. Entonces c es raíz de seis, aproximadamente dos coma cuarenta y cinco. Fíjate que es menor que a, que es tres, como exige el corolario.

## ESCENA 13 · Paso 6: vértices, covértices y focos
[VISUAL] Tabla de elementos que se llena a la derecha del tablero; cada fila con su color: vértices amarillo, covértices blanco, focos naranja.
[PIZARRA]
V_1(4,\, 0 + 3) = V_1(4,\, 3), \qquad V_2(4,\, 0 - 3) = V_2(4,\, -3)   %% V(h, k ± a)
B_1\left(4 - \sqrt{3},\, 0\right), \qquad B_2\left(4 + \sqrt{3},\, 0\right)   %% B(h ± b, k)
F_1\left(4,\, \sqrt{6}\right), \qquad F_2\left(4,\, -\sqrt{6}\right)   %% F(h, k ± c)
\text{Eje mayor: } 2a = 6, \qquad \text{eje menor: } 2b = 2\sqrt{3}
[VOZ]
Paso seis. Como el eje mayor es vertical, los vértices están arriba y abajo del centro, a tres unidades. Cero más tres es tres, y cero menos tres es menos tres. Los vértices son V uno en cuatro, tres, y V dos en cuatro, menos tres. Los covértices están a los lados, a raíz de tres unidades del centro: cuatro menos raíz de tres, cero, y cuatro más raíz de tres, cero. Y los focos están sobre el eje mayor, a raíz de seis del centro: F uno en cuatro, raíz de seis, y F dos en cuatro, menos raíz de seis. El eje mayor mide seis, y el eje menor, dos raíz de tres.

## ESCENA 14 · Paso 6: la excentricidad
[VISUAL] La barra de excentricidad de la escena 6, con una flecha en 0,816.
[PIZARRA]
e = \dfrac{c}{a} = \dfrac{\sqrt{6}}{3} \approx 0{,}816   %% Definición de excentricidad
0 < 0{,}816 < 1 \ \ \checkmark   %% Corolario: toda elipse cumple 0 < e < 1
[VOZ]
Y la excentricidad: e es igual a c sobre a, es decir, raíz de seis sobre tres. Eso es aproximadamente cero coma ochocientos dieciséis. Está entre cero y uno, como debe ser en toda elipse. Y como está más cerca de uno que de cero, ya sabemos que es una elipse bastante alargada.

## ESCENA 15 · Comprobación
[VISUAL] Columna en verde con ✓. Abajo, los segmentos de V₁ a cada foco en naranja y celeste, con sus longitudes.
[PIZARRA]
3(4)^2 + (3)^2 - 24(4) + 39 = 48 + 9 - 96 + 39 = 0 \ \ \checkmark   %% V₁(4, 3) en la ecuación original
d(V_1, F_1) + d(V_1, F_2) = \left(3 - \sqrt{6}\right) + \left(3 + \sqrt{6}\right) = 6 = 2a \ \ \checkmark   %% Definición de elipse
d(B_2, F_1) = \sqrt{\left(\sqrt{3}\right)^2 + \left(\sqrt{6}\right)^2} = \sqrt{9} = 3 = a \ \ \checkmark   %% Distancia entre dos puntos
[VOZ]
Un resultado no está listo hasta que se comprueba. Primero, el vértice V uno debe cumplir la ecuación original. Sustituimos x igual a cuatro y y igual a tres. Tres por dieciséis es cuarenta y ocho. Más nueve, menos noventa y seis, más treinta y nueve. Da cero. Se cumple. Segundo, comprobemos la definición. Desde V uno, el foco de arriba está a tres menos raíz de seis, y el de abajo, a tres más raíz de seis. Las raíces se cancelan y la suma es seis, que es dos a. Tercero, desde el covértice B dos, la distancia a cada foco es la raíz de tres más seis, es decir, raíz de nueve, que es tres. Justo a, como dice el teorema. Todo coincide.

## ESCENA 16 · Puntos extra para graficar
[VISUAL] Se trazan rectas horizontales tenues en y = √6 y y = −√6; sus cortes con la elipse aparecen como cuatro puntos blancos.
[PIZARRA]
y = \sqrt{6}:\ \ \dfrac{(x - 4)^2}{3} + \dfrac{6}{9} = 1 \ \Rightarrow\ (x - 4)^2 = 1 \ \Rightarrow\ x = 3 \ \text{ o } \ x = 5   %% Sustituir en la forma canónica
\left(3,\, \pm\sqrt{6}\right), \quad \left(5,\, \pm\sqrt{6}\right)   %% Simetría respecto a y = 0
\text{Eje } y\ (x = 0):\ \ y^2 + 39 = 0 \ \text{ no tiene solución real}   %% No corta el eje y
[VOZ]
Para dibujar bien la curva conviene tener algunos puntos más. Busquemos los puntos de la elipse que están a la altura de los focos. Sustituimos y igual a raíz de seis en la forma canónica. Seis novenos es dos tercios, así que x menos cuatro, al cuadrado, sobre tres, vale un tercio. Entonces x menos cuatro al cuadrado es uno, y x es tres o cinco. Por la simetría respecto al eje x, lo mismo pasa en y igual a menos raíz de seis. Tenemos cuatro puntos más. ¿Y los ejes? Con y igual a cero obtenemos los covértices, que están sobre el eje x. Con x igual a cero queda y al cuadrado más treinta y nueve igual a cero, que no tiene solución real. La elipse no corta el eje y.

## ESCENA 17 · La gráfica
[GRAFICA] Elipse (x − 4)²/3 + y²/9 = 1; ventana x ∈ [−1, 9], y ∈ [−4, 4]; escala 1 en ambos ejes (cuadrícula tenue); misma escala en x y en y.
Orden de aparición sincronizado con la voz:
1. Centro C(4, 0) en blanco.
2. Eje mayor (x = 4) en celeste punteado y eje menor (y = 0) en celeste tenue.
3. Vértices V₁(4, 3) y V₂(4, −3) en amarillo.
4. Covértices (4 ± √3, 0) en blanco.
5. Focos F₁(4, √6) y F₂(4, −√6) en naranja, con rótulo «≈ 2,45».
6. Puntos (3, ±√6) y (5, ±√6) en blanco pequeño.
7. Trazo progresivo de la elipse completa, empezando en V₁ (curva paramétrica exacta: x = 4 + √3 cos t, y = 3 sen t).
8. Al final, un punto P recorre la curva con los segmentos PF₁ y PF₂ y el contador «PF₁ + PF₂ = 6».
[PIZARRA]
e = \dfrac{\sqrt{6}}{3} \approx 0{,}816
[VOZ]
Ahora llevamos todo al plano cartesiano, con la misma escala en los dos ejes. Primero el centro, en cuatro, cero. Por él pasan el eje mayor, vertical, y el eje menor, horizontal. Marcamos los vértices, en cuatro, tres, y en cuatro, menos tres. Luego los covértices, a casi uno coma siete tres del centro, a cada lado. Los focos, dentro de la elipse, sobre el eje mayor, a dos coma cuatro cinco del centro. Y los cuatro puntos a la altura de los focos. Ahora unimos todo con una curva suave y cerrada. Ahí está nuestra elipse, de pie, más alta que ancha. Y observa este punto que recorre la curva: la suma de sus distancias a los dos focos siempre es seis. Esa es la definición, funcionando ante tus ojos.

## ESCENA 18 · Problema aplicado: la órbita de la Tierra
[VISUAL] FOTO: retrato de Johannes Kepler (dominio público). Tarjeta: «Primera ley de Kepler (1609)». Luego FOTO: la Tierra desde el espacio (NASA, dominio público)
y FOTO: el Sol (NASA SDO, dominio público). Diagrama de la órbita exagerada con el Sol en un foco, el perihelio y el afelio rotulados.
Tarjeta de fuente: «NASA, Earth Fact Sheet · EarthSky e IMCCE: perihelio del 3 de enero de 2027, 02:33 UTC, 147 104 598 km».
[PIZARRA]
\text{Órbita de la Tierra:}\ \ a \approx 149{,}6 \ \text{millones de km}, \qquad e \approx 0{,}0167
\text{¿A qué distancia del Sol están el perihelio y el afelio?}
[PANTALLA] Primera ley de Kepler: el Sol está en un foco
[VOZ]
Ahora bien, ¿dónde aparece una elipse fuera del tablero? En el cielo. En mil seiscientos nueve, Johannes Kepler publicó su primera ley: los planetas giran alrededor del Sol en órbitas elípticas, y el Sol ocupa uno de los focos. Así que la distancia entre la Tierra y el Sol cambia durante el año. El punto más cercano se llama perihelio, y el más lejano, afelio. El próximo perihelio llega a comienzos de enero de dos mil veintisiete, en la noche del dos al tres de enero, según tu país. Según la NASA, el semieje mayor de la órbita terrestre mide unos ciento cuarenta y nueve coma seis millones de kilómetros, y su excentricidad es cero coma cero uno seis siete. Con lo que aprendimos hoy, ¿podemos calcular a qué distancia del Sol estaremos en el perihelio?

## ESCENA 19 · Resolver el problema
[VISUAL] Columna de pasos a la izquierda; a la derecha, el diagrama de la órbita con el Sol en F₂, el perihelio en el vértice cercano y el afelio en el lejano.
La línea marcada con estrella en la escena 5 vuelve a aparecer arriba.
[PIZARRA]
a\sqrt{(x - c)^2 + y^2} = a^2 - cx \ \Rightarrow\ d(P, F_2) = a - e\,x   %% De la demostración (★), con e = c/a
-a \le x \le a \ \Rightarrow\ a - c \le d(P, F_2) \le a + c   %% Mínimo en x = a; máximo en x = −a
c = a \cdot e \approx 149{,}6 \cdot 0{,}0167 \approx 2{,}50   %% e = c/a
\text{Perihelio: } a - c \approx 147{,}1 \qquad \text{Afelio: } a + c \approx 152{,}1 \quad (\text{millones de km})
b = \sqrt{a^2 - c^2} \approx 149{,}58 \ \Rightarrow\ \dfrac{b}{a} \approx 0{,}9999   %% Casi una circunferencia
[VOZ]
Volvamos a la línea que guardamos en la demostración. Si la dividimos entre a, nos dice que la distancia de un punto de la elipse al foco F dos es a menos e por x. Y como x va desde menos a hasta a, esa distancia es mínima cuando x es igual a a, en el vértice más cercano al foco, y vale a menos c. Es máxima en el vértice opuesto, y vale a más c. Ahora los números. Como e es c sobre a, c es a por e: ciento cuarenta y nueve coma seis por cero coma cero uno seis siete, que da unos dos coma cinco millones de kilómetros. El perihelio es a menos c: unos ciento cuarenta y siete coma uno millones de kilómetros. El afelio es a más c: unos ciento cincuenta y dos coma uno. Coincide con los valores de la NASA. Y las efemérides del perihelio de enero dan ciento cuarenta y siete coma uno millones, otra vez. Un último dato: b sobre a es cero coma nueve nueve nueve nueve. Si dibujaras la órbita de la Tierra a escala, se vería como una circunferencia. Nuestra elipse del ejercicio, con excentricidad cero coma ochocientos dieciséis, es mucho más alargada.

## ESCENA 20 · Errores comunes
<!-- APORTE: confirmado por Edwin el 4 dic 2026 -->
[VISUAL] Cada error escrito en tiza roja y tachado; al lado, la corrección en verde. En el error 1, una «elipse» de tiza que se desvanece con el texto «ningún punto real».
[PIZARRA]
\text{Error 1:}\ \ 3(x - 4)^2 + y^2 = -39 + 16 = -23 \ \ \text{(incorrecto)} \qquad -39 + 3 \cdot 16 = 9 \ \ \checkmark   %% Se suma 3 · 16, no 16
\text{Error 2:}\ \ a^2 = 3,\ b^2 = 9 \ \Rightarrow\ c^2 = 3 - 9 = -6 \ \ \text{(incorrecto)} \qquad a^2 = 9 \ \ \checkmark   %% a² es el mayor denominador
\text{Error 3:}\ \ c^2 = a^2 + b^2 = 12 \ \Rightarrow\ e \approx 1{,}15 \ \ \text{(incorrecto)} \qquad c^2 = a^2 - b^2 = 6 \ \ \checkmark   %% En la elipse, e < 1
[VOZ]
Ahora, los errores que más veo cuando reviso este ejercicio en clase. El primero: completar el cuadrado y olvidar el factor común. Sumar dieciséis a la derecha, en lugar de tres por dieciséis. Así queda una suma de cuadrados igual a menos veintitrés, y eso no tiene ningún punto real. Si tu elipse desaparece, revisa ese factor. El segundo: suponer que a al cuadrado siempre va debajo de x. Aquí daría c al cuadrado igual a menos seis, que es imposible. a al cuadrado es siempre el mayor denominador, esté donde esté. Y el tercero: sumar en lugar de restar, c al cuadrado igual a a al cuadrado más b al cuadrado. Esa es la relación de la hipérbola, no de la elipse. Te daría una excentricidad mayor que uno. Mi consejo de aula: antes de seguir, mira tu excentricidad. Si no está entre cero y uno, hay un error en algún paso anterior.

## ESCENA 21 · Reto
[VISUAL] Enunciado del reto en un recuadro y un temporizador de tiza de 5 segundos.
[PIZARRA]
\text{Reto: halla el centro, los vértices, los focos y la excentricidad de } x^2 + 4y^2 - 6x + 8y + 9 = 0
[VOZ]
Ahora te toca a ti. Halla el centro, los vértices, los focos y la excentricidad de x al cuadrado, más cuatro y al cuadrado, menos seis x, más ocho y, más nueve, igual a cero. Una pista: esta vez hay que completar el cuadrado dos veces. Y antes de calcular, piensa: ¿estará acostada o de pie? Pausa el video y resuélvelo. La respuesta está al final.

## ESCENA 22 · Resumen
[VISUAL] Tablero resumen limpio, pensado para pausar y copiar. Todo aparece a la vez al final de la escena.
[PIZARRA]
d(P, F_1) + d(P, F_2) = 2a, \qquad a^2 = b^2 + c^2, \qquad e = \dfrac{c}{a}, \quad 0 < e < 1
\dfrac{(x - h)^2}{a^2} + \dfrac{(y - k)^2}{b^2} = 1 \ \text{(horizontal)} \qquad \dfrac{(x - h)^2}{b^2} + \dfrac{(y - k)^2}{a^2} = 1 \ \text{(vertical)}
\text{Vertical: } V(h,\, k \pm a), \quad B(h \pm b,\, k), \quad F(h,\, k \pm c)
\text{Ecuación general} \ \rightarrow\ \text{completar el cuadrado} \ \rightarrow\ \text{dividir para que quede } 1
[VOZ]
Resumen, para que lo copies. Una elipse es el conjunto de puntos cuya suma de distancias a los focos es dos a. Sus semiejes cumplen a al cuadrado igual a b al cuadrado más c al cuadrado. La excentricidad es c sobre a, y siempre está entre cero y uno. En la forma canónica, a al cuadrado es el mayor denominador, y su posición dice si la elipse es horizontal o vertical. En la vertical, los vértices están en h, k más o menos a; los covértices, en h más o menos b, k; y los focos, en h, k más o menos c. Y si te dan la ecuación general, completa el cuadrado y divide para que quede uno a la derecha.

## ESCENA 23 · Respuesta del reto y cierre
[VISUAL] Solución del reto paso a paso, con la elipse horizontal dibujada pequeña a la derecha y un recuadro amarillo. Después, una tarjeta del próximo video.
[PIZARRA]
(x^2 - 6x + 9) + 4(y^2 + 2y + 1) = -9 + 9 + 4   %% Completar el cuadrado dos veces: se suma 9 y 4 · 1
(x - 3)^2 + 4(y + 1)^2 = 4 \ \Rightarrow\ \dfrac{(x - 3)^2}{4} + \dfrac{(y + 1)^2}{1} = 1   %% Dividir entre 4
C(3,\, -1), \quad a = 2,\ b = 1,\ c = \sqrt{3} \quad \text{(horizontal)}
\boxed{V(1,\, -1),\ V(5,\, -1), \quad F\left(3 \pm \sqrt{3},\, -1\right), \quad e = \dfrac{\sqrt{3}}{2} \approx 0{,}866}
[VOZ]
La respuesta del reto. Agrupamos y completamos el cuadrado dos veces. En x, la mitad de menos seis es menos tres, y sumamos nueve. En y, primero sacamos cuatro como factor común; la mitad de dos es uno, y sumamos cuatro por uno a la derecha. Queda x menos tres al cuadrado, más cuatro por y más uno al cuadrado, igual a cuatro. Dividimos entre cuatro. El centro es tres, menos uno. Ahora el mayor denominador, cuatro, está debajo de x: la elipse está acostada. a es dos, b es uno, y c es raíz de cuatro menos uno, o sea, raíz de tres. Los vértices son uno, menos uno, y cinco, menos uno. Los focos, tres más o menos raíz de tres, menos uno. Y la excentricidad es raíz de tres sobre dos, cerca de cero coma ochocientos sesenta y seis. Si te dio eso, felicitaciones. Si entendiste el porqué de cada paso, ya puedes resolver cualquier ejercicio como este. Suscríbete para no perderte el siguiente.
