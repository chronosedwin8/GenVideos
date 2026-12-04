"""Íconos e imágenes de bibliotecas abiertas para enriquecer los videos (todos los canales y proyectos).

Fuentes (solo licencias que permiten uso comercial y modificación):
  · Íconos: Iconify (https://iconify.design), que reúne colecciones abiertas. Se aceptan MIT, Apache-2.0, ISC,
    CC0 y CC BY 4.0 (esta última exige crédito, que se agrega solo a la descripción). Se rechazan CC BY-SA,
    GPL y NC.
  · Imágenes: Openverse (https://openverse.org, de WordPress, código abierto), que indexa Wikimedia Commons,
    Flickr, museos, NASA… Solo CC0, dominio público (PDM) y CC BY.

En los datos del episodio un medio se nombra con una referencia:
  'fluent-emoji:robot'     ícono de Iconify (prefijo:nombre)
  'img:eniac'              imagen descargada con el comando `imagen`

Todo queda en video/src/comun/medios/catalogo.json (cuerpo SVG de cada ícono + licencia y autor) y las imágenes
en video/public/medios/imagenes/. El render no usa internet: si el catálogo está al día, funciona sin conexión.

Uso:
  python scripts/medios.py buscar-icono "robot" [--estilo color|linea|marcas] [--n 30]
  python scripts/medios.py buscar-imagen "ENIAC computer" [--n 12] [--pagina 2]
  python scripts/medios.py imagen <id-openverse> <nombre>       # descarga, reduce a 1920 px y registra el crédito
  python scripts/medios.py sincronizar                          # descarga los íconos citados en video/src que falten
  python scripts/medios.py creditos <canal> <slug>              # créditos del episodio → creditos_medios.json
  python scripts/medios.py lista                                # qué hay en el catálogo
"""
import argparse
import io
import json
import re
import sys
import time
from pathlib import Path

import requests

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = Path(__file__).resolve().parent.parent
VIDEO = RAIZ / "video"
CATALOGO = VIDEO / "src" / "comun" / "medios" / "catalogo.json"
CARPETA_IMG = VIDEO / "public" / "medios" / "imagenes"
H = {"User-Agent": "estudio-video/1.0 (videos educativos; uso de bibliotecas abiertas)"}
ICONIFY = "https://api.iconify.design"
OPENVERSE = "https://api.openverse.org/v1/images/"

LICENCIAS_ICONOS = {"MIT", "Apache-2.0", "ISC", "CC0-1.0", "CC-BY-4.0", "CC-BY-3.0", "OFL-1.1"}
CON_CREDITO = {"CC-BY-4.0", "CC-BY-3.0"}
LICENCIAS_IMG = "cc0,pdm,by"
NOMBRE_LIC = {"cc0": "CC0", "pdm": "dominio público", "by": "CC BY"}

ESTILOS = {
    # 3D y a color: lo más vistoso para niños y para tarjetas grandes
    "color": ["fluent-emoji", "fluent-emoji-flat", "noto", "flat-color-icons", "fxemoji", "streamline-plump-color"],
    # de línea, monocromos (toman el color del tema)
    "linea": ["lucide", "tabler", "ph", "material-symbols", "mdi", "icon-park-outline"],
    # logos de marcas y programas (CC0; úsalos para nombrar el producto, nunca como si fueran tuyos)
    "marcas": ["logos", "simple-icons", "devicon", "skill-icons", "vscode-icons"],
}
REF = re.compile(r"""['"`]((?:img|[a-z0-9]+(?:-[a-z0-9]+)*):[a-z0-9]+(?:-[a-z0-9]+)*)['"`]""")


def leer_catalogo():
    if CATALOGO.exists():
        return json.loads(CATALOGO.read_text(encoding="utf-8"))
    return {"iconos": {}, "imagenes": {}, "colecciones": {}}


