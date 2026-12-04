---
name: construir-escenas
description: Construye el video en Remotion sincronizado con el manifest de audio de ElevenLabs y con la marca del canal; incluye montaje de grabaciones de pantalla para tutoriales. Usar cuando el usuario diga "arma el video", "construye las escenas" o "/construir-escenas".
---

# Construir las escenas en Remotion

Entrada: `canales/<canal>/episodios/<slug>/guion.md` + `audio/manifest.json` (+ `grabaciones/paso-NN.mp4` en tutoriales).

## Forma recomendada: el motor declarativo (desde dic 2026)
Cada episodio es **un archivo de datos**, `video/src/<canal>/episodios/<slug>.ts`, que exporta `episodio: EspecEpisodio`
(tipos en `video/src/comun/motor-tipos.ts`). No se escriben componentes a mano: cada escena es una lista de **bloques**
que aparecen en la palabra exacta en que la voz la dice.

```ts
'07': {
  paso: {n: 1, texto: 'La fórmula básica'},          // etiqueta "PASO 1" arriba a la izquierda (opcional)
  fondo: 'naranja',                                  // naranja | azul | claro | oscuro
  bloques: [
    {en: 0, tipo: 'titulo', lineas: [{texto: 'AGRUPARPOR', color: 'amarillo', tamano: 220}]},
    {en: 'escribe', tipo: 'hoja', hoja: {...}},      // aparece cuando la voz dice "escribe"
    {en: 'listo', capa: true, tipo: 'pildora', texto: '✓ Listo'},  // capa: se superpone sin cortar el bloque anterior
  ],
},
```

**Cues (momentos):** `'palabra'` (primera vez que la dice) · `'palabra#2'` (segunda vez) · `'palabra+0.5'` / `'palabra#2-0.3'`
(desplazamiento en segundos) · `3.2` (segundo exacto). Sin tildes ni signos; coincide primero exacto y luego por prefijo.
Un bloque normal dura hasta que empieza el siguiente bloque normal; `hasta` lo corta antes; `capa: true` se superpone.
Todos los tiempos internos (`desde`, `hasta`, `enter`, `fondoDesde`…) aceptan cues.

**Tipos de bloque** (`Motor.tsx` + `Bloques.tsx`): `titulo` · `tarjeta` · `tarjetas` (2–3) · `lista` · `cuadricula` (hasta 12)
· `numero` (n/total, para listas) · `cifra` (dato grande con conteo y fuente) · `hoja` (HojaExcel completa) · `codigo`
(con `previo` = código ya escrito, `resaltar` líneas y `salida` = terminal al lado) · `terminal` · `chat` (asistente de IA
genérico; `panel: true` = panel lateral tipo Copilot) · `comparar` (A vs B) · `formula` (fórmula grande con partes
explicadas) · `cronologia` · `teclas` · `barras` (gráfico estilo matplotlib) · `cortinilla` · `cierre` · `resumen` ·
`errores` (✗/✓) · `logo` · `pildora`. Texto entre `comillas invertidas` se muestra como código.
Desde ene 2027 (`Bloques2.tsx`): `imagenes` (PNG reales de `public/`, p. ej. QR) · `etiquetas` (hoja de etiquetas con QR y código de
barras) · `movil` (celular con la app: `items` = lista de sesiones, `mensajes` = chat, `notas` a la derecha, `qr` a la izquierda) ·
`editorpq` (Editor de Power Query: `estados` de la tabla en el tiempo, `pasos` aplicados, `botones` = comando pulsado) · `tienda`
(tarjeta con QR real a edwinortiz.net/tienda). `cierre` acepta `web: 'cue'` para la píldora "edwinortiz.net/tienda".
Celdas de `HojaExcel`: `imagen` (resultado de `=IMAGEN()`), `fuente` (p. ej. 'Libre Barcode 39') y `tamano`.
Un `chat` con `panel: true` y `capa: true` se superpone a la hoja (panel lateral tipo complemento: deja la hoja en las columnas A–E).
Con etiqueta `paso`, las píldoras de arriba bajan solas para no chocar con ella. **Toda escena final lleva `tienda` + `cierre` con `web`.**
Interfaces que no se ejecutaron (paneles de IA, Claude Code) llevan una píldora "Recreación" o el título "(recreación)".

