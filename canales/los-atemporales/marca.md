# Identidad visual: Los Atemporales

Los colores salen de las miniaturas educativas actuales del canal (`assets/referencias/miniaturas-actuales.jpg`):
- rojo con rayos y texto amarillo con contorno negro (Carpetas en Windows, Guardar archivo, Inteligencia digital);
- turquesa con pizarra blanca (Fracciones).

El avatar y el banner actuales (`assets/avatar-youtube.jpg`, `assets/banner-youtube.jpg`) son del podcast de ficción y no se usan
en los videos educativos. Los HEX se sacaron de las imágenes: **confirmar** si Edwin tiene los originales.

| Rol | Color | HEX |
|-----|-------|-----|
| Principal (miniaturas, rayos) | Rojo vivo | `#E10600` |
| Principal oscuro (centro de los rayos) | Rojo profundo | `#A80000` |
| Títulos | Amarillo | `#FFE600` |
| Fondo de explicación | Turquesa | `#2EC4B6` |
| Fondo «máquina del tiempo» (transiciones, Tempo) | Azul noche cósmico | `#0B1B4D` |
| Brillo del portal del tiempo | Cian eléctrico | `#38E1FF` |
| Acento positivo / correcto | Verde | `#22B14C` |
| Acento de datos / fracciones | Naranja | `#F7941D` |
| Pizarra y tarjetas | Blanco | `#FFFFFF` |
| Contornos y texto | Casi negro | `#141414` |

Colores por materia (etiqueta de la esquina y acentos de la escena):
- Ciencias: verde `#22B14C`
- Matemáticas: naranja `#F7941D`
- Tecnología / computador: turquesa `#2EC4B6`
- IA: violeta `#7B4DFF`
- Pedagogía: rojo `#E10600`
- Windows: azul `#0078D4`
- Linux: amarillo/negro (Tux)

## Elenco fijo (personajes originales en SVG/Remotion)
Código: `video/src/los-atemporales/personajes.tsx`. Hoja de revisión: `assets/marca/Elenco.png` y `assets/marca/Expresiones.png`.
Cada personaje acepta:
- `expresion`: normal, feliz, sorpresa, pensando, preocupado o guino;
- `pose`: quieto, senala, explica, celebra, saluda o piensa;
- `habla`: apertura de la boca de 0 a 1, para sincronizarla con la voz;
- `mirar`: hacia dónde mira, de -1 a 1.

Los personajes parpadean solos y respiran o flotan.

### Profe Edwin: el narrador
- **Aspecto (definido por Claude, 26 nov 2026):**
  - caricatura de Edwin, con cara redonda, piel trigueña y cabello negro corto con copete;
  - camisa celeste, corbata azul con rayas y saco gris oscuro;
  - sin gafas.
- **Personalidad:** paciente, cálido y entusiasta; el profe que todos quisieran tener. Nunca se apura ni regaña. Celebra
  las preguntas («¡Qué buena pregunta, Sofi!») y convierte los errores en aprendizaje («¡Casi, Mateo! Mira esto…»).
  Le encantan las analogías de cocina, fútbol y la vida diaria. Es el único que **habla con voz** (la voz clonada de Edwin).
- **Muletillas:**
  - «¡Hola, atemporales!» (saludo).
  - «¿Listos para la misión?»
  - «Te lo explico con un ejemplo…»
  - «Recuerda: lo que aprendes hoy, te sirve siempre.» (cierre)
- **Gestos:** `explica` al definir, `senala` al mostrar el diagrama, `piensa` antes de una pregunta al público,
  `celebra` cuando alguien acierta en el quiz.

### Tempo: el robot viajero del tiempo (mascota y logo)
- **Aspecto:**
  - robot turquesa redondo que flota con un propulsor cian;
  - pantalla-cara azul noche con ojos y sonrisa de luz cian;
  - antena con una bombilla que titila y un **reloj de arena** en el pecho cuya arena cae.
- **Personalidad:** viene del año 2388 (guiño a la historia original del canal). Es curioso, bromista y un poco presumido
  con sus datos; se sorprende de cómo eran las cosas «en el pasado» (nuestro presente). Abre el **portal del tiempo** para pasar de
  una misión a otra y trae el **dato curioso** de cada video, con su fuente. Cuando no sabe algo lo admite: «Mis
  archivos no tienen ese dato».
- **Cómo «habla»:** pitidos y globos de texto cortos (máx. 10 palabras) que el profe lee o responde («Tempo dice que…»).
- **Frase:** «¡Portal del tiempo, activado!» (en el globo, al cambiar de misión).

### Sofi (10 años): la curiosa
- **Aspecto:** colitas con moños amarillos, camiseta amarilla con estrella, falda azul, tenis rojos y su **lupa**.
- **Personalidad:** curiosa y observadora, hace la pregunta del gancho («¿Por qué…?») y propone el experimento. Lleva una
  libreta de «descubrimientos». Es valiente para preguntar aunque la pregunta parezca tonta, y ese es el mensaje que transmite.

### Mateo (9 años): el divertido
- **Aspecto:** gorra roja al revés, pecas, camiseta verde con el número 9, short azul y tenis blancos.
- **Personalidad:** alegre, distraído y bromista. Le encantan los videojuegos y el fútbol. Comete **el error típico**
  (el que Edwin ve en clase, como confundir área y perímetro o creer que la RAM guarda los archivos), lo corrige
  con ayuda y celebra cuando lo entiende. Nadie se burla de él.

- En los videos para docentes y adultos el elenco se reduce a **Profe Edwin + Tempo**.
- Los niños nunca se burlan de nadie. El error de Mateo es el error real que Edwin ve en clase y sirve como aporte propio.

