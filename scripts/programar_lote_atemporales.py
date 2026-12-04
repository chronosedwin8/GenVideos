"""Programa el lote de enero de Los Atemporales. Fase 1: metadatos+estado, miniatura, playlist (45 ítems).
Fase 2 (--subtitulos): subtítulos de los videos principales hasta agotar la cuota."""
import json, sys, time
sys.path.insert(0, r"c:\Users\eortiz\Desktop\GenVideos\scripts")
sys.stdout.reconfigure(encoding="utf-8")
import youtube_publicar as yp
from googleapiclient.http import MediaFileUpload
from googleapiclient.errors import HttpError

CANAL = "los-atemporales"
M = json.load(open(sys.argv[1], encoding="utf-8"))
fase2 = "--subtitulos" in sys.argv
yt = yp.servicio(CANAL)
PL = {}


class A:
    privado = False
    programar = None


def con_reintento(f, intentos=4):
    for i in range(intentos):
        try:
            return f()
        except HttpError as e:
            txt = str(e)
            if "quotaExceeded" in txt or "dailyLimitExceeded" in txt:
                raise
            if i == intentos - 1 or e.resp.status not in (409, 500, 503):
                raise
            time.sleep(5 * (i + 1))


def playlist(nombre):
    if nombre not in PL:
        PL[nombre] = yp.buscar_o_crear_playlist(yt, nombre)
        time.sleep(3)
    return PL[nombre]


def registro_sub(ep):
    p = ep / "publicado.json"
    return p, (json.loads(p.read_text(encoding="utf-8")) if p.exists() else {})


if not fase2:
    for slug, (principal, s1, s2) in M.items():
        for item, vid in ((None, principal), ("short-1", s1), ("short-2", s2)):
            ep, d = yp.leer_publicacion(CANAL, slug, item)
            p, reg = registro_sub(ep)
            if reg.get(item or "principal", {}).get("video_id") == vid:
                print(f"= ya hecho {slug} {item or 'principal'}"); continue
            estado = yp.estado_publicacion(A, d)
            con_reintento(lambda: yt.videos().update(part="snippet,status", body=yp.cuerpo_video(vid, d, estado)).execute())
            msg = [f"{slug:30} {item or 'principal':9} {vid} {estado.get('publishAt')}"]
            if item is None and d.get("miniatura"):
                con_reintento(lambda: yt.thumbnails().set(videoId=vid, media_body=MediaFileUpload(str(ep / d["miniatura"]))).execute())
                msg.append("mini")
            if d.get("playlist"):
                pl = playlist(d["playlist"])
                con_reintento(lambda: yt.playlistItems().insert(part="snippet", body={"snippet": {
                    "playlistId": pl, "resourceId": {"kind": "youtube#video", "videoId": vid}}}).execute())
                msg.append("playlist")

            class R:
                pass
            R.item = item
            yp.guardar_registro(ep, R, vid, estado)
            print("✓", " · ".join(msg))
else:
    for slug, (principal, _, _) in M.items():
        ep, d = yp.leer_publicacion(CANAL, slug, None)
        p, reg = registro_sub(ep)
        if reg.get("principal", {}).get("subtitulos"):
            print(f"= subtítulos ya puestos {slug}"); continue
        try:
            con_reintento(lambda: yt.captions().insert(part="snippet", body={"snippet": {
                "videoId": principal, "language": "es", "name": "Español", "isDraft": False}},
                media_body=MediaFileUpload(str(ep / d["subtitulos"]), mimetype="application/octet-stream")).execute())
        except HttpError as e:
            if "quota" in str(e).lower():
                print(f"■ cuota agotada antes de {slug}; seguir mañana con --subtitulos"); break
            raise
        reg["principal"]["subtitulos"] = True
        p.write_text(json.dumps(reg, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"✓ subtítulos {slug}")
