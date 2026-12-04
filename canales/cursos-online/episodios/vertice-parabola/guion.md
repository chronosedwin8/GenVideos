---
canal: cursos-online
tipo: ejercicio
termino: Vértice de una parábola
slug: vertice-parabola
duracion_objetivo: sin límite (≈ 14 min estimados)
voces: [principal]
creado_para_ninos: false
contenido_sintetico: true
estado: aprobado   # aprobado por Edwin el 3 dic 2026
---

<!--
FORMATO:
- [PIZARRA] → líneas exactas del tablero en LaTeX (KaTeX), una por línea, en el orden en que se escriben.
              Lo que va después de «%%» es la nota de justificación al margen (no es parte de la fórmula).
- [GRAFICA] → función exacta, ventana de los ejes y elementos que se marcan.
- [VISUAL], [PANTALLA], [VOZ] como en los otros canales. Solo [VOZ] se narra.
Verificación de cada número: codigo/verificar.py (34/34 OK).
-->

## ESCENA 01 · Gancho
[VISUAL] Tablero verde vacío; la tiza escribe el enunciado. Aparece una parábola en tiza tenue con un «?» sobre su punto más bajo.
[PIZARRA]
\text{Halla el vértice de } f(x) = 2x^2 - 8x + 6
[PANTALLA] ¿Dónde está el vértice?
[VOZ]
Tienes esta parábola: f de x igual a dos x al cuadrado, menos ocho x, más seis. ¿Dónde está su vértice? Es decir, ¿cuál es su punto más bajo? Hoy lo vamos a encontrar por dos caminos distintos. Vamos a demostrar por qué funciona la fórmula. Y al final la usaremos para calcular la altura máxima de un cohete.

## ESCENA 02 · Presentación
[VISUAL] Logo de Cursos online + rótulo «Vértice de una parábola». Lista «Necesitas saber»: evaluar una función, (a + b)², ley de los signos.
[PANTALLA] Necesitas: evaluar funciones · binomio al cuadrado · signos
[VOZ]
Bienvenido a Cursos online. Aquí cada ejercicio se resuelve paso a paso y sin saltos. Para seguir este video necesitas tres cosas: evaluar una función, desarrollar el cuadrado de un binomio y operar con signos. Si tienes papel y lápiz a mano, mejor. Resuelve conmigo.

## ESCENA 03 · Definición de función cuadrática
[VISUAL] Caja DEFINICIÓN (rótulo naranja). Se resaltan a, b y c con colores distintos y luego «a ≠ 0» en amarillo.
Si a = 0: la tiza tacha x² y queda una recta.
[PIZARRA]
f(x) = ax^2 + bx + c, \qquad a,\, b,\, c \in \mathbb{R}, \quad a \neq 0   %% Definición
a:\ \text{coeficiente principal} \qquad b:\ \text{coeficiente lineal} \qquad c:\ \text{término independiente}
[VOZ]
Empecemos por la definición. Una función cuadrática es una función de la forma f de x igual a a por x al cuadrado, más b por x, más c. Aquí, a, b y c son números reales, y el coeficiente a es distinto de cero. Esa condición es clave. Si a fuera cero, desaparecería el término cuadrático y nos quedaría una recta, no una parábola. El coeficiente a se llama coeficiente principal. El coeficiente b es el coeficiente lineal, y c es el término independiente. La gráfica de toda función cuadrática es una curva llamada parábola.

## ESCENA 04 · Vértice y eje de simetría
[VISUAL] Dos parábolas de ejemplo lado a lado (una abre hacia arriba y otra hacia abajo), sin ecuación. En cada una se marca el vértice V en amarillo
y el eje de simetría en celeste punteado. Una mitad se refleja sobre la otra.
[PIZARRA]
V(h,\, k)
[PANTALLA] Vértice: el punto donde la parábola cambia de dirección
[VOZ]
Toda parábola tiene un punto especial: el vértice. Es el punto donde la parábola cambia de dirección. Si la parábola abre hacia arriba, el vértice es su punto más bajo. Si abre hacia abajo, es su punto más alto. Por el vértice pasa una recta vertical llamada eje de simetría. Esa recta divide la parábola en dos mitades que son el reflejo una de la otra. Al vértice lo vamos a llamar V, y a sus coordenadas, h y k.

