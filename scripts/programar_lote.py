"""Programa un lote de borradores ya subidos en YouTube Studio (cualquier canal), gastando la menor cuota posible.

Uso:
  python scripts/programar_lote.py <canal> <mapa.json>                  # metadatos + estado + miniatura + playlist
  python scripts/programar_lote.py <canal> <mapa.json> --subtitulos     # subtítulos de los videos principales (400 c/u)
  python scripts/programar_lote.py <canal> <mapa.json> --estimar        # solo calcula la cuota que haría falta (≈1 unidad)
  opciones: --shorts-en-playlist (por defecto los Shorts NO se agregan a la playlist: ahorra 50 por Short)

mapa.json = {"<slug>": ["<id video>", "<id short-1>", "<id short-2>"], ...}

La cuota (10 000 unidades/día) es POR PROYECTO de Google Cloud: los dos canales la comparten.
Se reinicia a la medianoche del Pacífico (3 a. m. en Colombia). Costos: lecturas 1 (hasta 50 videos por lectura),
videos.update 50, thumbnails.set 50, playlistItems.insert 50, captions.insert 400; un error también cuesta.

Ahorros que aplica:
  1. Una sola lectura de los 30 videos (1 unidad) para saltar lo que ya está bien (título, fecha, audiencia).
  2. Una lectura de la playlist (1 unidad) para no insertar duplicados.
  3. La audiencia (madeForKids) se verifica al final en lote (1 unidad) y solo se reenvía donde YouTube la ignoró.
  4. Shorts fuera de la playlist (salvo --shorts-en-playlist).
  5. Presupuesto: lleva un registro local (registros/cuota-youtube.json) y se detiene ANTES de agotar la cuota,
     dejando todo reanudable (episodios/<slug>/publicado.json).
"""
import datetime as dt
import json
import sys
import time
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).parent))
sys.stdout.reconfigure(encoding="utf-8")
import youtube_publicar as yp  # noqa: E402
from googleapiclient.errors import HttpError  # noqa: E402
from googleapiclient.http import MediaFileUpload  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
LIBRO = RAIZ / "registros" / "cuota-youtube.json"
LIMITE = 10_000
RESERVA = 300  # margen para lecturas sueltas y otros usos del proyecto
COSTO = {"leer": 1, "update": 50, "mini": 50, "playlist": 50, "subtitulo": 400}


# ---------- registro local de cuota ----------
def hoy_pacifico():
    return dt.datetime.now(ZoneInfo("America/Los_Angeles")).strftime("%Y-%m-%d")


def libro():
    try:
        return json.loads(LIBRO.read_text(encoding="utf-8"))
    except Exception:
        return {}


def gastado():
    return libro().get(hoy_pacifico(), 0)


def gastar(n, que=""):
    d = libro()
    k = hoy_pacifico()
    d[k] = d.get(k, 0) + n
    d = {f: v for f, v in d.items() if f >= (dt.date.fromisoformat(k) - dt.timedelta(days=14)).isoformat()}
    LIBRO.parent.mkdir(exist_ok=True)
    LIBRO.write_text(json.dumps(d, indent=1), encoding="utf-8")


def alcanza(n):
    return gastado() + n <= LIMITE - RESERVA


class SinCuota(Exception):
    pass


def llamar(f, costo, intentos=4):
    if not alcanza(costo):
        raise SinCuota()
    for i in range(intentos):
        try:
            r = f()
            gastar(costo)
            return r
        except HttpError as e:
            gastar(1)
            txt = str(e)
            if "quotaExceeded" in txt or "dailyLimitExceeded" in txt:
                raise SinCuota()
            if i == intentos - 1 or e.resp.status not in (409, 500, 503):
                raise
            time.sleep(5 * (i + 1))


# ---------- utilidades ----------
class A:
    privado = False
    programar = None


def registro(ep):
    p = ep / "publicado.json"
    return p, (json.loads(p.read_text(encoding="utf-8")) if p.exists() else {})


