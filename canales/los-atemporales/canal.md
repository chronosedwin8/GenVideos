---
nombre: Los Atemporales
slug: los-atemporales
handle: "@losatemporales"
channel_id: UCMu3JTvkPnk3zBRJ6ZTg5tA
ritmo_ppm: 160            # Edwin_v2 (3 dic 2026): prueba de 2 escenas = 159 ppm (la v1 daba 122 en las mismas, antes se usaba 140); provisional, recalibrar con el 1.er video completo
trato: tú
variante: español neutro latinoamericano
zona_horaria_utc: -5
---

# Canal: Los Atemporales

**Lema:** «Lo que aprendes hoy no pasa de moda.» (va en el banner)
**Objetivo:** explicar conceptos técnicos y escolares de forma breve, clara y animada, para que quien vea el video
entienda la idea de verdad y pueda explicársela a otro. El público son niños de primaria, docentes y familias.
**Audiencia:** tres públicos, y cada video se escribe para uno solo:
1. **Niños de 8 a 12 años (hasta grado 6.º)**: ciencias naturales, matemáticas, partes del computador y programación por bloques.
   Llegan del buscador, del colegio o porque el docente les proyecta el video en clase.
2. **Docentes de primaria y bachillerato**: pedagogía, estrategias de aula, IA en el aula, objetos virtuales de aprendizaje (OVA)
   y ofimática para el trabajo docente.
3. **Público general principiante**: Windows, Linux, IA y nuevas tecnologías explicadas desde cero.
4. **Estudiantes de bachillerato (8.º a 11.º, 13 a 17 años)**: física, matemáticas, biología, electrónica, geometría y trigonometría
   con experimentos y aplicaciones (temporada 9 · Ciencia curiosa, decisión de Edwin del 30 nov 2026). Son videos con
   `creado_para_ninos: false` y, por lo tanto, admiten comentarios.
   Los temas de la misma temporada que son para primaria siguen siendo `true`.
Países: Latinoamérica, sobre todo Colombia y México. Confirmar con YouTube Studio (Analytics → Público).
**Voz:** `ELEVENLABS_VOICE_ID_LOS_ATEMPORALES` → **«Edwin_v2» (clon de la voz de Edwin, S3Y7QP9VYHGQnv4pBqq3; desde el 3 dic 2026, reemplaza a la v1 IFyYw2wOOJPqKpxnYQow)**, modelo `eleven_v4` desde el 4 dic 2026 (igual que en la web de ElevenLabs: estabilidad 0,5, similitud 0,75, idioma automático; antes `eleven_v3`),
`language_code: es`, con el mismo ajuste que edwin-o. Es la voz principal.
**Tempo tiene voz propia** desde la temporada 9 (decisión de Edwin, 30 nov 2026): en [VOZ] se escribe `{tempo}texto{/tempo}`.
La voz sale de `ELEVENLABS_VOICE_ID_LOS_ATEMPORALES_TEMPO`, una voz de la biblioteca de ElevenLabs con timbre de robot simpático
(nunca un clon de una persona real). Habla poco: el «¡Portal del tiempo, activado!» y el dato curioso, con frases de 6 a 20 palabras.
Sofi y Mateo siguen hablando con globos de texto, y el profe los lee o les responde (ver `marca.md` → Elenco).
En los videos para niños la voz es más pausada y cálida: se usan frases cortas y etiquetas de eleven_v3 como `[cálido]` o `[curioso]`
en las preguntas, sin exagerar.
**Lo que diferencia al canal:** Edwin Ortiz Herazo es licenciado en Matemáticas y Física (Universidad del Atlántico, 1997)
y magíster en Recursos Digitales Aplicados a la Educación (Universidad de Cartagena, 2026). Tiene más de 20 años de docencia
y desde 2009 es docente de Tecnología e Informática en el Colegio Alemán de Barranquilla. Es Microsoft Innovative Educator Expert
(2021–2026). Explica lo que enseña cada día en el aula, y sabe en qué se equivocan los niños y qué les funciona.
Fuente: https://www.edwinortiz.net/cv

## Formatos
| Tipo | Duración | Palabras de [VOZ] | Estructura | Para qué |
|------|----------|-------------------|------------|----------|
| concepto | **8–10 min** | 1.350–1.600 (Edwin_v2 ~160 ppm) | `estructura-concepto.md` | «¿Qué es…?» animado con el elenco: ciencias, mates, computador, IA, Windows/Linux |
| tutorial | **8–10 min** | 1.350–1.600 (Edwin_v2 ~160 ppm) | `estructura-tutorial.md` | paso a paso 100 % animado: ofimática, Scratch, Windows, Linux, crear un OVA con IA |
| lista | **8–10 min** | 1.350–1.600 (Edwin_v2 ~160 ppm) | `estructura-lista.md` | docentes: «7 estrategias…», «5 usos de la IA en el aula…» |
| ciencia | **8–10 min** | 1.350–1.600 (Edwin_v2 ~160 ppm) | `estructura-ciencia.md` | temporada 9: pregunta curiosa → explicación → experimento → historia → reto (primaria o bachillerato) |
| short | 20–60 s | 50–140 | ver skill crear-short | captar público nuevo; un dato curioso o un concepto en 40 s |