**HojaExcel:** `celdas` (con `desde`/`hasta` para reemplazar valores), `escritura` (fórmula que se escribe sola; `enter` =
cuándo aparece el resultado), `resaltes`, `seleccion`, `zoom`, `cursor` ('C5', 'tab:Fórmulas', 'btn:Insertar Python'),
`menu`, `globos` (lado derecha/abajo/izquierda), `botones` y `pestanaActiva` (**cinta**), `hojas` y `hojaActiva`
(**pestañas de hoja abajo**), `filas` (por defecto 14).

## Pasos por video
1. Voz lista (`/generar-voz`). Copia de `audio/` a `video/public/<canal>/<slug>/` (el script de render lo hace solo).
2. Crea `video/src/<canal>/episodios/<slug>.ts` siguiendo el `[VISUAL]` de cada escena; un cambio visual cada 4–8 s.
   Datos, fórmulas y salidas de código **verificados** (Python/pandas o ejecución real) antes de ponerlos en pantalla.
3. Agrégalo a `video/src/<canal>/episodios/index.ts`. Se registran solos en Remotion: `<Id>`, `<Id>-short-N` y `<Id>-Miniatura`.
4. `cd video && npm run validar` → avisa si una palabra clave no existe en el audio o si los bloques están desordenados.
5. Revisión visual: `python scripts/render_episodio.py <canal> <slug> <Id> --muestras 12.5 40 95` (PNG en `muestras/`).
   Revisa solapamientos (etiqueta de paso vs. píldoras, globos vecinos) y que el texto quepa.
6. Render final: `python scripts/render_episodio.py <canal> <slug> <Id>` → `render/<slug>.mp4`, `render/short-N.mp4`
   y `miniatura.png`. (`--solo video|shorts|miniatura` para rehacer una parte.)
7. Marca `video` en el backlog.

## Íconos e imágenes de bibliotecas abiertas (obligatorio desde el 27 nov 2026, todos los canales y proyectos)
Edwin pidió enriquecer **todos los videos nuevos** con imágenes e íconos de bibliotecas abiertas (los ya programados no se tocan).
Guía completa: `docs/medios.md`. En resumen:
- Íconos de Iconify: en cualquier campo `icono` (y `figura.icono`, `icono2`, `figura` de la miniatura, `Icono` de Fundales)
  pon una referencia `'prefijo:nombre'` en vez de un emoji. Color/3D para niños: `fluent-emoji:` (3D), `fluent-emoji-flat:`, `noto:`;
  línea (toman el color del tema): `lucide:`, `tabler:`, `ph:`, `material-symbols:`; marcas: `logos:`, `simple-icons:`.
  Buscar: `python scripts/medios.py buscar-icono "robot" [--estilo color|linea|marcas]` (en inglés).
- Fotos (Openverse: Wikimedia Commons, Flickr, museos, NASA; solo CC0, dominio público y CC BY):
  `python scripts/medios.py buscar-imagen "ENIAC" [--fuente wikimedia]` → `python scripts/medios.py imagen <id> eniac-1946`
  → úsala como `'img:eniac-1946'` en el bloque **`foto`** (`src`, `titulo`, `texto`/`pie`, `lado`, `ajuste`), en `imagenes`
  o como `figura`. La foto lleva el crédito encima y los créditos van solos a la descripción (`creditos_medios.json`).
- Meta por video de 8–10 min: **al menos 3 fotos reales** (historia, objetos, lugares, científicos) y **íconos de biblioteca**
  en todas las listas, tarjetas, piezas y cuadrículas; el emoji queda solo como respaldo. Mira cada foto antes de usarla
  (que muestre lo que dice la voz). Nada de fotos de niños identificables ni de logos como si fueran del canal.
- `render_episodio.py` descarga solo los íconos que falten (`medios.py sincronizar`), valida y escribe los créditos.
  `npm run validar` avisa de cualquier referencia que no esté en `video/src/comun/medios/catalogo.json`.
- Muestras de estilo en Studio: carpeta **Medios** (`Medios-EdwinO-Foto`, `Medios-Atemporales-Iconos`, …).

