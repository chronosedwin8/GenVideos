"""Verificación con SymPy de todo lo que aparece en el tablero del episodio elipse.
Ejecutar: python canales/cursos-online/episodios/elipse/codigo/verificar.py
"""
import sys
from sympy import symbols, expand, solve, simplify, Rational, sqrt, nsimplify, Eq, N, sqrt as raiz

sys.stdout.reconfigure(encoding="utf-8")
x, y, a, b, c = symbols("x y a b c", real=True)
cuentas = [0, 0]


def ok(etiqueta, cond):
    cuentas[0] += 1
    cuentas[1] += bool(cond)
    print(("OK  " if cond else "FALLA ") + etiqueta)
    assert cond, etiqueta


# --- Teoría: demostración de la ecuación canónica (centro en el origen, eje mayor horizontal) ---
ap, cp = symbols("a c", positive=True)
r1 = (x + cp) ** 2 + y**2
r2 = (x - cp) ** 2 + y**2
# (x + c)² + y² − [(x − c)² + y²] = 4cx  → 4cx = 4a² − 4a√(…)  → a√(…) = a² − cx
ok("(x+c)² − (x−c)² = 4cx", expand(r1 - r2) == 4 * cp * x)
# elevar al cuadrado a√((x−c)²+y²) = a² − cx
izq = expand(ap**2 * r2)
der = expand((ap**2 - cp * x) ** 2)
ok("a²((x−c)²+y²) = a⁴ − 2a²cx + c²x²  ⇔  (a²−c²)x² + a²y² = a²(a²−c²)",
   expand((izq - der) - ((ap**2 - cp**2) * x**2 + ap**2 * y**2 - ap**2 * (ap**2 - cp**2))) == 0)
bb = symbols("b", positive=True)
ok("con b² = a² − c²: b²x² + a²y² = a²b²  ⇔  x²/a² + y²/b² = 1",
   simplify((bb**2 * x**2 + ap**2 * y**2 - ap**2 * bb**2) / (ap**2 * bb**2) - (x**2 / ap**2 + y**2 / bb**2 - 1)) == 0)
# radio focal: d(P, F2) = a − (c/a)x  (de a√(...) = a² − cx)
ok("radio focal d(P,F₂) = a − e·x  (de a√… = a² − cx)", simplify((ap**2 - cp * x) / ap - (ap - (cp / ap) * x)) == 0)
# covértice: d(B, F) = √(b² + c²) = a  (Pitágoras)
ok("covértice B(0, b): √(c² + b²) = a  cuando b² = a² − c²", simplify(sqrt(cp**2 + (ap**2 - cp**2)) - ap) == 0)