def leer_videos(yt, ids):
    out = {}
    for k in range(0, len(ids), 50):
        r = llamar(lambda: yt.videos().list(part="snippet,status", id=",".join(ids[k:k + 50])).execute(), 1)
        out.update({v["id"]: v for v in r.get("items", [])})
    return out


def ya_esta(v, cuerpo):
    """¿El video ya tiene en YouTube lo que queremos? (evita gastar 50 unidades en reenviarlo)."""
    if not v:
        return False
    s, st = v["snippet"], v["status"]
    q, qs = cuerpo["snippet"], cuerpo["status"]
    return (s.get("title") == q["title"] and s.get("description", "").strip() == q["description"].strip()
            and st.get("publishAt") == qs.get("publishAt")
            and st.get("privacyStatus") == qs.get("privacyStatus")
            and bool(st.get("selfDeclaredMadeForKids")) == qs["selfDeclaredMadeForKids"])


def items_playlist(yt, pl):
    ids, tok = set(), None
    while True:
        try:
            r = llamar(lambda: yt.playlistItems().list(part="contentDetails", playlistId=pl, maxResults=50,
                                                       pageToken=tok).execute(), 1)
        except Exception as e:
            # Las playlists nuevas (id de 13 caracteres) responden 404 «playlistNotFound» mientras están vacías.
            if "playlistNotFound" in str(e) and tok is None:
                return ids
            raise
        ids |= {i["contentDetails"]["videoId"] for i in r.get("items", [])}
        tok = r.get("nextPageToken")
        if not tok:
            return ids


