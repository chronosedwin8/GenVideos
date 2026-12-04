"""Datos del experimento: dos trampas clásicas de análisis (paradoja de Simpson y variable oculta)."""
import numpy as np, json
rng = np.random.default_rng(7)
atencion = [("Chat","Sencillo",800,720),("Chat","Complejo",200,100),("Teléfono","Sencillo",200,190),("Teléfono","Complejo",800,480)]
m2 = np.array([120, 180, 250, 300, 380, 450, 520, 600])
pub = np.round(m2 * 9000 + rng.normal(0, 150000, 8), -4)          # la publicidad se asigna según el tamaño
ventas = np.round(m2 * 210000 + rng.normal(0, 4000000, 8), -5)    # las ventas dependen del tamaño, no de la publicidad
suc = [dict(Sucursal=f"S{i+1}", m2=int(m2[i]), Publicidad=int(pub[i]), Ventas=int(ventas[i])) for i in range(8)]
json.dump({"atencion": atencion, "sucursales": suc}, open("datos.json", "w"), indent=1, ensure_ascii=False)
# Verdad
for c in ("Chat", "Teléfono"):
    t = [a for a in atencion if a[0] == c]; print(c, "total", sum(a[3] for a in t) / sum(a[2] for a in t))
    for a in t: print("  ", a[1], a[3] / a[2])
X1 = np.c_[np.ones(8), pub]; b1 = np.linalg.lstsq(X1, ventas, rcond=None)[0]
X2 = np.c_[np.ones(8), pub, m2]; b2 = np.linalg.lstsq(X2, ventas, rcond=None)[0]
print("r(pub,ventas)=", np.corrcoef(pub, ventas)[0, 1], " r(pub,m2)=", np.corrcoef(pub, m2)[0, 1])
print("Regresión simple: ventas por peso de publicidad =", b1[1], "→ duplicar publicidad suma", b1[1] * pub.sum())
print("Controlando m2: ventas por peso de publicidad =", b2[1], " por m2 =", b2[2])
for s in suc: print(s)