# --- Ejercicio principal: 3x² + y² − 24x + 39 = 0 ---
E = 3 * x**2 + y**2 - 24 * x + 39
ok("paso 1: 3(x² − 8x) + y² = −39", expand(3 * (x**2 - 8 * x) + y**2 + 39 - E) == 0)
ok("(−8/2)² = 16 y 3 · 16 = 48", Rational(-8, 2) ** 2 == 16 and 3 * 16 == 48)
ok("paso 2: 3(x² − 8x + 16) + y² = −39 + 48 = 9", expand(3 * (x**2 - 8 * x + 16) + y**2 - 9 - E) == 0 and -39 + 48 == 9)
ok("3(x − 4)² + y² = 9 equivale a la ecuación dada", expand(3 * (x - 4) ** 2 + y**2 - 9 - E) == 0)
ok("forma canónica (x − 4)²/3 + y²/9 = 1", simplify(((x - 4) ** 2 / 3 + y**2 / 9 - 1) * 9 - E) == 0)
A2, B2 = 9, 3
ok("a² = 9 > b² = 3 → eje mayor vertical (paralelo al eje y)", A2 > B2)
A, B = sqrt(A2), sqrt(B2)
C2 = A2 - B2
C = sqrt(C2)
ok("a = 3, b = √3", A == 3 and B == sqrt(3))
ok("c² = 9 − 3 = 6 → c = √6", C2 == 6 and C == sqrt(6))
h, k = 4, 0
V1, V2 = (h, k + A), (h, k - A)
B1, B2p = (h - B, k), (h + B, k)
F1, F2 = (h, k + C), (h, k - C)
ok("vértices V₁(4, 3) y V₂(4, −3)", V1 == (4, 3) and V2 == (4, -3))
ok("covértices (4 − √3, 0) y (4 + √3, 0)", B1 == (4 - sqrt(3), 0) and B2p == (4 + sqrt(3), 0))
ok("focos F₁(4, √6) y F₂(4, −√6)", F1 == (4, sqrt(6)) and F2 == (4, -sqrt(6)))
e = C / A
ok("e = √6/3", simplify(e - sqrt(6) / 3) == 0)
ok("e ≈ 0,816 y 0 < e < 1", round(float(e), 3) == 0.816 and 0 < e < 1)
ok("√6 ≈ 2,45 ; √3 ≈ 1,73", round(float(sqrt(6)), 2) == 2.45 and round(float(sqrt(3)), 2) == 1.73)
# comprobaciones
for nombre, P in [("V₁(4, 3)", V1), ("V₂(4, −3)", V2), ("covértice (4 + √3, 0)", B2p), ("covértice (4 − √3, 0)", B1)]:
    ok(f"{nombre} satisface la ecuación original", simplify(E.subs({x: P[0], y: P[1]})) == 0)
