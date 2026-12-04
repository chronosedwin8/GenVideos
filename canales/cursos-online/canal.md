---
nombre: Cursos online
slug: cursos-online
handle: "@solucionarioclick"
channel_id: UCRnNE8bLrFmt7norSHVXqbQ
ritmo_ppm: 140            # Edwin_v2 (3 dic 2026): ~18 % más rápida que la v1 (que medía 120 en video completo con pausas de tablero); provisional, recalibrar con el 1.er video completo
trato: tú
variante: español neutro latinoamericano
zona_horaria_utc: -5
---

# Canal: Cursos online (@solucionarioclick)

**Lema (propuesto):** «Cada ejercicio, resuelto paso a paso y sin saltos.»
**Objetivo:** resolver ejercicios y problemas de matemáticas paso a paso, como en el tablero. En cada paso se dice
qué definición, regla, ley, teorema o corolario lo justifica, y se grafica siempre que ayude a entender.
Quien ve el video debe poder rehacer el ejercicio solo y explicar por qué cada paso es válido.

**Audiencia** (público general, nunca «hecho para niños»: `creado_para_ninos: false` en todos los videos):
1. **Estudiantes de bachillerato (9.º a 11.º)**, que llegan buscando el ejercicio de la tarea o preparando el Saber 11.
2. **Preuniversitarios y primeros semestres** de ingeniería, ciencias, economía y licenciaturas: álgebra, precálculo,
   geometría analítica, trigonometría y cálculo.
3. **Aspirantes a concursos docentes y pruebas de aptitud matemática**. Es el público histórico del canal:
   sus videos de aptitud matemática (2021) son los que siguen trayendo visitas.

Países: Latinoamérica, sobre todo Colombia y México.

**Voz:** `ELEVENLABS_VOICE_ID_CURSOS_ONLINE` → **«Edwin_v2» (clon de la voz de Edwin, S3Y7QP9VYHGQnv4pBqq3; desde el 3 dic 2026, reemplaza a la v1 IFyYw2wOOJPqKpxnYQow)**, modelo `eleven_v4` desde el 4 dic 2026 (igual que en la web de ElevenLabs: estabilidad 0,5, similitud 0,75, idioma automático; antes `eleven_v3`),
`language_code: es`, con los mismos ajustes que edwin-o y los-atemporales. Por eso todos los videos van con `contenido_sintetico: true`.
Es una voz de profesor: pausada, clara y segura. Hace una pausa (punto) después de cada igualdad importante.

**Lo que diferencia al canal:**
- Edwin Ortiz Herazo es licenciado en Matemáticas y Física (Universidad del Atlántico, 1997) y magíster en Recursos Digitales
  Aplicados a la Educación (Universidad de Cartagena, 2026).
- Tiene más de 20 años de docencia y conoce de primera mano los errores que cometen los estudiantes en cada paso.
- Fuente: https://www.edwinortiz.net/cv

## Formatos
| Tipo | Duración | Palabras de [VOZ] | Estructura | Para qué |
|------|----------|-------------------|------------|----------|
| ejercicio | **sin límite** (lo que pida la explicación; normalmente 10–18 min) | lo necesario | `estructura-ejercicio.md` | Teoría mínima justificada → ejercicio paso a paso en el tablero → gráfica → problema aplicado → reto |
| short | 35–60 s | 80–140 | ver skill crear-short | Un solo paso clave, una fórmula o un error típico, diseñado en 9:16 |

**Duración:** sin mínimo ni máximo (decisión de Edwin, 3 dic 2026). El video dura lo que necesite la explicación completa.
Nunca se rellena y nunca se salta un paso. Cada video lleva **2 Shorts nativos** con guion, voz y escenas 9:16 propias.

**Producción 100 % animada** en Remotion, con el estilo de **tablero** (pizarra verde y tiza: ver `marca.md`).
No se graba pantalla ni se filma un tablero real.

## Reglas de contenido (rigor matemático: prioridad número uno)
1. **Simbología exacta y sin ambigüedades.** Todo lo que se escribe en el tablero se escribe en **LaTeX** en el guion (`[PIZARRA]`)
   y se dibuja con KaTeX. En pantalla nunca se escribe matemática a mano ni con texto plano. Se aplican estas reglas:
   - signo menos real (−), no guion;
   - multiplicación con `\cdot` cuando haga falta (nunca «x» ni «*»);
   - paréntesis en toda sustitución de un número negativo: −(−8), (−3)²;
   - fracciones con `\dfrac` y coma decimal (2,5);
   - intervalos con corchetes: [−2, +∞);
   - el igual se alinea en la columna de los pasos;
   - los pares ordenados se escriben con su nombre: V(2, −2).
2. **Cada paso se justifica**: se dice qué definición, propiedad, ley, regla, teorema o corolario se usa.
   La justificación aparece en una nota al margen del tablero (p. ej. «Prop. distributiva», «Teorema del vértice»).
3. **Teoría antes de la práctica, pero solo la necesaria**:
   - definiciones con sus condiciones (p. ej. a ≠ 0);
   - el enunciado del teorema que se va a usar;
   - su demostración, cuando es corta y aporta comprensión;
   - sus corolarios.