## ESCENA 05 · Teorema del vértice
[VISUAL] Caja TEOREMA. La fórmula de h se encierra en amarillo.
[PIZARRA]
\textbf{Teorema.}\ \text{Si } f(x) = ax^2 + bx + c \text{ con } a \neq 0, \text{ su vértice es } V(h,\,k), \text{ donde}
h = -\dfrac{b}{2a} \qquad \text{y} \qquad k = f(h)
[VOZ]
Ahora, el resultado que vamos a usar: el teorema del vértice. Si f de x es igual a a x al cuadrado, más b x, más c, con a distinto de cero, entonces su vértice es el punto V de coordenadas h y k. La abscisa h es igual a menos b, sobre dos a. Y la ordenada k es el valor de la función en h. Es decir, k es igual a f de h. Antes de usarlo, veamos por qué es cierto. Esta no es una fórmula para memorizar sin entender.

## ESCENA 06 · Demostración: completar el cuadrado
[VISUAL] Columna de pasos con los signos igual alineados; cada nota de justificación aparece al margen cuando la voz la nombra.
El término que se suma y se resta se escribe en amarillo. El trinomio cuadrado perfecto se encierra con una llave.
[PIZARRA]
ax^2 + bx + c = a\left(x^2 + \dfrac{b}{a}\,x\right) + c   %% Factor común a (posible porque a ≠ 0)
= a\left(x^2 + \dfrac{b}{a}\,x + \dfrac{b^2}{4a^2} - \dfrac{b^2}{4a^2}\right) + c   %% Sumar y restar (b/2a)²: se suma cero
= a\left(x + \dfrac{b}{2a}\right)^2 - \dfrac{b^2}{4a} + c   %% Trinomio cuadrado perfecto; a·(b²/4a²) = b²/4a
= a\left(x + \dfrac{b}{2a}\right)^2 + \dfrac{4ac - b^2}{4a}   %% Suma de fracciones
[VOZ]
La demostración usa una técnica que se llama completar el cuadrado. Primero, sacamos el coeficiente a como factor común de los dos primeros términos. Podemos dividir entre a porque a es distinto de cero. Nos queda a, por el paréntesis x al cuadrado más b sobre a por x, y fuera del paréntesis, más c. Segundo, dentro del paréntesis sumamos y restamos el cuadrado de la mitad del coeficiente de x. La mitad de b sobre a es b sobre dos a. Su cuadrado es b al cuadrado, sobre cuatro a al cuadrado. Sumar y restar lo mismo es sumar cero, así que la expresión no cambia. Tercero, los tres primeros términos forman un trinomio cuadrado perfecto: x más b sobre dos a, todo al cuadrado. El término que restamos sale del paréntesis multiplicado por a, y queda menos b al cuadrado sobre cuatro a. Cuarto, juntamos las constantes en una sola fracción: cuatro a c menos b al cuadrado, todo sobre cuatro a.

## ESCENA 07 · Por qué ese punto es el vértice
[VISUAL] Se reescribe el resultado como a(x − h)² + k; flechas que identifican h y k. Luego la desigualdad, con «≥ 0» en verde.
[PIZARRA]
f(x) = a(x - h)^2 + k, \qquad h = -\dfrac{b}{2a}, \qquad k = \dfrac{4ac - b^2}{4a}   %% Forma canónica
(x - h)^2 \geq 0 \ \text{ para todo } x \in \mathbb{R}, \quad (x-h)^2 = 0 \iff x = h   %% Un cuadrado real no es negativo
a > 0 \ \Rightarrow\ a(x-h)^2 \geq 0 \ \Rightarrow\ f(x) \geq k   %% Multiplicar por a > 0 conserva la desigualdad
a < 0 \ \Rightarrow\ a(x-h)^2 \leq 0 \ \Rightarrow\ f(x) \leq k   %% Multiplicar por a < 0 la invierte
[VOZ]
Llegamos a la forma f de x igual a a, por x menos h al cuadrado, más k. Esta se llama forma canónica. Ahora mira el término x menos h, al cuadrado. El cuadrado de un número real nunca es negativo. Es mayor o igual que cero, y vale cero solo cuando x es igual a h. Si a es positivo, al multiplicar por a la desigualdad se conserva. Entonces f de x siempre es mayor o igual que k, y es igual a k únicamente cuando x es igual a h. Por lo tanto, el punto h, k es el punto más bajo de la parábola: su vértice. Si a es negativo, al multiplicar la desigualdad se invierte, y el vértice es el punto más alto. Así queda demostrado el teorema.