## Componentes base (`video/src/comun/`)
- `Episodio` + `duracionEpisodio(manifest)`; `Short.tsx` (`ShortEscena`: 9:16 a partir de una escena, con `recorte`).
- `Basicos.tsx`: `Fondo`, `TituloContorno`, `Pildora`, `EtiquetaPaso`, `Subtitulos`, `Tarjeta`, `ListaErrores`, `Resumen3`,
  `NumeroGigante`, `LogoEO`, `Cortinilla`, `CierreSiguiente`.
- `HojaExcel.tsx`, `Codigo.tsx` (`CodigoAnimado`, `Terminal`), `Bloques.tsx`, `Extras.tsx` (`Ventana`, `DialogoOffice`),
  `Miniatura.tsx` (`Miniatura`, `MiniHoja`) y `MiniCodigo` (en `Bloques.tsx`).
- La fuente de código no usa ligaduras: `>=` se ve como en Excel/Python, no como `≥`.
- Episodio hecho a mano (referencia antigua): `video/src/edwin-o/episodios/HorasExtraExcel.tsx`.

## Tutoriales con grabaciones (si el canal no es 100 % animado)
Clip `paso-NN.mp4` en la escena NN; si es más largo que la voz, `playbackRate` hasta 2× y recorta; si es más corto,
congela el último fotograma.

## Canal Los Atemporales: motor propio con elenco (desde dic 2026)
Los Atemporales no usa el motor común: tiene el suyo en `video/src/los-atemporales/` (`motor-tipos.ts`, `motor-plan.ts`,
`motor.tsx`, `bloques.tsx`, `dibujos.tsx`, `personajes.tsx`, `marca.tsx`). Cada video es `episodios/<slug>.ts` con `EpisodioA`
(registrado en `episodios/index.ts`; Root y `npm run validar` lo toman solos). Mismos cues que el motor común.
- Por escena: `fondo` (aula · noche · rojo · pizarra · cuarto · claro · pasado), `elenco` (profe/tempo/sofi/mateo en izq · izq2 ·
  der · der2 · centro, con `expresion`, `pose` y `cambios` en palabras exactas; el profe mueve la boca con la voz), `globos`
  (solo niños y Tempo; no se narran) y `etiqueta` (p. ej. «MISIÓN 1 · …»). Los bloques se acomodan solos en el espacio libre.
- Bloques: titulo · tarjeta · tarjetas · lista · piezas (figuras que se iluminan) · comparar · analogia (pieza = cosa conocida) ·
  cifra · barras (en % se escalan sobre 100) · chat (genérico, rótulo «Recreación») · scratch (pila con `nivel`, `c`, `sombrero`;
  `(valor)` = óvalo, `<condición>` = hexágono; `resaltar`, `notas`, `sello`) · quiz (cuenta y respuesta) · pizarra · resumen ·
  portal · figura (`dibujo` SVG, `icono` de biblioteca/emoji o foto `img:`) · **foto** (foto de biblioteca con crédito) ·
  cortinilla · cierre (`ninos` cambia el llamado a suscribirse) · pildora · sello.
- Dibujos SVG: torre, monitor, chip (`etiqueta` CPU/NPU), ram, ssd, disco, placa, fuente, gpu, ventilador, portatil, eniac,
  semaforo, pizarra, libreta, bombillo, metro-barra (metro de 1889), gran-k (kilogramo de 1889), balanza.
- Matemáticas (desde ene 2027, `fracciones.tsx`):
  - **`fracciones`**: barras, círculos o `rect` (modelo de área: `partes` columnas × `filas`, con `grupos` y `pintaFila`).
    Los `grupos` se colorean en la palabra exacta (`desde`), `figuras` dibuja varios enteros y `op` pone «+», «=» o «<» entre figuras.
  - **`operacion`**: cuentas paso a paso; «a/b» se apila y «1 1/2» sale como mixto.
