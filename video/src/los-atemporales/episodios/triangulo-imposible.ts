import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/triangulo-imposible/manifest.json';
import m1 from '../../../public/los-atemporales/triangulo-imposible/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/triangulo-imposible/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo puede existir un triángulo imposible? · primaria 4.º–6.º · blueprint. Sin obras de Escher ni capturas de juegos. */
const MATERIA = 'Matemáticas · 4.º a 6.º';

/** Triángulo de Penrose en el lienzo (centro 500,320; lado ~420). Tres barras en «L» que se cierran de forma imposible. */
const penrose = (color = 'blanco', desde?: string, grosor = 5): ElementoDiagrama[] => {
  const k = 1;
  const P = (x: number, y: number): [number, number] => [500 + x * k, 320 + y * k];
  const caras: [number, number][][] = [
    [P(-210, 170), P(210, 170), P(150, 120), P(-90, 120)],
    [P(-210, 170), P(0, -200), P(30, -140), P(-90, 120)],
    [P(0, -200), P(210, 170), P(150, 120), P(30, -140)],
    [P(-90, 120), P(-150, 120), P(0, -140), P(30, -140)],
    [P(150, 120), P(-90, 120), P(-60, 70), P(120, 70)],
    [P(30, -140), P(120, 70), P(150, 120)],
  ];
  return caras.map((pts) => ({e: 'poli', cerrado: true, puntos: pts, color, grosor, desde}) as ElementoDiagrama);
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'triangulo-imposible',
  id: 'Atemporales-TrianguloImposible',
  ninos: true,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Triángulo imposible',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [nino9('sofi', 'izq', [{en: 'imposible', expresion: 'sorpresa', pose: 'senala'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¿Cómo es posible?', en: 'deberia', hasta: 'dibujar'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:triangulo-imposible', titulo: 'Un triángulo… ¿imposible?'},
        {en: 'dibujar', tipo: 'comparar', izq: {titulo: 'DIBUJAR', icono: 'fluent-emoji:pencil', color: 'verde', items: [{texto: '✓ se puede', desde: 'dibujar'}]}, der: {titulo: 'CONSTRUIR', icono: 'fluent-emoji:hammer', color: 'rojo', desde: 'construir', items: [{texto: '✗ no se puede', desde: 'construir'}]}},
        {en: 'fotografiar', tipo: 'titulo', lineas: [{texto: 'El triángulo', color: 'blanco', tamano: 100}, {texto: 'IMPOSIBLE', tamano: 170}]},
      ],
    },
    '02': presentacion9({
      l1: 'El triángulo',
      l2: 'IMPOSIBLE',
      materia: MATERIA,
      nino: 'mateo',
      globo: {texto: '¡Yo lo voy a construir!', en: 'construir', hasta: 'veremos'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un RETO con ángulos', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: '2D y 3D',
      elenco: [profe9([{en: 'dado', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Dos dimensiones', elementos: [
          {e: 'poli', cerrado: true, puntos: [[300, 150], [700, 150], [700, 450], [300, 450]], color: 'blanco', grosor: 6},
          {e: 'cota', de: [300, 500], a: [700, 500], texto: 'largo'},
          {e: 'cota', de: [250, 450], a: [250, 150], texto: 'ancho', desde: 'ancho'},
        ]},
        {en: 'dado', tipo: 'diagrama', titulo: 'Tres dimensiones', elementos: [
          {e: 'poli', cerrado: true, puntos: [[300, 220], [600, 220], [600, 500], [300, 500]], color: 'blanco', grosor: 6},
          {e: 'poli', puntos: [[300, 220], [420, 120], [720, 120], [600, 220]], color: 'cian', grosor: 6},
          {e: 'poli', puntos: [[720, 120], [720, 400], [600, 500]], color: 'cian', grosor: 6},
          {e: 'texto', en: [840, 300], texto: '+ ALTO', color: 'amarillo', tam: 48, desde: 'alto'},
        ]},
        {en: 'cerebro', tipo: 'tarjeta', titulo: 'TU CEREBRO ADIVINA', texto: 'Ve un dibujo plano e **imagina** cómo sería en la realidad.', icono: 'fluent-emoji:brain', color: 'violeta'},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Perspectiva',
      elenco: [profe9([{en: 'sombras', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Los trucos de la perspectiva', elementos: [
          {e: 'linea', de: [100, 580], a: [500, 200], color: 'blanco', grosor: 5, desde: 'calle'},
          {e: 'linea', de: [900, 580], a: [500, 200], color: 'blanco', grosor: 5, desde: 'calle'},
          {e: 'circulo', c: [500, 200], r: 12, color: 'amarillo', relleno: true, desde: 'fuga'},
          {e: 'texto', en: [500, 160], texto: 'punto de fuga', color: 'amarillo', desde: 'fuga'},
          {e: 'linea', de: [180, 520], a: [180, 300], color: 'cian', grosor: 8, desde: 'lejanas'},
          {e: 'linea', de: [330, 380], a: [330, 260], color: 'cian', grosor: 6, desde: 'lejanas'},
          {e: 'linea', de: [420, 280], a: [420, 220], color: 'cian', grosor: 4, desde: 'lejanas'},
        ]},
        {en: 'tres', tipo: 'lista', items: [
          {texto: 'Lo **lejano**, más pequeño', desde: 'uno', icono: 'fluent-emoji:straight-ruler'},
          {texto: 'Líneas que se juntan: **punto de fuga**', desde: 'dos', icono: 'fluent-emoji:railway-track'},
          {texto: 'Lo de adelante **tapa** lo de atrás', desde: 'tres', icono: 'fluent-emoji:deciduous-tree'},
          {texto: 'Las **sombras** dan volumen', desde: 'cuatro', icono: 'fluent-emoji:black-large-square'},
        ]},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: '¿Por qué es imposible?',
      elenco: [profe9([{en: 'prueba', pose: 'senala'}, {en: 'imposible', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Cada esquina sola: posible', elementos: [...penrose('blanco'), {e: 'texto', en: [500, 600], texto: '90° · 90° · 90°', color: 'cian', desde: 'recto'}]},
        {en: 'prueba', tipo: 'operacion', titulo: 'La prueba matemática', pasos: [{expr: 'triángulo real: 180°', desde: 'ciento'}, {expr: '90° + 90° + 90° = 270°', desde: 'doscientos', color: 'rojo'}]},
        {en: 'imposible', tipo: 'sello', texto: '¡IMPOSIBLE!', capa: true},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Adelante o atrás',
      elenco: [profe9([{en: 'atras', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Sigue la barra de abajo', elementos: [
          ...penrose('blanco'),
          {e: 'poli', cerrado: true, puntos: [[290, 490], [710, 490], [650, 440], [410, 440]], color: 'cian', grosor: 8, desde: 'barra'},
          {e: 'texto', en: [230, 560], texto: '¿adelante?', color: 'amarillo', desde: 'adelante'},
          {e: 'texto', en: [770, 560], texto: '¿atrás?', color: 'amarillo', desde: 'atras'},
        ]},
        {en: 'contradicen', tipo: 'tarjeta', titulo: 'PISTAS QUE SE CONTRADICEN', texto: 'El papel es plano: el dibujo **puede hacer trampa**. Un objeto real, no.', icono: 'fluent-emoji:thinking-face', color: 'violeta'},
      ],
    },
    '07': {
      fondo: 'blueprint',
      plano: 'Error de Mateo',
      elenco: [profe9([{en: 'clase', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'preocupado', pose: 'quieto'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'mateo', texto: '¡La última barra no encaja!', en: 'encajaba', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Con fichas de construcción', elementos: [
          {e: 'poli', puntos: [[200, 480], [700, 480], [700, 160]], color: 'blanco', grosor: 14},
          {e: 'linea', de: [700, 160], a: [330, 260], color: 'rojo', grosor: 14, punteado: true, desde: 'ultima'},
          {e: 'texto', en: [300, 220], texto: '¡no se toca!', color: 'rojo', desde: 'ultima'},
        ]},
        {en: 'clase', tipo: 'tarjeta', titulo: 'NO TODO LO QUE SE DIBUJA…', texto: '…se puede **construir**. Pero sí se puede **fotografiar** con un truco.', icono: 'fluent-emoji:camera', color: 'turquesa'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'MISIÓN · Fotografía un imposible', en: 0.2},
      elenco: [profe9([{en: 'truco', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'ahi', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'sofi', texto: '¡Desde aquí sí se ve el triángulo!', en: 'ahi', hasta: 'foto'}],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'NECESITAS', columnas: 3, items: [
          {texto: '3 palitos de helado', desde: 'palitos', icono: 'fluent-emoji:ice-cream'},
          {texto: 'o 3 lápices', desde: 'lapices', icono: 'fluent-emoji:pencil'},
          {texto: 'Plastilina', desde: 'plastilina', icono: 'fluent-emoji:artist-palette'},
        ]},
        {en: 'truco', tipo: 'lista', items: [
          {texto: 'Une en **ángulo recto** y deja el último hacia **arriba**', desde: 'primero', icono: 'fluent-emoji:triangular-ruler'},
          {texto: 'Cierra **un ojo** o usa el celular', desde: 'ojo', icono: 'fluent-emoji:mobile-phone'},
          {texto: 'Busca el **punto mágico**', desde: 'exacto', icono: 'fluent-emoji:sparkles'},
        ]},
        {en: 'ahi', tipo: 'foto', src: 'img:triangulo-imposible', titulo: '¡Ahí está!'},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Esculturas',
      elenco: [profe9([{en: 'escalera', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'PERTH, AUSTRALIA', texto: 'Una escultura gigante que **desde un solo lugar** parece un triángulo imposible.', icono: 'fluent-emoji:world-map', color: 'turquesa'},
        {en: 'separadas', tipo: 'sello', texto: 'LAS BARRAS ESTÁN SEPARADAS', capa: true, hasta: 'escalera'},
        {en: 'escalera', tipo: 'foto', src: 'img:escaleras-perspectiva', titulo: 'Escaleras que «nunca terminan»'},
        {en: 'escher', tipo: 'tarjeta', titulo: 'M. C. ESCHER', texto: 'Un artista holandés que pintó **cascadas que suben** y **escaleras infinitas**.', icono: 'fluent-emoji:framed-picture', color: 'violeta'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'MONUMENT VALLEY 3', texto: 'Un juego de rompecabezas con **edificios imposibles** (consolas y PC, julio de 2025).', icono: 'fluent-emoji:video-game', color: 'violeta'},
        {en: 'giras', tipo: 'diagrama', titulo: 'Gira el mundo… y el camino se une', elementos: [
          {e: 'poli', puntos: [[150, 450], [400, 450], [400, 300]], color: 'blanco', grosor: 10},
          {e: 'poli', puntos: [[600, 150], [600, 300], [850, 300]], color: 'cian', grosor: 10},
          {e: 'linea', de: [400, 300], a: [600, 300], color: 'amarillo', grosor: 10, punteado: true, desde: 'unidos'},
        ]},
        {en: 'matematica', tipo: 'pildora', texto: 'Detrás de esos caminos mágicos: geometría', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Oscar Reutersvärd', sub: 'Suecia, 1934', pelo: 'corto', colorPelo: '#C9A15A', ropa: 'traje', colorRopa: '#4A5A3A', accesorio: 'libro'},
      anio: '1934',
      sub: 'Un joven que dibujaba cubos',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¡Lo dibujó jugando en su cuaderno!', en: 'emociona', hasta: 'penrose'}],
      bloques: [
        {en: 'cubitos', tipo: 'diagrama', titulo: 'Cubitos en un cuaderno', elementos: [...penrose('cian'), ...penrose('blanco', 'primero', 3)]},
        {en: 'penrose', tipo: 'tarjeta', titulo: '1958 · LIONEL Y ROGER PENROSE', texto: 'Publicaron su propia versión: hoy se llama **triángulo de Penrose**.', icono: 'fluent-emoji:newspaper', color: 'naranja'},
        {en: 'nobel', tipo: 'cifra', valor: 'Nobel 2020', texto: 'Roger Penrose, en Física', icono: 'fluent-emoji:1st-place-medal'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: 'Si cada esquina parece de 90°, ¿cuánto suman sus tres ángulos?',
      opciones: ['180°', '270°', '360°'],
      correcta: 1,
      en: 'suman',
      respuesta: 'respuesta',
      explica: 'Un triángulo real siempre suma 180°: por eso es imposible.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'razon', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Ciento ochenta, como todos los triángulos!', en: 'mateo', hasta: 'buena'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'RETO EXTRA', texto: 'Dibuja el triángulo imposible y muéstraselo a tu familia. ¿Descubren el truco?', icono: 'fluent-emoji:notebook', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['El papel es 2D; los objetos son 3D', 'La perspectiva engaña al cerebro', '90° + 90° + 90° = 270°: por eso es imposible'],
      siguiente: '¿Cómo puede la Luna tapar el Sol?',
      ninos: true,
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
      ],
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'diagrama', elementos: penrose('blanco', undefined, 6)}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: [...penrose('cian'), {e: 'texto', en: [500, 600], texto: '90° · 90° · 90°', color: 'amarillo', tam: 48}]},
        {en: 'ciento', tipo: 'operacion', pasos: [{expr: 'real: 180°', desde: 'ciento'}, {expr: 'este: 270° ✗', desde: 'doscientos', color: 'rojo'}]},
        {en: 'barra', tipo: 'figura', icono: 'fluent-emoji:thinking-face', texto: '¿Adelante o atrás?', tamano: 300},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'foto', src: 'img:triangulo-imposible', titulo: 'Solo desde un lugar…'}],
      idea: [
        {en: 0, tipo: 'piezas', columnas: 1, items: [
          {texto: '3 palitos en ángulo recto', desde: 'palitos', icono: 'fluent-emoji:ice-cream'},
          {texto: 'El último hacia arriba', desde: 'ultimo', icono: 'fluent-emoji:up-arrow'},
          {texto: 'Busca el punto mágico con el celular', desde: 'camara', icono: 'fluent-emoji:mobile-phone'},
        ]},
        {en: 'esculturas', tipo: 'pildora', texto: 'Así funcionan algunas esculturas gigantes', color: 'amarillo'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¡ESTE TRIÁNGULO', tamano: 90}, {texto: 'NO EXISTE!', color: 'blanco', tamano: 140}, {texto: 'el truco de la perspectiva', color: 'cian', tamano: 56}],
    personaje: 'sofi',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:triangular-ruler'},
    insignia: 'PARA NIÑOS',
  },
};
