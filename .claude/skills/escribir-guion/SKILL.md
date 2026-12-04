---
name: escribir-guion
description: Escribe el guion de un video del canal a partir de su ficha, en el formato de escenas que lee el script de ElevenLabs. Usar cuando el usuario pida un guion o "/escribir-guion".
---

# Escribir el guion

Entrada: `canales/<canal>/episodios/<slug>/ficha.md` (si no existe, usa primero investigar-termino).
Lee `canales/<canal>/canal.md` (tono, trato, variante, extensión por tipo) y `estructura-<tipo>.md`.
Plantilla: `plantillas/guion.md` (concepto y similares) o `plantillas/guion-tutorial.md` (tutorial).

## Aporte del creador (obligatorio)
Antes de escribir, pide al usuario un aporte propio: anécdota, error que ve a menudo, su opinión o un ejemplo suyo
(una frase basta). Intégralo con su voz. Si no responde, deja `[APORTE DEL CREADOR: …]` marcado y avísale:
el guion no se aprueba sin él. Varía ganchos y visuales entre episodios (ver `docs/monetizacion.md`).

## Reglas de voz (ElevenLabs)
- Extensión de [VOZ] según la tabla de formatos de `canal.md`. Reporta el conteo de palabras al final.
- Frases cortas (máx. ~20 palabras; ~12 si el público es infantil). Una idea por frase.
- Escribe como se pronuncia: números en letras cuando suenen raros, siglas como se leen. Prueba con `--simular`.
- Atajos de Excel: los de Excel en español no son los de inglés (Ctrl+Shift+E = relleno rápido; Ctrl+E selecciona todo; Alt+, = solo visibles; Ctrl+, = fecha; Ctrl+J = rellenar abajo). Usa solo atajos probados (`canales/edwin-o/episodios/olvidate-del-mouse/codigo/atajos_com.txt`) o pruébalos antes; si cambian con el idioma, menciona las dos versiones.
- Puntuación = respiración. Sin paréntesis ni guiones largos en [VOZ].
- Trato y variante de español definidos en `canal.md`. La escena 01 nunca empieza con "hola a todos".
- Si el canal usa `eleven_v3` o `eleven_v4`, se pueden poner etiquetas de emoción en minúscula dentro de [VOZ]: `[excited]`, `[curious]`,
  `[surprised]`, `[laughs]`, `[cheerfully]`, `[whispers]`. Máximo 1–2 por escena; el script las quita de subtítulos y tiempos.
- Etiquetas no narradas extra: `[HOJA]` (datos de la hoja), `[FORMULA]` (fórmula exacta), `[CODIGO]` (código exacto).
- **Voces de personajes** (todos los canales, desde el 28 nov 2026): dentro de [VOZ], `{ia}texto{/ia}` (o `{jefe}`, `{noticiero}`, …) lo
  dice otra voz. La voz sale de `ELEVENLABS_VOICE_ID_<CANAL>_<PERSONAJE>` en `.env` (edwin-o: ia = Luisa, jefe = Jaider, noticiero = JC).
  Úsalas para respuestas reales de una IA, un cliente, un jefe o un titular. Elige la voz que mejor encaje y anótala en el frontmatter (`voces:`).
  Nunca uses una voz clonada de otra persona real.
  Todo cálculo que aparezca en pantalla se verifica (Python o documentación oficial) y se anota en `ficha.md`.

## Visual
- Cada escena con al menos un [VISUAL]: diagramas, comparaciones, líneas de tiempo, íconos. [PANTALLA] máx. 12 palabras.
- Planea **al menos 3 fotos reales** por video (objetos, lugares, personajes históricos, experimentos) y escribe en el [VISUAL]
  `FOTO: <qué debe verse>`; los íconos se toman de bibliotecas abiertas (ver `docs/medios.md`).
- Tutoriales: una escena por paso con `[GRABACION]` exacto y `[ZOOM]`, y una **lista de grabación** al final.

## Al terminar
`python scripts/tts_elevenlabs.py <canal> <slug> --simular` para validar formato y duración.
Marca `guion` en el backlog. Queda `estado: borrador` hasta que el usuario lo apruebe (entonces `aprobado`).
