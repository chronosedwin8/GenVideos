---
canal: cursos-online
tipo: ejercicio
termino: Elementos de una elipse (focos, vértices y excentricidad)
slug: elipse
temporada: 4 · Geometría analítica
relacionados: [circunferencia, parabola-foco-directriz, hiperbola, identificar-conica, vertice-parabola]
creado_para_ninos: false
---

# Ficha: focos, vértices y excentricidad de una elipse

Pedido de Edwin (4 dic 2026). Enunciado tomado de la imagen que envió («Ejercicio 10»). El origen de la hoja de ejercicios no se conoce:
se presenta como ejercicio propio del canal, y el enunciado es un ejercicio estándar de geometría analítica.

## 1. Teoría que se usa (con fuente)
- **Definición (lugar geométrico):** la elipse es el conjunto de puntos P del plano tales que d(P, F₁) + d(P, F₂) = 2a. Las condiciones son:
  - d(F₁, F₂) = 2c;
  - 2a > 2c > 0.
  - Fuentes: OpenStax, *Precálculo 2e*, sec. 10.1 «La elipse»; Swokowski y Cole, *Álgebra y trigonometría con geometría analítica*, cap. 11.
- **Elementos:**
  - centro: el punto medio de los focos;
  - vértices: los extremos del eje mayor, que mide 2a;
  - covértices: los extremos del eje menor, que mide 2b.
- **Teorema a² = b² + c²:**
  - el covértice B equidista de los focos, por simetría;
  - por la definición, cada distancia mide a;
  - en el triángulo rectángulo O F₂ B se aplica el teorema de Pitágoras.
  - **Corolario:** c < a y b < a. Por eso a² es siempre el mayor denominador.
- **Teorema (ecuación canónica):** con F(±c, 0), la definición equivale a x²/a² + y²/b² = 1.
  - La demostración tiene 8 renglones: se despeja un radical y se eleva al cuadrado dos veces.
  - Se usa b² = a² − c².
  - El paso intermedio a√((x − c)² + y²) = a² − cx da el **radio focal d(P, F₂) = a − e·x**, que se usa en el problema aplicado.
- **Traslación:** con centro C(h, k) se reemplaza x por x − h y y por y − k.
  - Si el mayor denominador está bajo y, la elipse es vertical: V(h, k ± a), B(h ± b, k), F(h, k ± c).
- **Excentricidad:** e = c/a.
  - Corolario: 0 < e < 1.
  - Si e está cerca de 0, la elipse es casi una circunferencia; si está cerca de 1, es muy alargada.
- **Otras propiedades usadas:**
  - propiedad uniforme de la igualdad;
  - factor común;
  - trinomio cuadrado perfecto;
  - distancia entre dos puntos;
  - raíz principal (a, b, c > 0).

## 2. Ejercicio principal
3x² + y² − 24x + 39 = 0.
- **Transformación:**
  1. Agrupar: 3x² − 24x + y² = −39.
  2. Factor común: 3(x² − 8x) + y² = −39.
  3. Completar el cuadrado: (−8/2)² = 16, así que se suma 3 · 16 = 48 a ambos miembros. Queda 3(x − 4)² + y² = 9.
  4. Dividir entre 9: **(x − 4)²/3 + y²/9 = 1**.
- **Centro y semiejes:** C(4, 0); a² = 9 y b² = 3. El mayor denominador está bajo y, así que el **eje mayor es vertical**.
  - a = 3 y b = √3 ≈ 1,73.
  - c² = 9 − 3 = 6, así que c = √6 ≈ 2,45.
- **Elementos:**
  - **Vértices:** V₁(4, 3) y V₂(4, −3).
  - **Covértices:** (4 − √3, 0) y (4 + √3, 0).
  - **Focos:** F₁(4, √6) y F₂(4, −√6).
  - Ejes: el mayor mide 6 y el menor, 2√3.
- **Excentricidad:** e = √6/3 ≈ 0,816.
- **Comprobaciones:**
  - V₁ en la ecuación original: 48 + 9 − 96 + 39 = 0 ✓;
  - definición en V₁: (3 − √6) + (3 + √6) = 6 = 2a ✓;
  - del covértice a cada foco: √(3 + 6) = 3 = a ✓.
- **Para la gráfica:**
  - a la altura de los focos (y = ±√6), x = 3 o x = 5; el lado recto mide 2b²/a = 2;
  - corta el eje x en los covértices;
  - **no corta el eje y**, porque y² + 39 = 0 no tiene solución real.
  - Ventana: x ∈ [−1, 9], y ∈ [−4, 4], con la misma escala en los dos ejes.
  - Curva paramétrica: x = 4 + √3 cos t, y = 3 sen t.

## 3. Problema aplicado (caso actual)
- **Primera ley de Kepler (*Astronomia nova*, 1609):** las órbitas de los planetas son elipses y el Sol está en uno de los focos.
- **Datos de NASA (Earth Fact Sheet, consultado el 4 dic 2026):**
  - semieje mayor: 149,598 millones de km;
  - excentricidad: 0,0167;
  - perihelio: 147,095 millones de km;
  - afelio: 152,100 millones de km.
