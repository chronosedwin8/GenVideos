"""Verificación con SymPy de todo lo que aparece en el tablero del episodio vertice-parabola.
Ejecutar: python canales/cursos-online/episodios/vertice-parabola/codigo/verificar.py
"""
from sympy import symbols, expand, solve, simplify, Rational, sqrt, diff, factor

x, t, a, b, c = symbols("x t a b c", real=True)

def ok(etiqueta, cond):
    print(("OK  " if cond else "FALLA ") + etiqueta)
    assert cond, etiqueta

# --- Teorema general (completar el cuadrado) ---
h = -b / (2 * a)
k = c - b**2 / (4 * a)
ok("ax²+bx+c = a(x + b/2a)² + (4ac − b²)/4a", simplify(a * (x - h) ** 2 + k - (a * x**2 + b * x + c)) == 0)
ok("k = f(h)", simplify((a * h**2 + b * h + c) - k) == 0)
ok("k = −Δ/(4a)", simplify(k - (-(b**2 - 4 * a * c) / (4 * a))) == 0)

# --- Ejercicio principal: f(x) = 2x² − 8x + 6 ---
f = 2 * x**2 - 8 * x + 6
A, B, C = 2, -8, 6
hh = Rational(-B, 2 * A)
kk = f.subs(x, hh)
ok("h = −(−8)/(2·2) = 2", hh == 2)
ok("k = f(2) = −2", kk == -2)
ok("2·2² − 8·2 + 6 = 8 − 16 + 6 = −2", 2 * 4 - 16 + 6 == -2)
ok("forma canónica 2(x − 2)² − 2", expand(2 * (x - 2) ** 2 - 2 - f) == 0)
ok("paso intermedio 2(x² − 4x) + 6", expand(2 * (x**2 - 4 * x) + 6 - f) == 0)
ok("paso intermedio 2(x² − 4x + 4 − 4) + 6", expand(2 * (x**2 - 4 * x + 4 - 4) + 6 - f) == 0)
ok("paso intermedio 2(x − 2)² − 8 + 6", expand(2 * (x - 2) ** 2 - 8 + 6 - f) == 0)
delta = B**2 - 4 * A * C
ok("Δ = 64 − 48 = 16", delta == 16)
ok("k = −16/8 = −2", Rational(-delta, 4 * A) == -2)
ok("raíces 1 y 3", sorted(solve(f, x)) == [1, 3])
ok("factorización 2(x − 1)(x − 3)", expand(2 * (x - 1) * (x - 3) - f) == 0)
ok("corte con eje y: f(0) = 6", f.subs(x, 0) == 6)
ok("simétrico: f(4) = 6", f.subs(x, 4) == 6)
ok("punto medio de raíces = h", Rational(1 + 3, 2) == hh)
ok("f(1) = 0 y f(3) = 0", f.subs(x, 1) == 0 and f.subs(x, 3) == 0)
ok("puntos extra: f(−0,5)=10,5 ; f(4,5)=10,5", f.subs(x, Rational(-1, 2)) == Rational(21, 2) and f.subs(x, Rational(9, 2)) == Rational(21, 2))
ok("mínimo (derivada, solo control): f'(2) = 0", diff(f, x).subs(x, 2) == 0)

# --- Problema aplicado: h(t) = −5t² + 20t ---
H = -5 * t**2 + 20 * t
tv = Rational(-20, 2 * (-5))
ok("t = −20/(2·(−5)) = 2", tv == 2)
ok("h(2) = −20 + 40 = 20", H.subs(t, 2) == 20)
ok("aterriza en t = 4 (raíces 0 y 4)", sorted(solve(H, t)) == [0, 4])
ok("forma canónica −5(t − 2)² + 20", expand(-5 * (t - 2) ** 2 + 20 - H) == 0)
ok("h(1) = h(3) = 15", H.subs(t, 1) == 15 and H.subs(t, 3) == 15)

# --- Errores comunes ---
ok("error: h = −8/4 = −2 da f(−2) = 30 ≠ mínimo", f.subs(x, -2) == 30)

# --- Reto: y = −x² + 6x − 5 ---
g = -x**2 + 6 * x - 5
ok("reto: h = −6/(2·(−1)) = 3", Rational(-6, 2 * (-1)) == 3)
ok("reto: k = g(3) = 4", g.subs(x, 3) == 4)
ok("reto: forma canónica −(x − 3)² + 4", expand(-(x - 3) ** 2 + 4 - g) == 0)
ok("reto: raíces 1 y 5", sorted(solve(g, x)) == [1, 5])

# --- Short 1: y = x² − 6x + 5 ---
s1 = x**2 - 6 * x + 5
ok("short 1: h = 3, k = −4", Rational(6, 2) == 3 and s1.subs(x, 3) == -4)
# --- Short 2: y = 3x² + 12x + 7 (error del signo) ---
s2 = 3 * x**2 + 12 * x + 7
ok("short 2: h = −12/6 = −2", Rational(-12, 6) == -2)
ok("short 2: k = 3·4 − 24 + 7 = −5", s2.subs(x, -2) == -5 and 3 * 4 - 24 + 7 == -5)
ok("short 2: con el error h = 2 → 3·4 + 24 + 7 = 43", s2.subs(x, 2) == 43)
print("Todo verificado.")
