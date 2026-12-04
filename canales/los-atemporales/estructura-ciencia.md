# Los Atemporales · Estructura de un video `ciencia` (temporada 9 · Ciencia curiosa)

Estructura editorial pedida por Edwin (30 nov 2026), con el mismo esquema para todos los videos de la temporada: física, matemáticas,
ciencias de la vida, electrónica, geometría y trigonometría. Dura de 8 a 10 min (1.250–1.400 palabras de [VOZ] a 140 ppm).
Cada video se escribe para un solo público:
- **primaria**: 4.º a 6.º, `creado_para_ninos: true`, sale los sábados;
- **bachillerato**: 8.º a 11.º, `creado_para_ninos: false`, sale los miércoles.

| # | Bloque | Tiempo | Escenas | Qué pasa |
|---|--------|--------|---------|----------|
| 1 | **Gancho** | 0:00–0:30 | 01 | Una pregunta sorprendente, una paradoja o una situación cotidiana con los personajes. Sin saludo. |
| 2 | **Presentación** | 0:30–1:00 | 02 | Saludo de marca, grado y problema planteado por los personajes. Promesa: «al final te dejo un reto». |
| 3 | **Explicación** | 1:00–5:00 | 03–06 | El concepto en 3 pasos animados. La escena 06 es **el error típico** (aporte de Edwin): Mateo en primaria y «lo que veo en mis estudiantes» en bachillerato. |
| 4 | **Experimento o aplicación** | 5:00–7:30 | 07–09 | Un experimento casero seguro o una aplicación con cuentas, que demuestra que el conocimiento funciona. La escena 09 es el **caso actual** con fuente (últimos 12–24 meses). |
| 5 | **Curiosidad histórica** | 7:30–8:30 | 10 | El portal del tiempo lleva a quien descubrió o desarrolló el concepto. Aparece un **invitado histórico** (personaje de época) y Tempo trae el dato. |
| 6 | **Reto final** | 8:30–9:30 | 11 | Una pregunta para participar, con cuenta regresiva de 5 s y la respuesta. En bachillerato se pide «cuéntame en los comentarios cómo lo resolviste». En primaria no se piden comentarios: «anótalo en tu libreta de descubrimientos». |
| — | Resumen y cierre | 9:30–9:50 | 12 | 3 ideas clave y la frase de marca. |

## Elenco por público
- **Primaria:** Profe Edwin, Tempo (con voz), Sofi y Mateo (con globos).
- **Bachillerato:** Profe Edwin, Tempo (con voz) y el invitado histórico del bloque 5. Sofi y Mateo no salen porque son niños de 9 y 10 años.
- **Invitado histórico** (personaje nuevo por video, sin voz): habla con globos. Es una caricatura respetuosa con ropa de su época
  y se dibuja con el mismo estilo del elenco. Si no hay retrato confiable de la persona, se dibuja de espaldas o en silueta.

## Estilo visual
- `estilo: normal`: fondos del canal (aula, pizarra, noche, pasado).
- `estilo: blueprint`: plano técnico azul (ver `marca.md` → Estilo blueprint). Se usa en electrónica, geometría, trigonometría
  e ingeniería (montaña rusa). Las escenas 01, 02 y 10 pueden usar el fondo normal para dar contraste.

## Producción
- Una pregunta al público cada ~90 s («¿Tú qué crees? Piénsalo antes de que Tempo responda…»).
- Tempo habla con `{tempo}…{/tempo}` dentro de [VOZ], en frases cortas, unas 3 o 4 veces por video.
- Cada término nuevo va en negrita en pantalla y lleva una analogía cotidiana.
- Al menos 3 líneas `FOTO:` por video.
- Todas las cuentas que salen en pantalla se comprueban con Python y quedan anotadas en `ficha.md`.
