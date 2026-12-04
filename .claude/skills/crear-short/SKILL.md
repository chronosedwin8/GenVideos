---
name: crear-short
description: Crea Shorts verticales 9:16 (20–60 s), NATIVOS: con guion, voz y escenas propias pensadas para el formato vertical. Usar cuando el usuario pida "saca shorts", "haz un short de…" o "/crear-short".
---

# Crear Shorts (verticales nativos)

Los Shorts suelen atraer más público nuevo que los videos largos. Cada video largo sale con 1 a 3 Shorts.

**Regla del 28 nov 2026:** aplica a todos los canales y proyectos. Un Short **nunca** es la escena 16:9 encogida dentro del marco vertical. Cada Short tiene:
- su propio guion;
- su propia voz;
- escenas diseñadas para 1080×1920.

El viejo `ShortEscena` (Short.tsx) solo queda para episodios antiguos.

## 1. Guion
- Va en `canales/<canal>/episodios/<slug>/short-N/guion.md`, con el mismo formato de escenas que el guion del video largo (`## ESCENA 01 · …` + `[VOZ]`).
- Suele llevar 3 escenas, de 35 a 55 s en total (unas 80 a 120 palabras):
  1. **Gancho**: una sola frase que se entienda sin contexto.
  2. **El truco o la idea**: un solo concepto, con un ejemplo concreto.
  3. **Cierre**: «Video completo en el canal · sígueme».
- Aplica las mismas reglas que al guion largo:
  - lenguaje neutro;
  - nombres de funciones escritos como se pronuncian, en minúsculas (ver la memoria de pronunciación);
  - ningún dato inventado.

## 2. Voz
Genérala con `python scripts/tts_elevenlabs.py <canal> <slug>/short-N`. El audio queda en `short-N/audio/`.

## 3. Escenas (Edwin O: motor vertical)
- Se declaran en `verticales: [...]` dentro del `EspecEpisodio`. Los tipos `EspecVertical` y `BloqueV` están en `video/src/comun/motor-tipos.ts`.
- El manifest se importa desde `video/public/<canal>/<slug>/short-N/manifest.json`. `render_episodio.py` lo copia allí.
- Bloques verticales disponibles:

  | Bloque | Qué muestra |
  |---|---|
  | `gancho` | Título gigante, con ícono opcional |
  | `hoja` | Excel compacto con letra grande. Acepta `anchos`, `primeraCol`, `escritura`, `resaltes` y `notas` |
  | `formula` | Fórmula partida en renglones, con una nota de color por cada parte |
  | `cifra` | Una cifra grande |
  | `lista` | Una lista de elementos |
  | `comparar` | Dos tarjetas, una arriba y otra abajo |
  | `teclas` | Un atajo de teclado |
  | `icono` | Un ícono grande |
  | `foto` | Una foto real de la biblioteca |
  | `cta` | Cierre con logo, «video completo», tienda y «sígueme» |
  | `pildora` | Una píldora con texto corto |

- El motor está en `video/src/comun/vertical/MotorVertical.tsx`. La cabecera fija (logo + «EXCEL · FUNCIÓN»), la barra de progreso y los subtítulos grandes los pone él.
- Zonas seguras de YouTube Shorts:
  - el contenido va entre y = 250 y 1480;
  - deja libres los 140 px de la derecha;
  - los subtítulos van sobre la franja inferior.
- Valida con `npm run validar`. También revisa las marcas de tiempo de los verticales.
- Saca fotogramas de revisión antes de renderizar. Revísalos **a tamaño completo**, no solo en mosaico.
  1. Desde `video/`, saca los momentos:
     `npx esbuild scripts/momentos_v.ts --bundle --platform=node --outfile=out/momentos_v.cjs && node out/momentos_v.cjs [slug] > momentos.tsv`.
     Esto lista el frame de cada hoja y fórmula.
  2. Renderiza esos frames con un solo bundle: `node scripts/fotogramas.mjs momentos.tsv <carpeta> 0.5`.
  3. Comprueba:
     - la hoja ocupa todo el ancho seguro y se ven la última columna y su borde;
     - los números no quedan pegados al borde;
     - las fórmulas se cortan en `;`, `/` o `&`, nunca a mitad de un nombre;
     - los subtítulos tienen espacio visible entre palabras.

## 4. Render
Con `render_episodio.py ... --solo shorts` se renderizan las composiciones `<Id>-short-N` en `episodios/<slug>/render/short-N.mp4`.

## Publicación
- El título lleva como máximo 60 caracteres, con la búsqueda real + #shorts.
- Agrégalo a `shorts` en `datos_publicacion.json` / `publicacion.json`.
