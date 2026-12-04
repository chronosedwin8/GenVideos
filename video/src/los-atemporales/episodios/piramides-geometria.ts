import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/piramides-geometria/manifest.json';
import m1 from '../../../public/los-atemporales/piramides-geometria/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/piramides-geometria/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* La geometría de las pirámides de Egipto · bachillerato 8.º–10.º · blueprint. Base 230,3 m, altura 146,6 m, seked 5½ → 51,8°. */
const MATERIA = 'Geometría · 8.º a 10.º';

/** Pirámide en perspectiva (lienzo 1000×600). */
const piramide = (o: {aristas?: string; altura?: string; apotema?: string; vertices?: string} = {}): ElementoDiagrama[] => [
  {e: 'poli', cerrado: true, puntos: [[200, 480], [620, 480], [800, 380], [380, 380]], color: 'blanco', grosor: 4, punteado: true},
  {e: 'linea', de: [200, 480], a: [500, 100], color: 'amarillo', grosor: 5, desde: o.aristas},
  {e: 'linea', de: [620, 480], a: [500, 100], color: 'amarillo', grosor: 5, desde: o.aristas},
  {e: 'linea', de: [800, 380], a: [500, 100], color: 'amarillo', grosor: 5, desde: o.aristas},
  {e: 'linea', de: [380, 380], a: [500, 100], color: 'amarillo', grosor: 3, punteado: true, desde: o.aristas},
  ...(o.altura ? [
    {e: 'linea', de: [500, 430], a: [500, 100], color: 'cian', grosor: 4, punteado: true, desde: o.altura} as ElementoDiagrama,
    {e: 'texto', en: [520, 455], texto: 'altura 146 m', color: 'cian', desde: o.altura} as ElementoDiagrama,
  ] : []),
  ...(o.apotema ? [
    {e: 'linea', de: [410, 480], a: [500, 100], color: 'naranja', grosor: 5, desde: o.apotema} as ElementoDiagrama,
    {e: 'texto', en: [340, 260], texto: 'apotema ≈ 186 m', color: 'naranja', ancla: 'end', desde: o.apotema} as ElementoDiagrama,
  ] : []),
  ...([[200, 480], [620, 480], [800, 380], [380, 380], [500, 100]] as [number, number][]).map((c) => ({e: 'circulo', c, r: 12, color: 'verde', relleno: true, desde: o.vertices} as ElementoDiagrama)),
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'piramides-geometria',
  id: 'Atemporales-Piramides',
  ninos: false,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Las pirámides',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'pasado',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:piramides-giza', titulo: 'Guiza, hace unos 4500 años'},
        {en: 'millones', tipo: 'piezas', columnas: 3, items: [
          {texto: '146 m de altura', desde: 'ciento', icono: 'fluent-emoji:straight-ruler'},
          {texto: '+ 2 millones de bloques', desde: 'millones', icono: 'fluent-emoji:brick'},
          {texto: 'Base casi cuadrada', desde: 'cuadrado', icono: 'fluent-emoji:white-large-square'},
        ]},
        {en: 'geometria', tipo: 'titulo', lineas: [{texto: 'Con', color: 'blanco', tamano: 110}, {texto: 'GEOMETRÍA', tamano: 170}]},
      ],
    },
    '02': presentacion9({
      l1: 'La geometría de',
      l2: 'las PIRÁMIDES',
      materia: MATERIA,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: caras, aristas y vértices', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'Un poliedro',
      elenco: [profe9([{en: 'contemos', pose: 'senala'}, {en: 'euler', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Pirámide de base cuadrada', elementos: piramide({aristas: 'aristas', vertices: 'vertices'})},
        {en: 'euler', tipo: 'operacion', titulo: 'EULER', pasos: [{expr: 'C − A + V = 2', desde: 'euler'}, {expr: '5 − 8 + 5 = 2', desde: 'menos', color: 'amarillo'}]},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'La base',
      elenco: [profe9([{en: 'hipotesis', expresion: 'pensando', pose: 'piensa'}, {en: 'cuerda', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Vista desde arriba', elementos: [
          {e: 'poli', cerrado: true, puntos: [[300, 120], [700, 120], [700, 520], [300, 520]], color: 'blanco', grosor: 5},
          {e: 'cota', de: [300, 560], a: [700, 560], texto: '≈ 230 m', separa: 0},
          {e: 'texto', en: [500, 90], texto: 'N', color: 'cian', tam: 48, desde: 'cardinales'},
          {e: 'linea', de: [500, 300], a: [500, 150], flecha: true, color: 'cian', desde: 'cardinales'},
        ]},
        {en: 'cuerda', tipo: 'diagrama', titulo: 'La cuerda con nudos: 3 · 4 · 5', elementos: [
          {e: 'poli', cerrado: true, puntos: [[250, 500], [730, 500], [250, 140]], color: 'amarillo', grosor: 6},
          {e: 'cota', de: [250, 550], a: [730, 550], texto: '4', separa: 0},
          {e: 'cota', de: [190, 500], a: [190, 140], texto: '3', separa: 0},
          {e: 'texto', en: [540, 290], texto: '5', color: 'amarillo', tam: 48},
          {e: 'poli', puntos: [[250, 460], [290, 460], [290, 500]], color: 'cian', grosor: 4, desde: 'recto'},
          {e: 'texto', en: [600, 160], texto: '3² + 4² = 5²', color: 'cian', tam: 48, desde: 'pitagoras'},
        ]},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'Altura y apotema',
      elenco: [profe9([{en: 'apotema', pose: 'senala'}, {en: 'larga', expresion: 'sorpresa', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Dos medidas que se confunden', elementos: piramide({altura: 'altura', apotema: 'apotema'})},
        {en: 'pitagoras', tipo: 'operacion', titulo: 'PITÁGORAS', pasos: [{expr: 'apotema² = 146,6² + 115,2²', desde: 'pitagoras'}, {expr: 'apotema ≈ 186 m', desde: 'ochenta', color: 'amarillo'}]},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'El seked',
      elenco: [profe9([{en: 'codo', pose: 'senala'}, {en: 'nombre', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Seked = 5½ palmos por codo', elementos: [
          {e: 'linea', de: [200, 500], a: [750, 500], color: 'blanco', grosor: 4},
          {e: 'poli', puntos: [[200, 500], [530, 500], [530, 80]], color: 'cian', grosor: 3, punteado: true},
          {e: 'linea', de: [200, 500], a: [530, 80], color: 'amarillo', grosor: 6},
          {e: 'cota', de: [200, 550], a: [530, 550], texto: '5½ palmos', separa: 0, desde: 'cinco'},
          {e: 'cota', de: [600, 500], a: [600, 80], texto: '1 codo = 7 palmos', separa: 0, desde: 'siete'},
          {e: 'arco', c: [200, 500], r: 120, de: 0, a: 51.8, texto: '51,8°', color: 'amarillo', grosor: 4, desde: 'calculadora'},
        ]},
        {en: 'division', tipo: 'operacion', pasos: [{expr: 'tan θ = 7 ÷ 5,5', desde: 'division'}, {expr: 'θ ≈ 51,8°', desde: 'calculadora', color: 'amarillo'}]},
      ],
    },
    '07': {
      fondo: 'blueprint',
      plano: 'El volumen',
      elenco: [profe9([{en: 'arena', pose: 'senala'}, {en: 'piscinas', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'PIRÁMIDE', icono: 'fluent-emoji:triangular-flag', color: 'amarillo', items: [{texto: 'misma base y altura', desde: 'caja'}]}, der: {titulo: 'CAJA (PRISMA)', icono: 'fluent-emoji:package', color: 'turquesa', desde: 'caja', items: [{texto: '= **3 pirámides**', desde: 'tres'}]}},
        {en: 'volumen#2', tipo: 'operacion', pasos: [
          {expr: 'V = ⅓ · área de la base · altura', desde: 'volumen#2', color: 'amarillo'},
          {expr: '⅓ · 230,3² · 146,6', desde: 'gran'},
          {expr: '≈ 2 600 000 m³', desde: 'seiscientos'},
        ]},
        {en: 'piscinas', tipo: 'pildora', texto: 'Más de 1000 piscinas olímpicas', color: 'amarillo'},
      ],
    },
    '08': {
      fondo: 'aula',
      elenco: [profe9([{en: 'evidencia', pose: 'senala'}, {en: 'impresionante', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'sello', texto: '✗ «LA HICIERON EXTRATERRESTRES»'},
        {en: 'evidencia', tipo: 'lista', titulo: 'LA EVIDENCIA', items: [
          {texto: 'El **diario de Merer**: bloques por el río', desde: 'merer', icono: 'fluent-emoji:sailboat'},
          {texto: 'Las **aldeas** de los trabajadores', desde: 'aldeas', icono: 'fluent-emoji:bread'},
          {texto: '**Papiros** con problemas de geometría', desde: 'papiros', icono: 'fluent-emoji:scroll'},
        ]},
        {en: 'impresionante', tipo: 'pildora', texto: 'Personas, cuerdas, escuadras y matemáticas', color: 'amarillo'},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Desarrollo plano 1:1000',
      elenco: [profe9([{en: 'desarrollo', pose: 'senala'}, {en: 'arroz', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Escala 1:1000 · 1 m = 1 mm', elementos: [
          {e: 'poli', cerrado: true, puntos: [[400, 200], [600, 200], [600, 400], [400, 400]], color: 'blanco', grosor: 5, desde: 'cuadrado'},
          {e: 'texto', en: [500, 300], texto: '23 cm', color: 'cian', desde: 'cuadrado'},
          {e: 'poli', cerrado: true, puntos: [[400, 200], [600, 200], [500, 40]], color: 'amarillo', grosor: 4, desde: 'triangulo'},
          {e: 'poli', cerrado: true, puntos: [[400, 400], [600, 400], [500, 560]], color: 'amarillo', grosor: 4, desde: 'triangulo'},
          {e: 'poli', cerrado: true, puntos: [[400, 200], [400, 400], [240, 300]], color: 'amarillo', grosor: 4, desde: 'triangulo'},
          {e: 'poli', cerrado: true, puntos: [[600, 200], [600, 400], [760, 300]], color: 'amarillo', grosor: 4, desde: 'triangulo'},
          {e: 'texto', en: [840, 120], texto: 'apotema 18,6 cm', color: 'amarillo', desde: 'dieciocho'},
        ]},
        {en: 'alto', tipo: 'pildora', texto: 'Tu pirámide: casi 15 cm de alto', color: 'amarillo'},
        {en: 'arroz', tipo: 'figura', icono: 'fluent-emoji:cooked-rice', texto: 'Llénala de arroz: 3 veces', tamano: 220},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Noviembre de 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:gran-museo-egipcio', titulo: 'El Gran Museo Egipcio', pie: 'inaugurado el 1 de noviembre de 2025'},
        {en: 'cien', tipo: 'cifra', valor: '≈ 100 000', texto: 'objetos; por primera vez, el tesoro de Tutankamón completo', icono: 'fluent-emoji:crown'},
        {en: 'recordatorio', tipo: 'pildora', texto: 'Trabajadores, escribas y mucha matemática práctica', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Ahmes', sub: 'escriba, Egipto, hace ≈ 3500 años', pelo: 'calvo', ropa: 'tunica', colorRopa: '#F2EAD3', accesorio: 'rollo'},
      anio: '−1550',
      sub: 'El papiro Rhind',
      globos: [{quien: 'invitado', texto: '360 codos · 250 codos → seked = ?', en: 'cincuenta', hasta: 'tarea'}],
      bloques: [
        {en: 'rhind', tipo: 'tarjeta', titulo: 'PAPIRO RHIND', texto: 'Uno de los libros de matemáticas **más antiguos**: fracciones, áreas, graneros y seked.', icono: 'fluent-emoji:scroll', color: 'naranja'},
        {en: 'plano', tipo: 'pildora', texto: 'Escrito ≈ 1000 años después de la Gran Pirámide: no es su plano', color: 'amarillo', capa: true},
        {en: 'cincuenta', tipo: 'operacion', titulo: 'PROBLEMA 56', pasos: [{expr: 'base 360 codos · altura 250 codos', desde: 'base'}, {expr: '¿seked?', desde: 'seked#2', color: 'amarillo'}]},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: 'Una pirámide de base triangular: ¿cuántas caras, aristas y vértices tiene?',
      opciones: ['4 caras · 6 aristas · 4 vértices', '5 caras · 8 aristas · 5 vértices', '4 caras · 4 aristas · 4 vértices'],
      correcta: 0,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'Base + 3 caras = 4 · 3 + 3 aristas = 6 · 3 + cúspide = 4. Euler: 4 − 6 + 4 = 2.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Qué otro poliedro probaste con Euler?', color: 'amarillo'}],
    }),
    '13': cierre9({
      fondo: 'blueprint',
      ideas: ['Base cuadrada: 5 caras, 8 aristas, 5 vértices', 'El seked: una idea parecida a la tangente', 'Volumen = ⅓ · base · altura'],
      siguiente: '¿Qué hay en tu ADN?',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      fondo: 'blueprint',
      gancho: [{en: 0, tipo: 'foto', src: 'img:piramides-giza', titulo: '¿Sin transportador?'}],
      idea: [
        {en: 0, tipo: 'operacion', titulo: 'SEKED', pasos: [{expr: '1 codo = 7 palmos', desde: 'siete'}, {expr: 'seked = 5½ palmos', desde: 'cinco'}, {expr: 'tan θ = 7 ÷ 5,5 → 51,8°', desde: 'divides', color: 'amarillo'}]},
        {en: 'mismo', tipo: 'sello', texto: 'EL MISMO ÁNGULO QUE SE MIDE HOY', bien: true},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:package', texto: '¿Cuántas pirámides caben?', tamano: 320}],
      idea: [
        {en: 0, tipo: 'piezas', columnas: 3, items: [
          {texto: '1', desde: 'vez', icono: 'fluent-emoji:cooked-rice'},
          {texto: '2', desde: 'dos', icono: 'fluent-emoji:cooked-rice'},
          {texto: '3', desde: 'tres', icono: 'fluent-emoji:cooked-rice'},
        ]},
        {en: 'volumen', tipo: 'operacion', pasos: [{expr: 'V = ⅓ · base · altura', desde: 'volumen', color: 'amarillo'}, {expr: '≈ 2 600 000 m³', desde: 'millones'}]},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'PIRÁMIDES', tamano: 150}, {texto: 'SIN TRANSPORTADOR', color: 'blanco', tamano: 78}, {texto: 'la geometría egipcia', color: 'cian', tamano: 60}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:triangular-flag'},
  },
};