- **Caso actual:** el perihelio de enero de 2027 es el 3 de enero a las 02:33 UTC, a 147 104 598 km.
  - En UTC−5 es el 2 de enero a las 9:33 p. m.
  - Fuentes: EarthSky (artículo actualizado el 27 ago 2026) y las efemérides del IMCCE, que dan 147 104 592 km.
  - En la voz se dice «en la noche del 2 al 3 de enero, según tu país», para no atar la frase a una zona horaria.
- **Problema (redacción propia):** con a ≈ 149,6 y e ≈ 0,0167, hallar el perihelio y el afelio.
  - **Fundamento:** el radio focal es d(P, F₂) = a − e·x con −a ≤ x ≤ a. El mínimo es a − c, en el vértice cercano; el máximo es a + c, en el vértice opuesto.
  - **Cálculo:** c = a·e ≈ 2,50, así que el perihelio es ≈ **147,1** y el afelio ≈ **152,1** millones de km. Coincide con NASA.
  - b ≈ 149,58 y b/a ≈ 0,9999: a escala, la órbita parece una circunferencia.

## 4. Errores comunes (aporte de Edwin, confirmado el 4 dic 2026)
1. Sumar 16 en lugar de 3 · 16 a la derecha. Queda 3(x − 4)² + y² = −23, que no tiene ningún punto real.
2. Suponer que a² siempre va bajo x. Daría c² = 3 − 9 = −6, que es imposible.
3. Usar c² = a² + b², que es la relación de la hipérbola. Daría e = √12/3 ≈ 1,15 > 1.
- Consejo de aula (confirmado): revisar la excentricidad. Si no está entre 0 y 1, hay un error en un paso anterior.

## 5. Reto
x² + 4y² − 6x + 8y + 9 = 0.
- Transformación: (x − 3)² + 4(y + 1)² = 4, es decir, (x − 3)²/4 + (y + 1)²/1 = 1.
- **Elementos:** C(3, −1); a = 2, b = 1, c = √3; la elipse es **horizontal**.
  - Vértices: V(1, −1) y V(5, −1).
  - Focos: F(3 ± √3, −1).
  - Excentricidad: e = √3/2 ≈ 0,866.
- Contrasta con el ejercicio principal: allí la elipse es vertical; aquí hay que completar el cuadrado dos veces.

## 6. Shorts
- **Short 1:** x²/25 + y²/9 = 1.
  - a = 5, b = 3, c = 4; F(±4, 0); e = 4/5.
  - La prueba es el triángulo 3-4-5 desde el covértice: 5 + 5 = 10 = 2a.
- **Short 2:** 4x² + y² + 16x − 20 = 0.
  - Error: sumar 4 en vez de 16. Lo correcto es 4(x + 2)² + y² = 36, es decir, (x + 2)²/9 + y²/36 = 1.
  - La prueba es el vértice V(−2, 6): 16 + 36 − 32 − 20 = 0. El vértice que sale con el error, (−2, √24), da −12.

## 7. Verificación
`python canales/cursos-online/episodios/elipse/codigo/verificar.py` → **60 de 60 comprobaciones OK** (4 dic 2026, SymPy).
Esto incluye:
- la demostración simbólica: cada renglón, el radio focal y el covértice;
- cada paso del tablero;
- los puntos de la gráfica;
- los errores;
- la órbita terrestre;
- el reto y los dos Shorts.

## 8. Palabras clave SEO
- Principal: «focos vértices y excentricidad de una elipse».
- Secundarias:
  - «elipse ejercicio resuelto»;
  - «ecuación general de la elipse a canónica»;
  - «completar el cuadrado elipse»;
  - «cómo graficar una elipse»;
  - «excentricidad de la elipse»;
  - «elipse vertical»;
  - «c² = a² − b²»;
  - «primera ley de Kepler elipse».

## Fuentes
- [OpenStax, Precálculo 2e, sec. 10.1 «La elipse»](https://openstax.org/books/prec%C3%A1lculo-2ed/pages/10-1-la-elipse)
- Swokowski, E. y Cole, J. *Álgebra y trigonometría con geometría analítica*. Cengage Learning (cap. «Temas de geometría analítica»).
- [NASA NSSDC, Earth Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html)
- [EarthSky, «Earth at perihelion – closest to sun – on January 2-3»](https://earthsky.org/tonight/earth-comes-closest-to-sun-every-year-in-early-january/)
- [IMCCE, Périhélie 2026 et années suivantes (PDF)](https://www.imcce.fr/newsletter/medias/2026/01/docs/Perihelie_2026_plus.pdf)
- [timeanddate, Perihelion, Aphelion and the Solstices](https://timeanddate.com/astronomy/perihelion-aphelion-solstice.html)