## ESCENA 08 · Corolarios
[VISUAL] Tres cajas COROLARIO que aparecen una a una, cada una con una mini gráfica al lado.
[PIZARRA]
\textbf{Corolario 1.}\ \ a > 0:\ \text{abre hacia arriba y } k \text{ es el mínimo.} \quad a < 0:\ \text{abre hacia abajo y } k \text{ es el máximo.}
\textbf{Corolario 2.}\ \ \text{El eje de simetría es la recta } x = -\dfrac{b}{2a}.
\textbf{Corolario 3.}\ \ k = -\dfrac{\Delta}{4a}, \quad \text{donde } \Delta = b^2 - 4ac.
[VOZ]
De la demostración salen tres corolarios, es decir, consecuencias directas. Corolario uno. Si a es mayor que cero, la parábola abre hacia arriba y k es el valor mínimo de la función. Si a es menor que cero, abre hacia abajo y k es el valor máximo. Corolario dos. El eje de simetría es la recta vertical x igual a menos b sobre dos a. Corolario tres. La ordenada k también se puede calcular como menos delta sobre cuatro a. Delta es el discriminante, b al cuadrado menos cuatro a c. Lo vamos a usar para comprobar nuestro resultado.

## ESCENA 09 · El plan
[VISUAL] Vuelve el enunciado arriba. Lista numerada en tiza.
[PIZARRA]
f(x) = 2x^2 - 8x + 6
\text{1. Identificar } a,\ b,\ c \quad \text{2. Calcular } h \quad \text{3. Calcular } k = f(h) \quad \text{4. Comprobar} \quad \text{5. Graficar}
[VOZ]
Volvamos a nuestro ejercicio. El plan tiene cinco pasos. Uno, identificar los coeficientes. Dos, calcular h. Tres, calcular k, evaluando la función en h. Cuatro, comprobar el resultado por otro camino. Y cinco, graficar.

## ESCENA 10 · Paso 1: los coeficientes
[VISUAL] Flechas de colores de cada término de la función a su coeficiente. El signo menos de −8 parpadea en rojo tiza.
[PIZARRA]
f(x) = 2x^2 \;-\; 8x \;+\; 6
a = 2, \qquad b = -8, \qquad c = 6   %% Comparar con ax² + bx + c
a = 2 > 0 \ \Rightarrow\ \text{abre hacia arriba: el vértice es un mínimo}   %% Corolario 1
[VOZ]
Paso uno. Comparamos f de x igual a dos x al cuadrado, menos ocho x, más seis, con la forma general. El coeficiente a es dos. El coeficiente b es menos ocho, con su signo. Ese signo es parte del número, y no se puede olvidar. Y c es seis. Como a es dos, que es distinto de cero, la función sí es cuadrática. Y como dos es positivo, por el corolario uno ya sabemos algo antes de calcular. La parábola abre hacia arriba, y el vértice será un mínimo.

## ESCENA 11 · Paso 2: calcular h
[VISUAL] El paréntesis de (−8) se dibuja en amarillo. «−(−8) = 8» aparece como nota.
[PIZARRA]
h = -\dfrac{b}{2a}   %% Teorema del vértice
= -\dfrac{(-8)}{2 \cdot 2}   %% Sustituir; los negativos van entre paréntesis
= \dfrac{8}{4}   %% −(−8) = 8 (ley de los signos); 2 · 2 = 4
= 2
x = 2 \ \text{ es el eje de simetría}   %% Corolario 2
[VOZ]
Paso dos. Escribimos la fórmula: h es igual a menos b, sobre dos a. Sustituimos. Fíjate que b es menos ocho, así que lo escribimos entre paréntesis. Queda: menos, paréntesis, menos ocho, sobre dos por dos. Por la ley de los signos, menos por menos da más: el opuesto de menos ocho es ocho positivo. Y dos por dos es cuatro. Nos queda ocho sobre cuatro, que es igual a dos. Entonces h es igual a dos. Y por el corolario dos, el eje de simetría es la recta x igual a dos.