- Atajos en `episodios/ayudas.ts`:
  - escenas y bloques: `presentacion`, `portal`, `quiz`, `resumen`, `cierre`, `preguntaTempo`;
  - elenco: `elencoMision`, `profe`;
  - fracción simple: `fr`.

  Cues que conviene recordar:
  - en el quiz, `final` es 'acertaste' («¿Cuántas acertaste?»);
  - en el resumen, la tercera idea es 'tres#2', porque el primer «tres» es «tres ideas»;
  - para el conteo regresivo del quiz usa `cuenta: 'segundos-0.5'`.
- Video infantil: `ninos: true` (sin pedir comentarios ni enlaces; el cierre dice «Pídele a un adulto…») y
  `"creado_para_ninos": true` en `datos_publicacion.json`.

## Efectos de sonido (desde el 28 nov 2026, todos los canales)
- Biblioteca: `python scripts/medios.py buscar-sonido "whoosh"` → `python scripts/medios.py sonido <id> <nombre> --dur 1`
  (Openverse/Freesound, solo CC0 · dominio público · CC BY; recorta, pasa a mono y normaliza). Quedan en `public/medios/sonidos/`.
- El motor (`comun/Efectos.tsx`) los toca solos en `cortinilla`, `titulo`, `gancho` (whoosh), `cifra` (ding), `pildora` (pop) y `tienda` (caja),
  con volumen bajo y sin amontonarse. Cualquier bloque acepta `sfx: 'sfx:exito'` (uno concreto) o `sfx: false`; una escena, `sonidos: false`.
- Disponibles: whoosh, pop, click, ding, error, caja, teclado, notificacion, redoble, exito. Los créditos van solos a la descripción.

## Serie «Excel sin filtros» (edwin-o, 2027)
- Ayudas en `video/src/edwin-o/episodios/sinfiltros/ayudas.ts`: `presentacion`, `chatReal` (chat con «respuesta real (recreada)»),
  `veredicto` (✓ sigue valiendo / ✗ deja de hacerlo así), `debate`, `aporte`, más las de la serie de funciones.
- En `comparar`, el lado izquierdo marca ✗ por defecto: para virtudes pon `icono: '✓'` en cada ítem.
- `HojaExcel` acepta `fx` (fórmula fija en la barra) junto con `seleccion`; para 25+ filas usa `altoFila: 18` y `zoom` sobre el total.
- En vertical, una `pildora` sola queda arriba y deja la pantalla vacía: usa `icono`, `gancho`, `lista` o `cifra`.

## Variedad visual y Shorts verticales (desde el 28 nov 2026)

### Fondos
- Además de naranja, azul, claro y oscuro, hay siete fondos nuevos: `verde`, `morado`, `turquesa`, `noche`, `coral`, `cuadricula` e `indigo`.
- Cada episodio define `fondoBase` (el fondo de las escenas que no definen el suyo) y alterna con un segundo color.
- No repitas la misma pareja de fondos en videos seguidos.

### Miniatura
- `EspecMiniatura` acepta estas opciones:
  - `fondo`;
  - `apoyoA: 'izq' | 'der'`;
  - `sticker`: texto corto, de 18 caracteres como máximo, para que no tape la píldora;
  - `marco`: color del borde grueso.
- Varía estas opciones entre videos para que cada miniatura impacte por sí sola.

### HojaExcel
- `primeraCol: 'J'` muestra las columnas desde J, para que coincidan con las referencias que dice la voz.
- `altoFila` permite listas largas.

### Shorts
- Van en `verticales: [...]` con su propio manifest. Ver la skill **crear-short**.
- El motor está en `video/src/comun/vertical/MotorVertical.tsx`.
- `npm run validar` también comprueba las marcas de tiempo de los verticales.
- Nunca uses `shorts: [{escena…}]` para episodios nuevos, porque ese formato encoge la escena 16:9.

### Ayudas de la serie de funciones
`video/src/edwin-o/episodios/funciones/ayudas.ts` reúne:
- `tabla` y `tablaV`;
- `presentacion`;
- `aporte`, `reto`, `resumen`;
- `canalYTienda` y `cierre`;
- `gancho`, `ctaV` y `escenaV`.

### Pronunciación
- Las marcas de tiempo usan las palabras tal como se dicen.
- Si la voz dice «buscar equis», la marca es `'equis'` o `'buscar'`, no `'buscarx'`.