**Duración mínima: 8 minutos** (pedido de Edwin, 26 nov 2026). El conteo estimado de palabras debe dar ≥ 8,5 min, porque el audio real
sale un poco más corto. Para no aburrir a los niños, un video infantil de 8–10 min se arma con **3 o 4 «misiones» cortas**
de 2 a 3 min cada una. Cada misión tiene su pregunta, su experimento o reto y una mini-respuesta, y antes de cerrar hay un quiz.

**Producción 100 % animada** en Remotion, con el elenco fijo de personajes (`marca.md`). No se graba pantalla: Word, Excel,
PowerPoint, Windows, Linux (terminal) y Scratch se recrean animados. Todo lo que aparezca en pantalla (ruta de menú, comando
de Linux, bloque de Scratch o dato científico) se verifica antes de aprobar el guion: se ejecuta si se puede y si no se contrasta
con la documentación oficial.

## Lo que dicen los datos (YouTube Studio, 28 ago – 25 nov 2026, 90 días)
- 30.517 visualizaciones, 108.001 impresiones, CTR de 7,4 %, duración media de 1:46 y 701,5 h de visualización.
  El canal tiene 11,2 mil suscriptores y 187 videos.
- **Lo que más rinde son los conceptos animados «¿Qué es…?»:**
  - «¿Qué es Hardware? Definición animada» tuvo 4.439 vistas (14,6 % del total) y CTR de 10,7 %.
  - «Qué es software» tuvo 3.746 vistas.
  - «¿Qué es un sistema operativo?» tuvo 1.667.
  - «Qué es hardware (curso)» tuvo 1.090.
  - «Qué es Windows (animada)» tuvo 728.
  - «Qué son los AVA» tuvo 674, con CTR de 16,1 %.
  - «Qué es el Malware» tuvo 409.
  - Son la base del canal y hay que rehacerlos en versión larga y moderna.
- **Scratch tiene el CTR más alto:**
  - Variables tiene 14,2 %.
  - Condicional SI tiene 12,3 %.
  - Cambiar idioma tiene 24,5 %.
  - Flechas para un juego tiene 8,2 %.
  - Es la puerta de entrada a «programación para niños».
- **Los tutoriales de herramientas tienen mayor duración media:**
  - Genially (infografía) suma 96 h, con 2:32 de duración media.
  - Editar imagen en Word tiene 3:22.
  - Crear carpetas en Windows tiene 2:46.
- Videos históricos más vistos:

  | Video | Vistas |
  |---|---|
  | Qué es software | 404 mil |
  | Infografía en Genially | 233 mil |
  | Hardware animado | 210 mil |
  | Editar imagen en Word | 196 mil |
  | Guardar proyectos de Scratch | 141 mil |
  | Dado virtual | 78 mil |

- La duración media actual (1:46) viene de videos de 1 a 3 min. Para que un video de 8–10 min retenga hacen falta:
  - un gancho fuerte;
  - misiones cortas;
  - una pregunta al público cada ~90 s;
  - un adelanto de lo que viene («al final te reto a…»).
- **Identidad dispersa:** el avatar (Martín, narrador del 2388), el banner («Viajeros Temporales») y la descripción son del podcast
  de ficción «Diario de un viajero del tiempo». En el canal también hay videos del Concurso Docente y de humor. Recomendado:
  - renovar el avatar, el banner y la descripción con la identidad educativa;
  - el podcast queda en su propia playlist.

## Reglas de contenido
- Tono: cercano, paciente y entusiasta; un profe que explica con calma y celebra las preguntas. Lenguaje sencillo, sin tecnicismos
  sin explicar: cada término nuevo lleva una analogía cotidiana. Trato: tú. Variante: español neutro latinoamericano.
- Frases de marca (definidas por Claude por encargo de Edwin, 26 nov 2026). La personalidad de cada personaje está en `marca.md` → Elenco:
  1. Saludo (en la presentación, nunca como primera frase): «¡Hola, atemporales! Bienvenidos al canal donde lo que aprendes no pasa de moda.»
  2. Paso a la misión: «¡Tempo, activa la máquina del tiempo!» (efecto de sonido y transición).
  3. Cierre: «Recuerda: lo que aprendes hoy, te sirve siempre.»
- Gancho en los primeros 5 segundos: una pregunta curiosa o una situación con los personajes («¿Por qué el hielo flota si es agua?»).
- Cada video lleva:
  - un ejemplo o caso actual (últimos 12–24 meses) investigado: una noticia científica, una herramienta nueva o un dato del MEN/UNESCO;
  - **un aporte propio de Edwin**: una anécdota del aula, el error típico que ve en sus estudiantes o cómo lo explica en clase.
  - Las anécdotas en primera persona solo se publican si Edwin las confirma: en el guion van marcadas con `<!-- APORTE: confirmar -->`.