## ESCENA 12 · Paso 3: calcular k
[VISUAL] Cada x de la función se reemplaza por (2) con una animación de «sale x, entra 2». Al final, V(2, −2) en recuadro amarillo.
[PIZARRA]
k = f(2) = 2(2)^2 - 8(2) + 6   %% k = f(h): sustituir x = 2
= 2 \cdot 4 - 16 + 6   %% Primero la potencia: (2)² = 4
= 8 - 16 + 6   %% Luego los productos
= -2   %% Sumas y restas de izquierda a derecha
\boxed{V(2,\,-2)} \quad \text{mínimo de } f:\ -2
[VOZ]
Paso tres. Calculamos k como f de dos. Reemplazamos cada x por dos, entre paréntesis: dos, por dos al cuadrado, menos ocho por dos, más seis. Por la jerarquía de operaciones, primero la potencia: dos al cuadrado es cuatro. Luego los productos: dos por cuatro es ocho, y ocho por dos es dieciséis. Queda ocho, menos dieciséis, más seis. Ocho menos dieciséis es menos ocho. Y menos ocho más seis es menos dos. Entonces k es igual a menos dos. El vértice es el punto V de coordenadas dos y menos dos. Como la parábola abre hacia arriba, menos dos es el valor mínimo de la función.

## ESCENA 13 · Paso 4: comprobar por dos caminos
[VISUAL] Columna de pasos en verde. Al llegar a la forma canónica, flechas a h = 2 y k = −2 con ✓. Debajo, la comprobación con el discriminante.
[PIZARRA]
2x^2 - 8x + 6 = 2\left(x^2 - 4x\right) + 6   %% Factor común 2
= 2\left(x^2 - 4x + 4 - 4\right) + 6   %% Sumar y restar (−4/2)² = 4
= 2(x - 2)^2 - 8 + 6   %% Trinomio cuadrado perfecto; 2 · (−4) = −8
= 2(x - 2)^2 - 2   %% Forma canónica: h = 2, k = −2 ✓
\Delta = (-8)^2 - 4(2)(6) = 64 - 48 = 16   %% Discriminante
k = -\dfrac{\Delta}{4a} = -\dfrac{16}{4 \cdot 2} = -\dfrac{16}{8} = -2 \ \ \checkmark   %% Corolario 3
[VOZ]
Paso cuatro. Un resultado no está listo hasta que se comprueba. Vamos a repetir la demostración, pero con nuestros números. Sacamos dos como factor común de los dos primeros términos: dos, por el paréntesis x al cuadrado menos cuatro x, y fuera, más seis. La mitad de menos cuatro es menos dos, y su cuadrado es cuatro. Sumamos y restamos cuatro dentro del paréntesis. Los tres primeros términos forman el trinomio cuadrado perfecto: x menos dos, al cuadrado. El menos cuatro sale del paréntesis multiplicado por dos, y da menos ocho. Y menos ocho más seis es menos dos. Llegamos a: f de x igual a dos, por x menos dos al cuadrado, menos dos. En esta forma el vértice se lee directamente: h es dos y k es menos dos. Coincide. Hagamos una comprobación más, con el corolario tres. Delta es el paréntesis menos ocho, elevado al cuadrado, menos cuatro por dos por seis. Es decir, sesenta y cuatro menos cuarenta y ocho, que da dieciséis. Entonces k es menos dieciséis sobre cuatro por dos. Eso es menos dieciséis sobre ocho, o sea, menos dos. Tres caminos y el mismo vértice.

