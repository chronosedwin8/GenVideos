---
canal: cursos-online
tipo: ejercicio
termino: Vértice de una parábola
slug: vertice-parabola
temporada: 1 · Función cuadrática y parábolas
relacionados: [raices-formula-general, graficar-cuadratica, forma-canonica]
creado_para_ninos: false
---

# Ficha: hallar el vértice de una parábola

## 1. Teoría que se usa (con fuente)
- **Definición (función cuadrática):** f(x) = ax² + bx + c, con a, b, c ∈ ℝ y a ≠ 0. Su gráfica es una parábola con eje vertical.
  Fuentes: Stewart, Redlin y Watson, *Precálculo: matemáticas para el cálculo*, sec. «Funciones cuadráticas; máximos y mínimos».
  OpenStax, *Álgebra y trigonometría 2e*, cap. 5.
- **Teorema del vértice:** el vértice es V(h, k) con h = −b/(2a) y k = f(h).
  - **Demostración:** completar el cuadrado: ax² + bx + c = a(x − h)² + k, con k = (4ac − b²)/(4a).
  - Como (x − h)² ≥ 0 para todo x real:
    - si a > 0, entonces f(x) ≥ k, con igualdad solo en x = h (mínimo);
    - si a < 0, entonces f(x) ≤ k (máximo).
- **Corolarios:**
  1. Si a > 0 la parábola abre hacia arriba y k es el mínimo; si a < 0 abre hacia abajo y k es el máximo.
  2. El eje de simetría es x = −b/(2a).
  3. k = −Δ/(4a), con Δ = b² − 4ac.
- **Otras propiedades usadas en el ejercicio:**
  - ley de los signos;
  - jerarquía de operaciones;
  - trinomio cuadrado perfecto;
  - propiedad del producto nulo (si p·q = 0, entonces p = 0 o q = 0).

## 2. Ejercicio principal
f(x) = 2x² − 8x + 6.
- **Coeficientes y vértice:** a = 2, b = −8, c = 6. Entonces h = −(−8)/(2·2) = 8/4 = 2 y k = f(2) = 2·4 − 16 + 6 = −2, así que **V(2, −2)**. Como a > 0, es un **mínimo**.
- **Forma canónica:** f(x) = 2(x − 2)² − 2.
- **Discriminante:** Δ = (−8)² − 4·2·6 = 64 − 48 = 16, y −Δ/(4a) = −16/8 = −2 ✓.
- **Puntos notables:**
  - eje de simetría: x = 2;
  - corte con el eje y: (0, 6);
  - punto simétrico: (4, 6);
  - raíces: x = 1 y x = 3, porque 2(x − 1)(x − 3) = 0.
- **Dominio y rango:** dominio ℝ; rango [−2, +∞).

## 3. Problema aplicado (caso actual)
- **Caso:** en 2025 el Banco Virtual de Recursos de **Colombia Programa (MinTIC)** publicó la guía «Función cuadrática» para grado once,
  de Álvaro Fernando Mejía Figueredo (licencia CC BY-NC-ND 4.0).
  - La guía usa la función cuadrática para modelar trayectorias parabólicas con PhET, GeoGebra y micro:bit.
  - Con ese modelo se predicen la altura máxima y el tiempo de vuelo.
  - Solo se menciona: no se copia su contenido.
- **Problema (redacción propia):** y(t) = −5t² + 20t (t en s, y en m).
  - Es un modelo simplificado: sin resistencia del aire, con g ≈ 10 m/s² y velocidad inicial de 20 m/s, lanzado desde el suelo.
  - Coeficientes: a = −5, b = 20, c = 0.
  - Vértice: h = −20/(2·(−5)) = 2 s y k = y(2) = −20 + 40 = 20 m, así que **altura máxima 20 m a los 2 s**.
  - Raíces t = 0 y t = 4: aterriza a los 4 s. El dominio con sentido físico es [0, 4].

## 4. Errores comunes (aporte de Edwin, confirmar)
1. Olvidar el signo menos de −b/(2a) cuando b < 0: da h = −8/4 = −2 y f(−2) = 30, que no es el mínimo.
2. Multiplicar antes de elevar al cuadrado: −5·2² = −20, no (−10)² = 100.
3. Responder solo h: el vértice es un punto (h, k).
- Consejo de aula (propuesto): predecir máximo o mínimo con el signo de a antes de calcular.

## 5. Reto
g(x) = −x² + 6x − 5. Coeficientes: a = −1, b = 6, c = −5.
- Vértice: h = −6/(2·(−1)) = 3 y k = g(3) = −9 + 18 − 5 = 4, así que **V(3, 4)**, que es un máximo.
- Comprobación: forma canónica −(x − 3)² + 4; raíces 1 y 5.

## 6. Verificación
`python canales/cursos-online/episodios/vertice-parabola/codigo/verificar.py` → **34 de 34 comprobaciones OK** (3 dic 2026, SymPy).
Esto incluye el teorema general simbólico, cada paso intermedio del tablero, el problema, el reto y los dos Shorts.

## 7. Palabras clave SEO
- Principal: «cómo hallar el vértice de una parábola».
- Secundarias:
  - «vértice de una función cuadrática»;
  - «fórmula del vértice −b/2a»;
  - «completar el cuadrado»;
  - «forma canónica de la parábola»;
  - «eje de simetría»;
  - «altura máxima función cuadrática»;
  - «ejercicio resuelto parábola».

## Fuentes
- [Colombia Programa · MinTIC, guía «Función cuadrática», grado once (2025)](https://mintic.gov.co/colombiaprograma/847/articles-407312_recurso_1.pdf)
- [OpenStax, Álgebra y trigonometría 2e (cap. 5, Funciones polinómicas y racionales)](https://openstax.org/details/books/%C3%A1lgebra-y-trigonometr%C3%ADa-2ed)
- Stewart, J., Redlin, L. y Watson, S. *Precálculo: matemáticas para el cálculo*. Cengage Learning.
- [Icfes, Cuadernillo de preguntas Matemáticas Saber 11.º 2026](https://www.icfes.gov.co/wp-content/uploads/2026/04/09-Marzo_Cuadernillo-de-Preguntas-Matematicas-Saber-11-2026.pdf)
  Revisado: no trae una pregunta de vértice, pero la pregunta 31 es una ecuación cuadrática. Sirve como contexto, no se cita en el video.