- Ciencias y matemáticas: alineadas con los **DBA y Estándares Básicos del MEN** (Colombia) para el grado indicado. Al inicio se dice
  el grado («para niños de 4.º y 5.º»). Nada de simplificaciones falsas: si se simplifica, se dice «en palabras sencillas…».
- Experimentos: solo caseros y seguros, con «pídele ayuda a un adulto» cuando haya calor, cortes o químicos.
- Fuentes:
  - Ciencias y matemáticas: Colombia Aprende (DBA), MEN, NASA Space Place, National Geographic, Khan Academy, Britannica.
  - IA en educación: UNESCO (guía de IA generativa en educación), OCDE, BID, MEN.
  - Herramientas: documentación oficial de Microsoft, Ubuntu, Scratch (MIT) y Google.
  - Pedagogía: autores reconocidos citados con obra y año (Vygotsky, Ausubel, Bloom, Gardner, Dweck…).
- **Sin promociones**: Los Atemporales no promociona Fundales, productos ni tiendas (decisión de Edwin, 26 nov 2026).
- Temas que NO se tocan: política, religión, contenido de miedo o violento, retos peligrosos, piratería ni cracks.
- **Audiencia infantil: se decide por video** (decisión de Edwin, 26 nov 2026; YouTube y la COPPA lo exigen). Cada ficha y cada
  `publicacion.json` lleva `creado_para_ninos: true|false`:
  - `true`: ciencias, matemáticas, partes del computador y programación por bloques pensados para niños.
    Desactiva comentarios, anuncios personalizados, pantallas finales y tarjetas. En la voz no se pide comentar ni visitar enlaces;
    solo «pídele a un adulto que te ayude a suscribirte» o «mira el siguiente video».
  - `false`: IA, ofimática, Windows, Linux, pedagogía, estrategias de aula, OVA, IA en el aula y nuevas tecnologías (público adulto o general).
  - No se mezclan los públicos en un mismo video. Si un tema sirve a los dos (p. ej. fracciones), se hacen dos videos:
    uno para niños y otro para docentes («Cómo enseñar fracciones…»).
- Uso de IA: la voz es un **clon de la voz de Edwin** (ElevenLabs, con su consentimiento), así que va **`contenido_sintetico: true`** en todos los videos.

## SEO
- Patrón de título (concepto): «¿Qué es <X>? Explicado fácil para niños | <materia>» (infantil) o «¿Qué es <X>? Explicación animada (fácil)».
- Patrón de título (tutorial): «Cómo <acción> en <programa> (paso a paso, fácil)».
- Patrón de título (lista, docentes): «<N> <estrategias/usos/herramientas> de <tema> para docentes (<beneficio>)».
- Patrón de título (short): «<Dato curioso o pregunta>? #shorts».
- Palabras clave base: qué es, explicación animada, para niños, primaria, ciencias naturales, matemáticas para niños,
  partes del computador, scratch, programación para niños, inteligencia artificial en el aula, docentes, OVA, Windows, Linux.
- Playlists: una por temporada del backlog; el podcast y los videos del Concurso Docente quedan en sus playlists aparte.
- Miniaturas: el estilo rojo con rayos y texto amarillo que el público ya reconoce, con el elenco (ver `marca.md`).

## Publicación
- Frecuencia: **2 videos por semana** (decisión de Edwin, 26 nov 2026), **miércoles 4:00 p. m. y sábado 9:00 a. m. (UTC-5, Colombia)**.
  Son horas en que los niños salen del colegio o están en fin de semana, y no chocan con Edwin O (martes y jueves 7:00 a. m.).
  Cada video lleva **2 Shorts** a las 6:00 p. m.:
  - el del miércoles → jueves y viernes;
  - el del sábado → domingo y lunes.
- Producción por lotes de 4 semanas (8 videos + 16 Shorts), como en edwin-o.
- **Excepción, enero 2027** (aprobada por Edwin el 27 nov 2026): 15 videos para niños, 4 por semana.
  Se publican lunes, miércoles y viernes a las 4:00 p. m., y sábado a las 9:00 a. m., del 2 al 27 de enero.
  Hay 1 Short diario a las 6:00 p. m. del 2 al 31 de enero. Ver `calendario.md`.
- Publicar desde Claude: sí (YouTube conectado el 26 nov 2026). Edwin sube los mp4 como borrador y Claude programa.
  Monetización: **todavía no**. Revisado en Studio el 27 nov 2026: el canal no está en el Programa de Socios.
  Tiene 11.201 suscriptores y 2.844 de las 4.000 h de visualización pública que se exigen en 365 días.
  Cuando lo acepten, se activa en Studio. Los videos «hechos para niños» solo muestran anuncios no personalizados (ganan menos);
  por eso conviene alternar con temas de público general y docente.