## ESCENA 14 · Paso 5: puntos notables para graficar
[VISUAL] Tabla de puntos que se llena a la derecha del tablero mientras la voz avanza.
[PIZARRA]
f(0) = 2(0)^2 - 8(0) + 6 = 6 \ \Rightarrow\ (0,\, 6)   %% Corte con el eje y
x = 2 - 2 \ \xrightarrow{\text{simetría}}\ x = 2 + 2 = 4, \quad f(4) = 6 \ \Rightarrow\ (4,\, 6)   %% Simetría respecto a x = 2
2x^2 - 8x + 6 = 0   %% Cortes con el eje x: f(x) = 0
x^2 - 4x + 3 = 0   %% Dividir entre 2 ambos miembros
(x - 1)(x - 3) = 0   %% (−1)(−3) = 3 y (−1) + (−3) = −4
x = 1 \ \ \text{o} \ \ x = 3   %% Propiedad del producto nulo
\dfrac{1 + 3}{2} = 2 = h   %% El vértice está en el punto medio de las raíces
[VOZ]
Paso cinco: la gráfica. Además del vértice, buscamos algunos puntos notables. El corte con el eje y se obtiene cuando x es igual a cero. f de cero es seis: tenemos el punto cero, seis. Ahora usamos la simetría respecto al eje x igual a dos. El punto con x igual a cero está a dos unidades a la izquierda del eje. Su reflejo está a dos unidades a la derecha, en x igual a cuatro, y tiene la misma altura: el punto cuatro, seis. Ahora buscamos los cortes con el eje x, es decir, las raíces. Igualamos la función a cero y dividimos entre dos ambos miembros. Queda x al cuadrado, menos cuatro x, más tres, igual a cero. Buscamos dos números que multiplicados den tres y sumados den menos cuatro: menos uno y menos tres. Factorizamos: x menos uno, por x menos tres, igual a cero. Por la propiedad del producto nulo, si un producto es cero, al menos uno de sus factores es cero. Entonces x es igual a uno, o x es igual a tres. Y observa: el punto medio entre uno y tres es dos. El vértice queda justo en medio de las raíces, como predice la simetría.

## ESCENA 15 · La gráfica
[GRAFICA] f(x) = 2x^2 - 8x + 6; ventana x ∈ [−1, 5], y ∈ [−3, 11]; escala 1 en ambos ejes (cuadrícula tenue).
Orden de aparición sincronizado con la voz:
1. V(2, −2) en amarillo, con rótulo LaTeX.
2. Eje x = 2 en celeste punteado.
3. Raíces (1, 0) y (3, 0) en verde.
4. (0, 6) y (4, 6) en blanco.
5. Trazo progresivo de la curva, de x = −0,5 a x = 4,5 (y = 10,5 en ambos extremos).
6. Al final, la franja del rango en el eje y, desde −2 hacia arriba, con la nota «Rango: [−2, +∞)».
[PIZARRA]
\text{Dom}(f) = \mathbb{R} \qquad \text{Rango}(f) = [-2,\, +\infty)
[VOZ]
Ubicamos todo en el plano cartesiano. Primero el vértice, en dos, menos dos. Luego el eje de simetría: la recta vertical x igual a dos. Después las raíces, en uno y en tres, sobre el eje x. Y los puntos cero, seis, y cuatro, seis. Ahora los unimos con una curva suave, no con segmentos rectos. La parábola baja hasta el vértice y vuelve a subir, simétrica respecto al eje. La gráfica también nos deja leer el rango. Como el mínimo es menos dos, la función toma todos los valores desde menos dos en adelante. El rango es el intervalo cerrado en menos dos, que se extiende hasta más infinito. Y el dominio es el conjunto de todos los números reales.