## Logo y piezas del canal (`assets/marca/`, generadas en Remotion: carpeta «los-atemporales» del Studio)
- `Logo.png` (1024×1024, fondo transparente) es la insignia:
  - Tempo dentro del portal sobre un disco cósmico con borde rojo y amarillo;
  - una cinta roja con «LOS ATEMPORALES» en amarillo y el texto «CIENCIA · TECNOLOGÍA · IA».
  - Copia en `assets/logo.png`.
- `Avatar.png` (800×800, foto de perfil): Tempo grande en el portal, sin texto porque YouTube lo recorta en círculo.
- `Banner.png` (2560×1440) lleva el elenco, el título, el lema, las materias y los días de publicación.
  `banner-zona-segura.png` muestra lo que se ve en el celular.
- `cortinilla.mp4` (3,5 s): el portal se abre, Tempo llega girando y aparece la cinta con el nombre. Va en la presentación de cada video.

## Estilo blueprint (temporada 9, desde el 30 nov 2026)
Es un plano técnico azul: el concepto se «dibuja» como un plano de ingeniero. Edwin compartió como referencia de estilo
una lámina de mascota en blueprint. Solo se toma el lenguaje visual; no se copia ningún personaje.
- **Fondo:** azul plano `#1E5BB8` con un degradado suave hacia `#164A99` en los bordes, viñeta oscura y una cuadrícula blanca
  al 12 % (celda mayor de 120 px y menor de 24 px).
- **Trazo:** blanco `#F4F8FF` de 4 px, con líneas punteadas para lo oculto o auxiliar y cian `#38E1FF` para resaltar.
  Los trazos aparecen dibujándose (`strokeDashoffset`).
- **Cotas:** flechas de cota con su medida («W 1,00», «h = ?», «35°»), líneas de centro y marcas de mira (círculo con cruz).
- **Cajetín** arriba a la derecha: tabla de 2×3 con «LOS ATEMPORALES / <TEMA>», «PLANO 03/12», «ESCALA 1:1», la materia y «REV A».
  El número del plano avanza con cada escena.
- **Personajes en modo plano:** Tempo, el profe y los invitados se dibujan solo con el contorno blanco y el relleno transparente al 8 %.
  La bombilla de Tempo y los ojos quedan en cian. En el gancho y en el cierre vuelven a su color normal.
- **Suelo técnico:** una línea de base con rayado diagonal, como en un plano.
- **Tipografía:** JetBrains Mono para cotas y cajetín, y Lilita One para los títulos (blancos con sombra azul oscura).
- **Bloques:** las tarjetas pasan a marcos de línea blanca sin relleno. Las fórmulas van en cian y los resultados en amarillo `#FFE600`
  (es el único color cálido, para lo que hay que recordar).

## Invitados históricos (temporada 9)
Hay un personaje de época por video en el bloque de curiosidad histórica: Franklin, Newton, Descartes, Arquímedes, Volta,
Boole, Eratóstenes, Cantor, Fibonacci, Harvey, Mendel, Darwin, etc. Son caricaturas respetuosas, con el mismo trazo del elenco,
y hablan con globos. No se ponen frases que no dijeron: si se cita, la cita va en `ficha.md` con su fuente; si no, el globo
lo dice el narrador («Volta mostró que…»).

## Elementos gráficos
- **Portal del tiempo**: transición entre misiones con un remolino cian sobre azul noche y estrellas (guiño al nombre del canal).
- **Pizarra blanca** con marco negro donde el concepto se dibuja solo (estilo *whiteboard*: trazos que aparecen).
- **Etiqueta de misión** arriba a la izquierda: «MISIÓN 2 · ¿Por qué flota el hielo?» en una píldora roja con texto amarillo.
- **Etiqueta de materia y grado** arriba a la derecha (solo en los infantiles): «Ciencias · 5.º».
- Tarjetas blancas con borde negro de 5 px, esquinas redondeadas y sombra sólida.
- **Quiz final**: 3 preguntas con opciones A/B/C y cuenta regresiva de 5 s antes de mostrar la respuesta.
- Ritmo: un cambio visual cada 4–8 s. Máximo ~12 palabras en pantalla a la vez.

## Tipografía (Google Fonts)
- Títulos y miniaturas: **Lilita One** (redondeada y gruesa, similar a la de las miniaturas actuales), con contorno negro.
- Texto y subtítulos: **Nunito** 700/900, fácil de leer para niños.
- Código y terminal: **JetBrains Mono** sin ligaduras.

## Subtítulos
- Nunito 900, blanco con contorno negro, en el tercio inferior. La palabra activa va en amarillo `#FFE600`.
- Bloques de 2 a 5 palabras. Siempre visibles, porque ayudan a los niños que están aprendiendo a leer rápido.

## Miniaturas (1280×720)
- Fondo **rojo con rayos** (o turquesa en los de matemáticas y ciencias infantiles).
- 2–4 palabras gigantes en Lilita One amarilla con contorno negro grueso; una palabra en blanco para contrastar.
- Un personaje del elenco grande, con expresión de sorpresa o señalando el objeto del tema (CPU, célula, fracción, Tux).
- Borde rojo/blanco como las miniaturas antiguas que siguen rindiendo. Sin logotipos de terceros más grandes que el texto.

## Pendiente
- Subir `Avatar.png` y `Banner.png` al canal en YouTube Studio (Personalización → Imagen de marca). La API no permite cambiar el avatar.
  La marca de agua puede ser `Logo.png`.