def main():
    canal = sys.argv[1]
    M = json.load(open(sys.argv[2], encoding="utf-8"))
    flags = set(sys.argv[3:])
    yt = yp.servicio(canal)

    # Plan: qué hay que mandar a cada video.
    trabajo = []  # (slug, item, vid, ep, d, estado, cuerpo)
    for slug, (principal, s1, s2) in M.items():
        for item, vid in ((None, principal), ("short-1", s1), ("short-2", s2)):
            ep, d = yp.leer_publicacion(canal, slug, item)
            estado = yp.estado_publicacion(A, d)
            trabajo.append((slug, item, vid, ep, d, estado, yp.cuerpo_video(vid, d, estado)))
    todos = [t[2] for t in trabajo]
    print(f"Cuota gastada hoy (registro local, día del Pacífico {hoy_pacifico()}): {gastado()}")

    try:
        if "--subtitulos" in flags:
            if "--estimar" in flags:
                pend = [t[0] for t in trabajo if t[1] is None and not registro(t[3])[1].get("principal", {}).get("subtitulos")]
                print(f"Plan: {len(pend)} subtítulos × {COSTO['subtitulo']} ≈ {len(pend) * COSTO['subtitulo']} unidades "
                      f"(quedan ≈ {LIMITE - gastado()} según el registro)")
                return
            for slug, item, vid, ep, d, estado, _ in trabajo:
                if item is not None:
                    continue
                p, reg = registro(ep)
                if reg.get("principal", {}).get("subtitulos"):
                    print(f"= subtítulos ya puestos {slug}")
                    continue
                llamar(lambda: yt.captions().insert(part="snippet", body={"snippet": {
                    "videoId": vid, "language": "es", "name": "Español", "isDraft": False}},
                    media_body=MediaFileUpload(str(ep / d["subtitulos"]), mimetype="application/octet-stream")).execute(),
                    COSTO["subtitulo"])
                p, reg = registro(ep)
                reg.setdefault("principal", {})["subtitulos"] = True
                p.write_text(json.dumps(reg, ensure_ascii=False, indent=2), encoding="utf-8")
                print(f"✓ subtítulos {slug}")
            return

        actual = leer_videos(yt, todos)
        faltan = [t for t in trabajo if t[2] in actual]
        for t in trabajo:
            if t[2] not in actual:
                print(f"! {t[0]} {t[1] or 'principal'} {t[2]} no existe o no es de este canal: se omite")

        pls = {t[4]["playlist"] for t in faltan if t[4].get("playlist")}
        # Con --estimar no se crea nada: una playlist que aún no existe cuenta como vacía.
        pl_id = {n: yp.buscar_o_crear_playlist(yt, n, crear="--estimar" not in flags) for n in pls}
        gastar(len(pls))
        en_pl = {n: (items_playlist(yt, i) if i else set()) for n, i in pl_id.items()}

        est = {"update": 0, "mini": 0, "playlist": 0}
        plan = []
        for t in faltan:
            slug, item, vid, ep, d, estado, cuerpo = t
            p, reg = registro(ep)
            hecho = reg.get(item or "principal", {})
            acc = []
            if not ya_esta(actual[vid], cuerpo):
                acc.append("update")
            if item is None and d.get("miniatura") and not (hecho.get("video_id") == vid and hecho.get("miniatura")):
                acc.append("mini")
            pl = d.get("playlist")
            if pl and (item is None or "--shorts-en-playlist" in flags) and vid not in en_pl[pl]:
                acc.append("playlist")
            for a in acc:
                est[a] += 1
            plan.append((t, acc))
        total = sum(COSTO[k] * n for k, n in est.items()) + 1
        print(f"Plan: {est['update']} actualizaciones, {est['mini']} miniaturas, {est['playlist']} a playlist "
              f"≈ {total} unidades (quedan ≈ {LIMITE - gastado()} según el registro)")
        if "--estimar" in flags:
            return

        for (slug, item, vid, ep, d, estado, cuerpo), acc in plan:
            if not acc:
                print(f"= ya está {slug} {item or 'principal'}")
                continue
            if not alcanza(sum(COSTO[a] for a in acc)):
                raise SinCuota()
            if "update" in acc:
                llamar(lambda: yt.videos().update(part="snippet,status", body=cuerpo).execute(), COSTO["update"])
            if "mini" in acc:
                llamar(lambda: yt.thumbnails().set(videoId=vid, media_body=MediaFileUpload(str(ep / d["miniatura"]))).execute(),
                       COSTO["mini"])
            if "playlist" in acc:
                llamar(lambda: yt.playlistItems().insert(part="snippet", body={"snippet": {
                    "playlistId": pl_id[d["playlist"]], "resourceId": {"kind": "youtube#video", "videoId": vid}}}).execute(),
                    COSTO["playlist"])

            class R:
                pass
            R.item = item
            yp.guardar_registro(ep, R, vid, estado)
            p, reg = registro(ep)
            if "mini" in acc:
                reg[item or "principal"]["miniatura"] = True
                p.write_text(json.dumps(reg, ensure_ascii=False, indent=2), encoding="utf-8")
            print("✓", f"{slug:24} {item or 'principal':9} {vid} {estado.get('publishAt')}", "·", " · ".join(acc))

        # Verificación final en lote de audiencia y fecha (1 unidad por cada 50 videos).
        ahora = leer_videos(yt, [t[2] for t in faltan])
        malos = [t for t in faltan if bool(ahora[t[2]]["status"].get("selfDeclaredMadeForKids"))
                 != bool(t[4].get("creado_para_ninos", False))]
        for slug, item, vid, ep, d, estado, cuerpo in malos:
            llamar(lambda: yt.videos().update(part="status", body={"id": vid, "status": cuerpo["status"]}).execute(),
                   COSTO["update"])
        if malos:
            ahora = leer_videos(yt, [t[2] for t in malos])
        sin_fecha = [t for t in faltan if t[5].get("publishAt") and ahora.get(t[2], {}).get("status", {}).get("publishAt")
                     != t[5]["publishAt"]] if not malos else []
        print(f"Verificación: audiencia reenviada en {len(malos)} · "
              f"{'todo con su fecha programada' if not sin_fecha else f'{len(sin_fecha)} sin fecha'} · "
              f"gastado hoy ≈ {gastado()}")
    except SinCuota:
        print(f"■ Se detuvo para no agotar la cuota (gastado hoy ≈ {gastado()}). Lo hecho quedó guardado: vuelve a "
              "ejecutar el mismo comando después de las 3 a. m. (hora de Colombia) y seguirá donde quedó.")
        sys.exit(2)


if __name__ == "__main__":
    main()