## ESCENA 16 · Problema aplicado: el caso actual
[VISUAL] FOTO: cohete de agua o de juguete en un lanzamiento escolar (Openverse, licencia libre). Tarjeta de fuente: «Colombia Programa · MinTIC, guía
“Función cuadrática”, grado 11.º (2025)». Luego, el enunciado en el tablero.
[PIZARRA]
y(t) = -5t^2 + 20t \qquad (t \text{ en segundos},\ y \text{ en metros})
\text{Hallar la altura máxima y el instante en que se alcanza.}
[PANTALLA] Modelo simplificado: sin resistencia del aire, g ≈ 10 m/s²
[VOZ]
Ahora bien, ¿para qué sirve el vértice fuera del tablero? En dos mil veinticinco, el banco de recursos de Colombia Programa, del Ministerio TIC, publicó una guía para grado once. Esa guía usa la función cuadrática para modelar trayectorias y predecir la altura máxima y el tiempo de vuelo de un lanzamiento. Resolvamos un problema de ese tipo. Un cohete de juguete se lanza verticalmente desde el suelo. Su altura y, en metros, a los t segundos, está dada por: y de t igual a menos cinco t al cuadrado, más veinte t. Este es un modelo simplificado. No tiene en cuenta la resistencia del aire, y aproxima la gravedad a diez metros por segundo al cuadrado. La pregunta es: ¿cuál es la altura máxima, y en qué instante la alcanza?

## ESCENA 17 · Resolver el problema
[VISUAL] Columna de pasos a la izquierda; a la derecha, la gráfica de la trayectoria (altura contra tiempo) con el vértice en amarillo.
[PIZARRA]
a = -5, \qquad b = 20, \qquad c = 0   %% Comparar con at² + bt + c
a = -5 < 0 \ \Rightarrow\ \text{el vértice es un máximo}   %% Corolario 1
h = -\dfrac{20}{2 \cdot (-5)} = -\dfrac{20}{-10} = 2   %% Teorema del vértice
k = y(2) = -5(2)^2 + 20(2) = -20 + 40 = 20   %% k = y(h)
\boxed{\text{Altura máxima: } 20 \text{ m, a los } 2 \text{ s}}
-5t^2 + 20t = 0 \iff -5t\,(t - 4) = 0 \iff t = 0 \ \ \text{o} \ \ t = 4   %% Factor común −5t; producto nulo
[GRAFICA] y(t) = -5t^2 + 20t; ventana t ∈ [0, 4,5], y ∈ [0, 22]; escala 1 en t y 5 en y.
Marcar V(2, 20) en amarillo, las raíces (0, 0) y (4, 0) en verde y el eje t = 2 en celeste punteado. La curva se traza solo en [0, 4] (dominio físico).
Rótulos de los ejes: «t (s)» y «y (m)».
[VOZ]
Aplicamos el mismo teorema, con t en lugar de x. Los coeficientes son: a igual a menos cinco, b igual a veinte, y c igual a cero. Como a es negativo, por el corolario uno la parábola abre hacia abajo y el vértice es un máximo. Justo lo que buscamos. La abscisa h es menos veinte, sobre dos por menos cinco. Dos por menos cinco es menos diez. Y menos veinte sobre menos diez es dos positivo. El cohete llega a lo más alto a los dos segundos. Ahora, k es y de dos: menos cinco por dos al cuadrado, más veinte por dos. Es decir, menos veinte más cuarenta, que da veinte. La altura máxima es de veinte metros, y la alcanza a los dos segundos. Si igualamos la altura a cero y sacamos factor común menos cinco t, obtenemos t igual a cero, que es el lanzamiento, y t igual a cuatro, que es el aterrizaje. Otra vez, el vértice está en el punto medio: dos segundos subiendo y dos bajando. En este problema, el dominio con sentido físico es solo el intervalo de cero a cuatro segundos.

## ESCENA 18 · Errores comunes
<!-- APORTE: confirmado por Edwin el 3 dic 2026 -->
[VISUAL] Cada error escrito en tiza roja y tachado; al lado, la corrección en verde. En el error 1, mini gráfica: el punto (−2, 30) lejos del fondo de la parábola.
[PIZARRA]
\text{Error 1:}\ \ h = \dfrac{-8}{4} = -2 \ \ \text{(incorrecto)} \qquad h = -\dfrac{(-8)}{4} = 2 \ \ \checkmark   %% f(−2) = 30: no es el mínimo
\text{Error 2:}\ \ -5(2)^2 = (-10)^2 = 100 \ \ \text{(incorrecto)} \qquad -5(2)^2 = -5 \cdot 4 = -20 \ \ \checkmark   %% Potencia antes que producto
\text{Error 3:}\ \ \text{“el vértice es } 2\text{”} \ \ \text{(incorrecto)} \qquad V(2,\, -2) \ \ \checkmark   %% El vértice es un punto
[VOZ]
Ahora, los errores que más veo cuando reviso este ejercicio en clase. El primero, y el más común de todos: olvidar el signo menos de la fórmula cuando b es negativo. Escriben b en lugar de menos b, y obtienen h igual a menos dos. Pero f de menos dos es treinta, que no es el mínimo. Si tu vértice queda lejos de donde la parábola baja, revisa ese signo. El segundo error: multiplicar antes de elevar al cuadrado. Menos cinco por dos al cuadrado es menos cinco por cuatro, o sea, menos veinte. No es menos diez al cuadrado. Primero la potencia y después el producto. Y el tercero: responder solo con h. El vértice es un punto, y la respuesta completa lleva sus dos coordenadas. Mi consejo de aula: antes de calcular, mira el signo de a y predice si el vértice es un máximo o un mínimo. Si tu resultado contradice esa predicción, hay un error.