4. **Gráfica siempre que ayude**: plano cartesiano con ejes rotulados, escala visible, puntos notables con coordenadas y elementos
   (eje de simetría, raíces, vértice) en colores distintos. La curva se dibuja con la función exacta, nunca a ojo.
5. **Todo resultado se verifica antes de aprobar el guion.**
   - Se calcula con SymPy (`episodios/<slug>/codigo/verificar.py`) y se resuelve también por un segundo método o con una comprobación.
   - La salida de la verificación se anota en `ficha.md`.
6. **Voz:** las expresiones se leen completas y sin ambigüedad:
   - «f de x igual a dos x al cuadrado menos ocho x más seis»;
   - «menos b sobre dos a»;
   - «el opuesto de menos ocho» cuando se cambia un signo.
   No se dice «esto» o «aquí» sin señalarlo en pantalla.
7. Cada video lleva:
   - un **caso o ejemplo actual** investigado (últimos 12–24 meses): una aplicación real, una pregunta de examen oficial (Icfes, admisiones) o un recurso oficial del MEN o el MinTIC;
   - **un aporte propio de Edwin**: el error que más ve en clase, su truco para recordar algo o cómo lo explica en el aula.
     Va marcado con `<!-- APORTE: confirmar -->` hasta que él lo confirme.
8. Fuentes:
   - textos clásicos: Stewart (*Precálculo*), Swokowski y Cole (*Álgebra y trigonometría con geometría analítica*), Baldor (*Álgebra*);
   - recursos oficiales: Icfes (cuadernillos y guías Saber 11), MEN (Estándares y DBA de matemáticas), Colombia Aprende, Colombia Programa (MinTIC);
   - otras referencias: Khan Academy en español, OpenStax.
9. Datos con fuente; nada de citas inventadas. Lenguaje neutro, sin regionalismos.
10. Promociones: el canal tiene cursos en https://www.edwinortiz.net/cursos/. Se mencionan solo en la descripción, nunca en la voz,
    hasta que Edwin decida otra cosa.

## Lo que dicen los datos (YouTube Studio, 3 dic 2025 – 2 dic 2026, 365 días; capturas de Edwin del 3 dic 2026)
- 24 videos (21 públicos, de ene–ago 2021). En los últimos 365 días hubo 184 visualizaciones, 21,9 h de visualización,
  1.132 impresiones, un CTR de 5,5 % y 6 suscriptores nuevos. No hay ingresos: el canal **no está en el Programa de Socios**.
- Lo que más rinde es la serie «Curso de Aptitud Matemática – Concurso docente»:
  - Introducción a la prueba (30 vistas, CTR de 7,1 %);
  - En qué consiste la prueba (17);
  - División abreviada (14);
  - Regla de tres (14);
  - Porcentajes (13);
  - Multiplicación abreviada (12).
  - Históricamente, la introducción tiene 247 vistas y la de números fraccionarios, 137.
- CTR más alto: «Cómo multiplicar fraccionarios», con 10,8 %.
- Hay dos transmisiones de más de 6 h («Inicio 22102026» y «23102026») que no son del tema. Se recomienda dejarlas ocultas.
- Conclusión: el canal arranca casi de cero. Cada video nuevo debe atacar **búsquedas concretas** («cómo hallar el vértice
  de una parábola», «ejercicio resuelto…»), porque los ejercicios resueltos se buscan todo el año.

## SEO
- Patrón de título (ejercicio): «<Cómo hallar/resolver X> | Ejercicio resuelto paso a paso (<método o dato clave>)».
- Patrón de título (short): «<Truco o pregunta concreta> #shorts» (máx. 60 caracteres).
- Palabras clave base: ejercicio resuelto, paso a paso, explicación, fórmula, demostración, gráfica, bachillerato,
  preuniversitario, Saber 11, examen de admisión, concurso docente, aptitud matemática.
- Descripción con capítulos reales, el enunciado completo, las fórmulas en texto Unicode (x², −, ·) y el resultado final.
- Playlists: una por temporada del backlog. Los videos de 2021 quedan en «Aptitud matemática · Concurso docente».
- Miniaturas: el tablero verde, el ejercicio en tiza y el resultado tapado o el vértice marcado (ver `marca.md`).

## Publicación
- Frecuencia: **2 videos por semana** (pedido de Edwin, 3 dic 2026), **lunes y viernes a las 5:00 p. m. (UTC−5)**. Es la hora de tareas
  y de estudio, y no choca con Edwin O (mar y jue 7:00 a. m.) ni con Los Atemporales (mié 4:00 p. m. y sáb 9:00 a. m.).
- 2 Shorts por video a las 12:00 m.:
  - los del lunes salen martes y miércoles;
  - los del viernes salen sábado y domingo.
- Publicar desde Claude: sí. YouTube se conectó el 3 dic 2026 (`secretos/youtube-cursos-online.json`, canal UCRnNE8bLrFmt7norSHVXqbQ). En el canal hay grabaciones privadas de nov 2026 (clases): no se tocan. Edwin sube el mp4 como borrador
  y Claude programa. **La cuota de la API es compartida con los otros dos canales** (10.000 unidades al día): no se programan
  lotes grandes el mismo día que otro canal.
- Monetización: todavía no (el canal no está en el Programa de Socios). La meta es llegar a 1.000 suscriptores y 4.000 h de visualización.