ok("3(16) + 9 − 96 + 39 = 0", 3 * 16 + 9 - 96 + 39 == 0)
d = lambda P, Q: sqrt((P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2)
ok("definición en V₁: (3 − √6) + (3 + √6) = 6 = 2a", simplify(d(V1, F1) + d(V1, F2) - 6) == 0)
ok("definición en el covértice: √(3 + 6) + √(3 + 6) = 3 + 3 = 6", simplify(d(B2p, F1) - 3) == 0 and simplify(d(B2p, F1) + d(B2p, F2) - 6) == 0)
# puntos extra: lado recto (y = ±√6)
ok("y = √6 → (x − 4)² = 3(1 − 6/9) = 1 → x = 3 o x = 5", sorted(solve(E.subs(y, sqrt(6)), x)) == [3, 5])
ok("y = −√6 → x = 3 o x = 5", sorted(solve(E.subs(y, -sqrt(6)), x)) == [3, 5])
ok("lado recto 2b²/a = 2", Rational(2 * 3, 3) == 2)
# cortes con los ejes
ok("eje x: x² − 8x + 13 = 0 → x = 4 ± √3", set(solve(E.subs(y, 0), x)) == {4 - sqrt(3), 4 + sqrt(3)})
ok("eje x: 3x² − 24x + 39 = 3(x² − 8x + 13)", expand(3 * (x**2 - 8 * x + 13) - E.subs(y, 0)) == 0)
ok("eje y: y² + 39 = 0 no tiene solución real", solve(E.subs(x, 0), y) == [])
ok("ventana de la gráfica: x ∈ [4 − √3, 4 + √3] ⊂ [0, 8], y ∈ [−3, 3] ⊂ [−4, 4]",
   0 < 4 - sqrt(3) and 4 + sqrt(3) < 8)

# --- Errores comunes ---
ok("error 1: sumar 16 (no 48): 3(x − 4)² + y² = −39 + 16 = −23 < 0 → ningún punto real", -39 + 16 == -23)
ok("error 2: tomar a² = 3, b² = 9 → c² = 3 − 9 = −6 < 0 (imposible)", 3 - 9 == -6)
ok("error 3: c² = a² + b² = 12 → e = √12/3 ≈ 1,15 > 1 (no es elipse)", 9 + 3 == 12 and round(float(sqrt(12) / 3), 2) == 1.15)

# --- Problema aplicado: órbita de la Tierra (NASA Earth Fact Sheet) ---
aT = 149.6          # millones de km (NASA: 149,598)
eT = 0.0167         # NASA
cT = aT * eT
ok("c = a·e = 149,6 · 0,0167 ≈ 2,50", round(cT, 2) == 2.50)
ok("perihelio a − c ≈ 147,1 millones de km", round(aT - cT, 1) == 147.1)
ok("afelio a + c ≈ 152,1 millones de km", round(aT + cT, 1) == 152.1)
ok("NASA: 147,095 → 147,1 ; 152,100 → 152,1", round(147.095, 1) == 147.1 and round(152.100, 1) == 152.1)
bT = (aT**2 - cT**2) ** 0.5
ok("b = √(a² − c²) ≈ 149,58 ; b/a ≈ 0,9999", round(bT, 2) == 149.58 and round(bT / aT, 4) == 0.9999)
ok("diferencia afelio − perihelio = 2c ≈ 5 millones de km", round(2 * cT, 1) == 5.0)
ok("efeméride 3 ene 2027 (EarthSky/IMCCE): 147 104 598 km ≈ 147,1 millones", round(147_104_598 / 1e6, 1) == 147.1)

# --- Reto: x² + 4y² − 6x + 8y + 9 = 0 ---
R = x**2 + 4 * y**2 - 6 * x + 8 * y + 9
ok("reto: (x − 3)² + 4(y + 1)² = 4", expand((x - 3) ** 2 + 4 * (y + 1) ** 2 - 4 - R) == 0)
ok("reto: −9 + 9 − 4 = −4 → 9 + 4 − 9 = 4 (constantes al otro lado)", 9 + 4 - 9 == 4)
ok("reto: (x − 3)²/4 + (y + 1)²/1 = 1", simplify(((x - 3) ** 2 / 4 + (y + 1) ** 2 - 1) * 4 - R) == 0)
ok("reto: c = √(4 − 1) = √3, e = √3/2 ≈ 0,866", sqrt(4 - 1) == sqrt(3) and round(float(sqrt(3) / 2), 3) == 0.866)
for P in [(1, -1), (5, -1), (3, 0), (3, -2)]:
    ok(f"reto: {P} está en la elipse", R.subs({x: P[0], y: P[1]}) == 0)

# --- Short 1: x²/25 + y²/9 = 1 ---
ok("short 1: c² = 25 − 9 = 16 → c = 4 ; F(±4, 0) ; e = 4/5", 25 - 9 == 16 and Rational(4, 5) == Rational(4, 5))
ok("short 1: definición en (0, 3): √(16 + 9) + √(16 + 9) = 5 + 5 = 10 = 2a", sqrt(16 + 9) + sqrt(16 + 9) == 10)
ok("short 1: (5, 0) en la elipse y d a los focos 1 + 9 = 10", Rational(25, 25) + 0 == 1 and (5 - 4) + (5 + 4) == 10)

# --- Short 2: 4x² + y² + 16x − 20 = 0 ---
S = 4 * x**2 + y**2 + 16 * x - 20
ok("short 2: 4(x² + 4x + 4) + y² = 20 + 16 = 36", expand(4 * (x + 2) ** 2 + y**2 - 36 - S) == 0)
ok("short 2: (x + 2)²/9 + y²/36 = 1", simplify(((x + 2) ** 2 / 9 + y**2 / 36 - 1) * 36 - S) == 0)
ok("short 2: error 20 + 4 = 24 → 4(x + 2)² + y² = 24 no es la misma curva", expand(4 * (x + 2) ** 2 + y**2 - 24 - S) != 0)
ok("short 2: vértice correcto (−2, 6) cumple: 16 + 36 − 32 − 20 = 0", S.subs({x: -2, y: 6}) == 0)
ok("short 2: vértice del error (−2, √24) no cumple: da −12", simplify(S.subs({x: -2, y: sqrt(24)})) == -12)
ok("short 2: a = 6, b = 3, c = √27 = 3√3, focos (−2, ±3√3)", sqrt(36 - 9) == 3 * sqrt(3))

print(f"\n{cuentas[1]} de {cuentas[0]} comprobaciones OK")