## ESCENA 19 · Reto
[VISUAL] Enunciado del reto en un recuadro y un temporizador de tiza de 5 segundos.
[PIZARRA]
\text{Reto: halla el vértice de } g(x) = -x^2 + 6x - 5. \ \ \text{Indica si es máximo o mínimo.}
[VOZ]
Ahora te toca a ti. Halla el vértice de g de x igual a menos x al cuadrado, más seis x, menos cinco. Antes de calcular, responde: ¿es un máximo o un mínimo? Pausa el video y resuélvelo. La respuesta está al final.

## ESCENA 20 · Resumen
[VISUAL] Tablero resumen limpio, pensado para pausar y copiar. Todo aparece a la vez al final de la escena.
[PIZARRA]
f(x) = ax^2 + bx + c, \quad a \neq 0
V(h,\,k): \qquad h = -\dfrac{b}{2a}, \qquad k = f(h) = -\dfrac{\Delta}{4a}, \qquad \Delta = b^2 - 4ac
\text{Forma canónica: } f(x) = a(x - h)^2 + k
a > 0:\ \text{mínimo} \qquad a < 0:\ \text{máximo} \qquad \text{Eje de simetría: } x = h
[VOZ]
Resumen, para que lo copies. Tenemos f de x igual a a x al cuadrado, más b x, más c, con a distinto de cero. La abscisa del vértice es h, igual a menos b sobre dos a. La ordenada es k, igual a f de h, que también es menos delta sobre cuatro a. La forma canónica es a, por x menos h al cuadrado, más k. Si a es positivo, el vértice es un mínimo. Si es negativo, es un máximo. Y el eje de simetría es la recta x igual a h.

## ESCENA 21 · Respuesta del reto y cierre
[VISUAL] Solución del reto paso a paso, con un recuadro amarillo. Después, una tarjeta del próximo video: «Fórmula general: demostración y ejercicio».
[PIZARRA]
a = -1, \qquad b = 6, \qquad c = -5 \qquad a < 0 \Rightarrow \text{máximo}
h = -\dfrac{6}{2(-1)} = -\dfrac{6}{-2} = 3
k = g(3) = -(3)^2 + 6(3) - 5 = -9 + 18 - 5 = 4   %% −(3)² = −9: el signo no se eleva
\boxed{V(3,\, 4),\ \text{máximo}}
[VOZ]
La respuesta del reto. Aquí a es menos uno, b es seis y c es menos cinco. Como a es negativo, el vértice es un máximo. La abscisa h es menos seis sobre dos por menos uno, es decir, menos seis sobre menos dos, que da tres. Para k evaluamos g en tres, y aquí hay una trampa. Menos x al cuadrado, con x igual a tres, es el opuesto de tres al cuadrado: menos nueve, no nueve. Entonces queda menos nueve, más dieciocho, menos cinco, que da cuatro. El vértice es el punto tres, cuatro, y es un máximo. Si te dio eso, felicitaciones. En el próximo video vamos a demostrar la fórmula general de la ecuación cuadrática con la misma técnica: completar el cuadrado. Si entendiste el porqué de cada paso, ya puedes resolver cualquier ejercicio como este. Suscríbete para no perderte el siguiente.
