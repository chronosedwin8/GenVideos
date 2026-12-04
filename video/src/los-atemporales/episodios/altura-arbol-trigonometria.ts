import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/altura-arbol-trigonometria/manifest.json';
import m1 from '../../../public/los-atemporales/altura-arbol-trigonometria/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/altura-arbol-trigonometria/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo medir la altura de un árbol sin treparlo? · bachillerato 9.º–11.º · blueprint. tan 35° = 0,700; tan 40° = 0,839. */
const MATERIA = 'Trigonometría · 9.º a 11.º';

/** Triángulo observador–árbol (lienzo 1000×600). */
const triangulo = (o: {lados?: string; angulo?: string; nombres?: string; numeros?: boolean; ojos?: string} = {}): ElementoDiagrama[] => [
  {e: 'linea', de: [60, 540], a: [960, 540], color: 'blanco', grosor: 3},
  {e: 'linea', de: [820, 540], a: [820, 80], color: 'verde', grosor: 14},
  {e: 'circulo', c: [820, 110], r: 70, color: 'verde', grosor: 5},
  {e: 'icono', en: [160, 470], icono: 'fluent-emoji:person-standing', tam: 130},
  {e: 'linea', de: [170, 430], a: [820, 430], color: 'cian', grosor: 4, punteado: true, desde: o.lados},
  {e: 'linea', de: [170, 430], a: [820, 80], color: 'amarillo', grosor: 5, desde: o.lados},
  {e: 'poli', puntos: [[790, 430], [790, 400], [820, 400]], color: 'blanco', grosor: 3, desde: o.lados},
  {e: 'arco', c: [170, 430], r: 110, de: 0, a: 28, color: 'amarillo', grosor: 4, texto: o.numeros ? '35°' : 'θ', desde: o.angulo},
  {e: 'texto', en: [500, 470], texto: o.numeros ? 'd = 20 m' : 'cateto adyacente (d)', color: 'cian', desde: o.nombres},
  {e: 'texto', en: [900, 260], texto: o.numeros ? 'h = ?' : 'opuesto (h)', color: 'verde', desde: o.nombres},
  {e: 'texto', en: [440, 220], texto: o.numeros ? 'línea de mirada' : 'hipotenusa (mirada)', color: 'amarillo', desde: o.nombres},
  ...(o.ojos ? [{e: 'cota', de: [60, 540], a: [60, 430], texto: '1,5 m', separa: 0, desde: o.ojos} as ElementoDiagrama] : []),
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'altura-arbol-trigonometria',
  id: 'Atemporales-Arbol',
  ninos: false,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Altura de un árbol',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:ceiba', titulo: '¿Cuánto mide?'},
        {en: 'imposible', tipo: 'titulo', lineas: [{texto: '¿Imposible?', color: 'blanco', tamano: 130}, {texto: 'TRIGONOMETRÍA', tamano: 150}]},
        {en: 'angulo', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Un ángulo', desde: 'angulo', icono: 'fluent-emoji:triangular-ruler'},
          {texto: 'Una distancia', desde: 'distancia', icono: 'fluent-emoji:straight-ruler'},
          {texto: 'Una tecla', desde: 'tecla', icono: 'fluent-emoji:abacus'},
        ]},
      ],
    },
    '02': presentacion9({
      l1: 'Mide un ÁRBOL',
      l2: 'sin treparlo',
      materia: MATERIA,
      extra: [{en: 'tangente', tipo: 'pildora', texto: 'Una sola razón: la TANGENTE', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'El triángulo escondido',
      elenco: [profe9([{en: 'rectangulo', pose: 'senala'}, {en: 'altura#2', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Tú, el suelo y el árbol', elementos: triangulo({lados: 'mirada', nombres: 'opuesto'})},
        {en: 'medir', tipo: 'pildora', texto: 'Mides d en el suelo · h no la puedes medir directo', color: 'amarillo'},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'El ángulo de elevación',
      elenco: [profe9([{en: 'acercas', pose: 'senala'}, {en: 'piensalo', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Ángulo de elevación θ', elementos: triangulo({angulo: 'elevacion'})},
        {en: 'acercas', tipo: 'comparar', izq: {titulo: 'TE ACERCAS', icono: 'fluent-emoji:up-arrow', color: 'verde', items: [{texto: 'θ **crece**', desde: 'crece'}]}, der: {titulo: 'TE ALEJAS', icono: 'fluent-emoji:down-arrow', color: 'naranja', desde: 'alejas', items: [{texto: 'θ **disminuye**', desde: 'pequeno'}]}},
        {en: 'piensalo', tipo: 'pildora', texto: '¿Qué lado conviene conocer? Piénsalo', color: 'amarillo'},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'La tangente',
      elenco: [profe9([{en: 'semejantes', pose: 'senala'}, {en: 'formula', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'TANGENTE', pasos: [
          {expr: 'tan θ = opuesto / adyacente', desde: 'tangente#2'},
          {expr: 'tan θ = h / d', desde: 'altura'},
          {expr: 'h = d · tan θ', desde: 'despejamos', color: 'amarillo'},
        ]},
        {en: 'semejantes', tipo: 'diagrama', titulo: 'Mismo ángulo, misma razón h/d', elementos: [
          {e: 'poli', cerrado: true, puntos: [[80, 520], [300, 520], [300, 400]], color: 'cian', grosor: 4},
          {e: 'poli', cerrado: true, puntos: [[340, 520], [620, 520], [620, 367]], color: 'cian', grosor: 4},
          {e: 'poli', cerrado: true, puntos: [[660, 520], [960, 520], [960, 356]], color: 'cian', grosor: 4},
          {e: 'texto', en: [500, 200], texto: 'triángulos semejantes', color: 'amarillo', tam: 44},
        ]},
        {en: 'hipotenusa', tipo: 'pildora', texto: 'Ni seno ni coseno: no conocemos la hipotenusa', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Ejemplo completo',
      elenco: [profe9([{en: 'detalle', expresion: 'pensando', pose: 'piensa'}, {en: 'quince', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'd = 20 m · θ = 35°', elementos: triangulo({numeros: true, ojos: 'ojos'})},
        {en: 'multiplicamos', tipo: 'operacion', pasos: [
          {expr: '20 · tan 35° = 20 · 0,700', desde: 'multiplicamos'},
          {expr: '= 14,0 m', desde: 'catorce'},
          {expr: '14,0 + 1,5 = 15,5 m', desde: 'sumarlos', color: 'amarillo'},
        ]},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'radianes', expresion: 'preocupado', pose: 'senala'}, {en: 'revisamos', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'La calculadora', izq: {titulo: 'MODO RAD', icono: 'fluent-emoji:cross-mark', color: 'rojo', items: [{texto: 'árbol de **11 m** ✗', desde: 'once'}]}, der: {titulo: 'MODO DEG', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'revisamos', items: [{texto: 'árbol de **15,5 m** ✓', desde: 'revisamos'}]}},
        {en: 'segundo', tipo: 'sello', texto: '✗ OLVIDAR LA ALTURA DE LOS OJOS'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Tu clinómetro', en: 0.2},
      elenco: [profe9([{en: 'ojo', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'MATERIALES', columnas: 4, items: [
          {texto: 'Transportador', desde: 'transportador', icono: 'fluent-emoji:triangular-ruler'},
          {texto: 'Pajita', desde: 'pajita', icono: 'fluent-emoji:cup-with-straw'},
          {texto: 'Hilo', desde: 'hilo', icono: 'fluent-emoji:thread'},
          {texto: 'Tuerca', desde: 'tuerca', icono: 'fluent-emoji:nut-and-bolt'},
        ]},
        {en: 'mira', tipo: 'foto', src: 'img:clinometro', titulo: 'Un clinómetro'},
        {en: 'ojo', tipo: 'operacion', pasos: [{expr: 'lectura del hilo: 55°', desde: 'marca'}, {expr: 'θ = 90° − 55° = 35°', desde: 'treinta', color: 'amarillo'}]},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Dos trucos',
      elenco: [profe9([{en: 'calculadora', expresion: 'feliz', pose: 'celebra'}, {en: 'sol', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'TRUCO 1 · 45°', pasos: [{expr: 'tan 45° = 1', desde: 'uno'}, {expr: 'h = d + ojos', desde: 'distancia', color: 'amarillo'}]},
        {en: 'sol', tipo: 'diagrama', titulo: 'TRUCO 2 · Las sombras', elementos: [
          {e: 'linea', de: [40, 520], a: [960, 520], color: 'blanco', grosor: 3},
          {e: 'linea', de: [120, 520], a: [120, 420], color: 'amarillo', grosor: 8, desde: 'palo'},
          {e: 'cota', de: [120, 560], a: [200, 560], texto: '0,8 m', separa: 0, desde: 'ochenta'},
          {e: 'linea', de: [460, 520], a: [460, 120], color: 'verde', grosor: 12, desde: 'arbol'},
          {e: 'linea', de: [460, 120], a: [940, 520], color: 'amarillo', punteado: true, desde: 'doce'},
          {e: 'cota', de: [460, 560], a: [940, 560], texto: '12 m', separa: 0, desde: 'doce'},
          {e: 'texto', en: [700, 200], texto: 'h = 12 / 0,8 = 15 m', color: 'cian', tam: 44, desde: 'quince'},
        ]},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Amazonía', en: 0.2},
      elenco: [tempo9('izq', [{en: 'lidar', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '88,5 m', texto: 'angelim vermelho, Amazonía brasileña', icono: 'fluent-emoji:deciduous-tree'},
        {en: 'lidar', tipo: 'tarjeta', titulo: 'LIDAR', texto: 'Pulsos de **láser** desde un avión: el tiempo de ida y vuelta da la altura de cada copa.', icono: 'fluent-emoji:airplane', color: 'turquesa'},
        {en: 'diecinueve', tipo: 'pildora', texto: 'Detectado en 2019 · confirmado en el terreno después', color: 'amarillo', capa: true},
        {en: 'palma', tipo: 'foto', src: 'img:palma-cera', titulo: 'Palma de cera del Quindío', pie: 'puede pasar de 50 m'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Tales de Mileto', sub: 'Grecia, siglo VI a. C.', pelo: 'canoso', barba: 'larga', ropa: 'tunica', colorRopa: '#E8E0C8', accesorio: 'baston'},
      anio: '−600',
      sub: 'La sombra de la pirámide',
      globos: [{quien: 'invitado', texto: 'sombra = bastón → sombra = pirámide', en: 'clavo', hasta: 'siglos'}],
      bloques: [
        {en: 'tradicion', tipo: 'foto', src: 'img:piramides-giza', titulo: 'La Gran Pirámide', pie: 'según la tradición'},
        {en: 'clavo', tipo: 'diagrama', titulo: 'Sombra = altura', elementos: [
          {e: 'linea', de: [40, 520], a: [960, 520], color: 'blanco', grosor: 3},
          {e: 'poli', cerrado: true, puntos: [[200, 520], [380, 220], [560, 520]], color: 'amarillo', grosor: 5},
          {e: 'linea', de: [760, 520], a: [760, 420], color: 'blanco', grosor: 6},
          {e: 'cota', de: [760, 560], a: [860, 560], texto: 'sombra = bastón', separa: 0},
          {e: 'arco', c: [860, 520], r: 70, de: 135, a: 180, texto: '45°', color: 'cian'},
        ]},
        {en: 'hiparco', tipo: 'tarjeta', titulo: 'HIPARCO', texto: 'Hizo la primera **tabla** con razones de los triángulos: el padre de la trigonometría.', icono: 'fluent-emoji:scroll', color: 'violeta'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: 'd = 30 m · θ = 40° · ojos = 1,5 m · tan 40° ≈ 0,839. ¿Cuánto mide el edificio?',
      opciones: ['25,2 m', '26,7 m', '37,3 m'],
      correcta: 1,
      en: 'reto',
      respuesta: 'respuesta',
      explica: '30 · 0,839 = 25,2 → + 1,5 = 26,7 m. A olvidó los ojos; C dividió.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Qué árbol o edificio vas a medir?', color: 'amarillo'}],
    }),
    '13': cierre9({
      fondo: 'blueprint',
      ideas: ['Mirada + suelo + árbol = triángulo rectángulo', 'h = d · tan θ + altura de los ojos', 'Calculadora en grados (DEG)'],
      siguiente: 'Pi: el número más famoso',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      fondo: 'blueprint',
      gancho: [{en: 0, tipo: 'foto', src: 'img:ceiba', titulo: '¿15 metros sin subirte?'}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: triangulo({angulo: 'angulo', nombres: 'angulo', numeros: true})},
        {en: 'veinte#2', tipo: 'operacion', pasos: [{expr: '20 · 0,7 = 14 m', desde: 'veinte#2'}, {expr: '14 + 1,5 = 15,5 m', desde: 'sumale', color: 'amarillo'}]},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      fondo: 'blueprint',
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '45°', tamano: 300}, {texto: 'sin calculadora', color: 'blanco', tamano: 90}]}],
      idea: [
        {en: 0, tipo: 'operacion', pasos: [{expr: 'tan 45° = 1', desde: 'tangente'}, {expr: 'altura = distancia', desde: 'igual'}, {expr: '+ tus ojos', desde: 'ojos', color: 'amarillo'}]},
        {en: 'tales', tipo: 'foto', src: 'img:piramides-giza', titulo: 'Así midió Tales la Gran Pirámide', pie: 'según la tradición'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'MIDE UN ÁRBOL', tamano: 110}, {texto: 'SIN TREPARLO', color: 'blanco', tamano: 120}, {texto: 'h = d · tan θ', color: 'cian', tamano: 64}],
    personaje: 'profe',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:deciduous-tree'},
  },
};