def guardar_catalogo(c):
    CATALOGO.parent.mkdir(parents=True, exist_ok=True)
    c["iconos"] = dict(sorted(c["iconos"].items()))
    c["imagenes"] = dict(sorted(c["imagenes"].items()))
    CATALOGO.write_text(json.dumps(c, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def colecciones(prefijos):
    r = requests.get(f"{ICONIFY}/collections", params={"prefixes": ",".join(prefijos)}, headers=H, timeout=30)
    r.raise_for_status()
    return r.json()


def get_json(url, **kw):
    r = requests.get(url, headers=H, timeout=60, **kw)
    r.raise_for_status()
    return r.json()


# ───────────────────────── íconos ─────────────────────────

def cmd_buscar_icono(a):
    estilos = [a.estilo] if a.estilo else ["color", "linea"]
    hubo = False
    for est in estilos:
        res = get_json(f"{ICONIFY}/search", params={"query": a.consulta, "prefixes": ",".join(ESTILOS[est]), "limit": max(32, a.n)})
        iconos = res.get("icons", [])[: a.n if a.estilo else max(6, a.n // 2)]
        if not iconos:
            continue
        hubo = True
        print(f"── {est} ──")
        info = res.get("collections", {})
        for ref in iconos:
            p = ref.split(":")[0]
            lic = info.get(p, {}).get("license", {}).get("spdx", "?")
            print(f"{ref:45} {info.get(p, {}).get('name', p)} · {lic}")
    if not hubo:
        print("Sin resultados. Prueba en inglés (las colecciones nombran los íconos en inglés) o con otra palabra.")
        return
    print("\nTip: todo 'fluent-emoji-flat:x' existe también en 3D como 'fluent-emoji:x' (la búsqueda de Iconify no lo lista).")
    print("Vista previa: https://icon-sets.iconify.design/<prefijo>/<nombre>/ · Úsalo como icono: '<prefijo>:<nombre>'")


def descargar_iconos(refs, cat):
    por_prefijo = {}
    for r in refs:
        p, n = r.split(":", 1)
        por_prefijo.setdefault(p, []).append(n)
    info = colecciones(list(por_prefijo))
    errores = []
    for p, nombres in por_prefijo.items():
        col = info.get(p)
        if not col:
            errores.append(f"'{p}' no es una colección de Iconify ({', '.join(p + ':' + n for n in nombres)})")
            continue
        spdx = col.get("license", {}).get("spdx", "")
        if spdx not in LICENCIAS_ICONOS:
            errores.append(f"'{p}' tiene licencia {spdx or 'desconocida'}: no se permite (usa otra colección)")
            continue
        cat["colecciones"][p] = {"nombre": col.get("name"), "autor": col.get("author", {}).get("name"),
                                 "licencia": spdx, "url_licencia": col.get("license", {}).get("url"),
                                 "color": bool(col.get("palette"))}
        datos = get_json(f"{ICONIFY}/{p}.json", params={"icons": ",".join(nombres)})
        w0, h0 = datos.get("width", 16), datos.get("height", 16)
        alias = datos.get("aliases", {})
        for n in nombres:
            base, extra = n, {}
            while base in alias:  # alias → ícono original (con su transformación si la tiene)
                extra = {**alias[base], **extra}
                base = alias[base]["parent"]
            ic = datos.get("icons", {}).get(base)
            if not ic:
                errores.append(f"no existe el ícono {p}:{n} (búscalo con: python scripts/medios.py buscar-icono …)")
                continue
            ic = {**ic, **{k: v for k, v in extra.items() if k != "parent"}}
            cuerpo = ic["body"]
            if ic.get("hFlip") or ic.get("vFlip") or ic.get("rotate"):
                w, h = ic.get("width", w0), ic.get("height", h0)
                t = []
                if ic.get("rotate"):
                    t.append(f"rotate({90 * ic['rotate']} {w / 2} {h / 2})")
                if ic.get("hFlip"):
                    t.append(f"translate({w} 0) scale(-1 1)")
                if ic.get("vFlip"):
                    t.append(f"translate(0 {h}) scale(1 -1)")
                cuerpo = f'<g transform="{" ".join(t)}">{cuerpo}</g>'
            cat["iconos"][f"{p}:{n}"] = {"body": cuerpo, "w": ic.get("width", w0), "h": ic.get("height", h0),
                                          "color": bool(col.get("palette"))}
            print(f"  + {p}:{n} ({spdx})")
    return errores


COMENTARIOS = re.compile(r"/\*.*?\*/|(?<![:\"'])//[^\n]*", re.S)


def refs_de(texto):
    """Referencias de medios en código TS, sin contar las de los comentarios (ejemplos de documentación)."""
    return set(REF.findall(COMENTARIOS.sub("", texto)))


def refs_en_codigo():
    refs = set()
    for f in list((VIDEO / "src").rglob("*.ts")) + list((VIDEO / "src").rglob("*.tsx")):
        refs |= refs_de(f.read_text(encoding="utf-8"))
    return refs


def cmd_sincronizar(a):
    cat = leer_catalogo()
    refs = refs_en_codigo()
    faltan_img = sorted(r for r in refs if r.startswith("img:") and r[4:] not in cat["imagenes"])
    faltan_sfx = sorted(r for r in refs if r.startswith("sfx:") and r[4:] not in cat.get("sonidos", {}))
    candidatos = sorted(r for r in refs if not r.startswith(("img:", "sfx:")) and r not in cat["iconos"])
    errores = []
    # Solo cuentan los prefijos que son colecciones reales de Iconify (evita confundir horas como '10:30' con íconos).
    candidatos = [r for r in candidatos if re.match(r"[a-z]", r)]
    if candidatos:
        try:
            conocidos = {p for ps in ESTILOS.values() for p in ps} | set(cat["colecciones"])
            dudosos = sorted({r.split(":")[0] for r in candidatos} - conocidos)
            validos = conocidos | (set(colecciones(dudosos)) if dudosos else set())
            nuevos = [r for r in candidatos if r.split(":")[0] in validos]
            if nuevos:
                print(f"Descargando {len(nuevos)} íconos…")
                errores += descargar_iconos(nuevos, cat)
                guardar_catalogo(cat)
        except requests.RequestException as e:
            errores.append(f"sin conexión con Iconify ({e.__class__.__name__}); faltan: {', '.join(candidatos)}")
    errores += [f"falta la imagen {r}: búscala con buscar-imagen y descárgala con `imagen <id> {r[4:]}`" for r in faltan_img]
    errores += [f"falta el sonido {r}: búscalo con buscar-sonido y descárgalo con `sonido <id> {r[4:]}`" for r in faltan_sfx]
    for e in errores:
        print("✗", e)
    print(f"✓ catálogo: {len(cat['iconos'])} íconos · {len(cat['imagenes'])} imágenes")
    if errores:
        sys.exit(1)


# ───────────────────────── imágenes ─────────────────────────

def cmd_buscar_imagen(a):
    params = {"q": a.consulta, "license": LICENCIAS_IMG, "page_size": a.n, "page": a.pagina, "mature": "false"}
    if a.fuente:
        params["source"] = a.fuente
    res = get_json(OPENVERSE, params=params)
    print(f"{res.get('result_count', 0)} resultados (página {a.pagina})\n")
    for r in res.get("results", []):
        lic = f"{NOMBRE_LIC.get(r['license'], r['license'])} {r.get('license_version') or ''}".strip()
        print(f"{r['id']}  {r.get('width')}×{r.get('height')}  {lic:13} {r.get('source')}")
        print(f"   «{(r.get('title') or '')[:80]}» · {(r.get('creator') or 'autor desconocido')[:50]}")
        print(f"   {r.get('foreign_landing_url')}")
    print("\nDescarga con: python scripts/medios.py imagen <id> <nombre-corto>  → úsala como 'img:<nombre-corto>'")


def cmd_imagen(a):
    from PIL import Image
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", a.nombre):
        sys.exit("El nombre debe ir en minúsculas, sin tildes, con guiones (p. ej. eniac-1946).")
    r = get_json(f"{OPENVERSE}{a.id}/")
    if r.get("license") not in LICENCIAS_IMG.split(","):
        sys.exit(f"Licencia {r.get('license')} no permitida (solo CC0, dominio público y CC BY).")
    url = r["url"]
    if "upload.wikimedia.org" in url:
        # Wikimedia limita los originales enormes: se pide su miniatura de 1920 px (misma imagen, misma licencia).
        archivo_wm = requests.utils.unquote(url.split("?")[0].rsplit("/", 1)[-1])
        url = f"https://commons.wikimedia.org/wiki/Special:FilePath/{requests.utils.quote(archivo_wm)}?width=1920"
    for intento in range(3):
        datos = requests.get(url, headers=H, timeout=120)
        if datos.status_code != 429:
            break
        espera = int(datos.headers.get("Retry-After", "0") or 0) or 10 * (intento + 1)
        print(f"  la fuente pide esperar ({espera} s)…")
        time.sleep(min(espera, 60))
    datos.raise_for_status()
    im = Image.open(io.BytesIO(datos.content))
    im.load()
    alfa = im.mode in ("RGBA", "LA", "P") and "transparency" in im.info or im.mode in ("RGBA", "LA")
    im = im.convert("RGBA" if alfa else "RGB")
    im.thumbnail((1920, 1920))
    CARPETA_IMG.mkdir(parents=True, exist_ok=True)
    archivo = f"{a.nombre}.{'png' if alfa else 'jpg'}"
    destino = CARPETA_IMG / archivo
    im.save(destino, **({"optimize": True} if alfa else {"quality": 88, "optimize": True}))
    lic = f"{NOMBRE_LIC.get(r['license'], r['license'])} {r.get('license_version') or ''}".strip()
    autor = r.get("creator") or "autor desconocido"
    fuente = {"wikimedia": "Wikimedia Commons", "flickr": "Flickr"}.get(r.get("source"), r.get("source"))
    cat = leer_catalogo()
    cat["imagenes"][a.nombre] = {
        "archivo": f"medios/imagenes/{archivo}", "w": im.width, "h": im.height,
        "titulo": r.get("title"), "autor": autor, "licencia": lic, "url_licencia": r.get("license_url"),
        "fuente": fuente, "url_origen": r.get("foreign_landing_url"), "openverse_id": a.id,
        # texto corto que se ve sobre la imagen en el video
        "credito": f"{autor} · {lic}" if r.get("creator") else lic,
    }
    guardar_catalogo(cat)
    print(f"✓ {destino.relative_to(RAIZ)} ({im.width}×{im.height}) · {lic} · {autor}\n  Úsala como 'img:{a.nombre}'")


# ───────────────────────── sonidos (efectos de apoyo) ─────────────────────────
# Openverse también indexa audio (Freesound, Jamendo, Wikimedia Commons). Solo CC0, dominio público y CC BY.
# Se recortan a pocos segundos, se pasan a mono y se normaliza el volumen (los efectos nunca deben tapar la voz).
OPENVERSE_AUDIO = "https://api.openverse.org/v1/audio/"
CARPETA_SFX = VIDEO / "public" / "medios" / "sonidos"


def cmd_buscar_sonido(a):
    params = {"q": a.consulta, "license": LICENCIAS_IMG, "page_size": a.n, "page": a.pagina, "mature": "false"}
    if a.max:
        params["length"] = "short"
    res = get_json(OPENVERSE_AUDIO, params=params)
    print(f"{res.get('result_count', 0)} resultados (página {a.pagina})\n")
    for r in res.get("results", []):
        lic = f"{NOMBRE_LIC.get(r['license'], r['license'])} {r.get('license_version') or ''}".strip()
        dur = (r.get("duration") or 0) / 1000
        print(f"{r['id']}  {dur:5.1f} s  {lic:13} {r.get('source')}  «{(r.get('title') or '')[:60]}» · {(r.get('creator') or '?')[:30]}")
    print("\nDescarga con: python scripts/medios.py sonido <id> <nombre-corto> [--desde S] [--dur S]  → úsalo como 'sfx:<nombre-corto>'")


def cmd_sonido(a):
    import subprocess, tempfile
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", a.nombre):
        sys.exit("El nombre debe ir en minúsculas, sin tildes, con guiones (p. ej. pop-suave).")
    r = get_json(f"{OPENVERSE_AUDIO}{a.id}/")
    if r.get("license") not in LICENCIAS_IMG.split(","):
        sys.exit(f"Licencia {r.get('license')} no permitida (solo CC0, dominio público y CC BY).")
    datos = requests.get(r["url"], headers=H, timeout=120)
    datos.raise_for_status()
    CARPETA_SFX.mkdir(parents=True, exist_ok=True)
    destino = CARPETA_SFX / f"{a.nombre}.mp3"
    with tempfile.TemporaryDirectory() as td:
        ori = Path(td) / ("original." + (r.get("filetype") or "bin"))
        ori.write_bytes(datos.content)
        filtro = f"atrim=start={a.desde}:duration={a.dur},afade=t=out:st={max(a.dur - 0.15, 0)}:d=0.15,loudnorm=I=-20:TP=-3:LRA=7"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(ori), "-af", filtro, "-ac", "1", "-ar", "44100", "-b:a", "128k", str(destino)],
                       check=True)
    lic = f"{NOMBRE_LIC.get(r['license'], r['license'])} {r.get('license_version') or ''}".strip()
    cat = leer_catalogo()
    cat.setdefault("sonidos", {})[a.nombre] = {
        "archivo": f"medios/sonidos/{a.nombre}.mp3", "titulo": r.get("title"), "autor": r.get("creator") or "autor desconocido",
        "licencia": lic, "url_licencia": r.get("license_url"), "fuente": {"freesound": "Freesound", "wikimedia_audio": "Wikimedia Commons"}.get(
            r.get("source"), r.get("source")), "url_origen": r.get("foreign_landing_url"), "openverse_id": a.id}
    guardar_catalogo(cat)
    print(f"✓ {destino.relative_to(RAIZ)} · {lic} · {r.get('creator')}  → úsalo como 'sfx:{a.nombre}'")


# ───────────────────────── créditos ─────────────────────────

def archivos_episodio(canal, slug):
    base = VIDEO / "src" / canal
    return [f for f in base.rglob("*.ts") if f.stem == slug or f.stem.endswith(slug)] if base.exists() else []


def creditos(canal, slug):
    """Líneas de crédito de los medios que usa un episodio (las imágenes siempre; íconos solo si la licencia lo exige)."""
    cat = leer_catalogo()
    refs = set()
    for f in archivos_episodio(canal, slug):
        refs |= refs_de(f.read_text(encoding="utf-8"))
    # Efectos automáticos del motor (video/src/comun/Efectos.tsx → AUTO): suenan sin citarse en el código del episodio.
    auto = VIDEO / "src" / "comun" / "Efectos.tsx"
    if refs and auto.exists():
        refs |= {f"sfx:{n}" for n in re.findall(r"^\s*\w+: '([a-z0-9-]+)',$", auto.read_text(encoding="utf-8"), re.M)}
    lineas, cols = [], set()
    for r in sorted(refs):
        if r.startswith("img:") and r[4:] in cat["imagenes"]:
            i = cat["imagenes"][r[4:]]
            lineas.append(f"«{i['titulo']}» de {i['autor']}, {i['licencia']}"
                          + (f" ({i['url_licencia']})" if i.get("url_licencia") else "") + f", vía {i['fuente']}: {i['url_origen']}")
        elif r.startswith("sfx:") and r[4:] in cat.get("sonidos", {}):
            s = cat["sonidos"][r[4:]]
            lineas.append(f"Sonido «{s['titulo']}» de {s['autor']}, {s['licencia']}"
                          + (f" ({s['url_licencia']})" if s.get("url_licencia") else "") + f", vía {s['fuente']}: {s['url_origen']}")
        elif r in cat["iconos"]:
            cols.add(r.split(":")[0])
    for p in sorted(cols):
        c = cat["colecciones"].get(p, {})
        if c.get("licencia") in CON_CREDITO:
            lineas.append(f"Íconos «{c['nombre']}» de {c['autor']}, {c['licencia'].replace('-', ' ')} ({c.get('url_licencia')})")
    return lineas, sorted(refs)


def cmd_creditos(a):
    lineas, refs = creditos(a.canal, a.slug)
    ep = RAIZ / "canales" / a.canal / "episodios" / a.slug
    if not ep.exists():
        sys.exit(f"No existe {ep}")
    cat = leer_catalogo()
    faltan = [r for r in refs if (r.startswith("img:") and r[4:] not in cat["imagenes"]) or (not r.startswith("img:") and r not in cat["iconos"]
                                                                                       and r.split(":")[0] in cat["colecciones"])]
    (ep / "creditos_medios.json").write_text(json.dumps({"medios": refs, "lineas": lineas}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"✓ {len(refs)} medios · {len(lineas)} créditos → {(ep / 'creditos_medios.json').relative_to(RAIZ)}")
    for l in lineas:
        print("  ·", l)
    for f in faltan:
        print("  ✗ falta en el catálogo:", f)


def cmd_lista(a):
    cat = leer_catalogo()
    print(f"Íconos ({len(cat['iconos'])}):")
    for k in cat["iconos"]:
        print("  ", k)
    print(f"Imágenes ({len(cat['imagenes'])}):")
    for k, v in cat["imagenes"].items():
        print(f"   img:{k:28} {v['w']}×{v['h']} · {v['licencia']} · {v['autor'][:40]}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    p = sp.add_parser("buscar-icono"); p.add_argument("consulta"); p.add_argument("--estilo", choices=list(ESTILOS)); p.add_argument("--n", type=int, default=30)
    p.set_defaults(f=cmd_buscar_icono)
    p = sp.add_parser("buscar-imagen"); p.add_argument("consulta"); p.add_argument("--n", type=int, default=12); p.add_argument("--pagina", type=int, default=1)
    p.add_argument("--fuente", help="p. ej. wikimedia, flickr, nasa"); p.set_defaults(f=cmd_buscar_imagen)
    p = sp.add_parser("imagen"); p.add_argument("id"); p.add_argument("nombre"); p.set_defaults(f=cmd_imagen)
    p = sp.add_parser("buscar-sonido"); p.add_argument("consulta"); p.add_argument("--n", type=int, default=15); p.add_argument("--pagina", type=int, default=1)
    p.add_argument("--max", action="store_true", help="solo sonidos cortos"); p.set_defaults(f=cmd_buscar_sonido)
    p = sp.add_parser("sonido"); p.add_argument("id"); p.add_argument("nombre"); p.add_argument("--desde", type=float, default=0.0)
    p.add_argument("--dur", type=float, default=1.5); p.set_defaults(f=cmd_sonido)
    p = sp.add_parser("sincronizar"); p.set_defaults(f=cmd_sincronizar)
    p = sp.add_parser("creditos"); p.add_argument("canal"); p.add_argument("slug"); p.set_defaults(f=cmd_creditos)
    p = sp.add_parser("lista"); p.set_defaults(f=cmd_lista)
    a = ap.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
