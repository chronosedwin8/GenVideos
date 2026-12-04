import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/resistencia-condensador-transistor/manifest.json';
import m1 from '../../../public/los-atemporales/resistencia-condensador-transistor/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/resistencia-condensador-transistor/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* Resistencia, condensador y transistor · bachillerato 9.º–11.º · blueprint. Ley de Ohm: V = I · R. */
const MATERIA = 'Electrónica · 9.º a 11.º';

const zigzag = (x: number, y: number, ancho: number, desde?: string): ElementoDiagrama => ({
  e: 'poli',
  puntos: [[x, y], ...Array.from({length: 7}, (_, i) => [x + ((i + 1) * ancho) / 8, y + (i % 2 === 0 ? -40 : 40)] as [number, number]), [x + ancho, y]],
  color: 'amarillo',
  grosor: 6,
  desde,
});

/** Símbolos de los tres componentes. */
const simbolos = (o: {r?: string; c?: string; t?: string} = {}): ElementoDiagrama[] => [
  {e: 'linea', de: [40, 200], a: [100, 200], color: 'blanco', grosor: 5, desde: o.r},
  zigzag(100, 200, 180, o.r),
  {e: 'linea', de: [280, 200], a: [330, 200], color: 'blanco', grosor: 5, desde: o.r},
  {e: 'texto', en: [190, 300], texto: 'RESISTENCIA (Ω)', color: 'amarillo', desde: o.r},
  {e: 'linea', de: [380, 200], a: [480, 200], color: 'blanco', grosor: 5, desde: o.c},
  {e: 'linea', de: [480, 130], a: [480, 270], color: 'cian', grosor: 8, desde: o.c},
  {e: 'linea', de: [520, 130], a: [520, 270], color: 'cian', grosor: 8, desde: o.c},
  {e: 'linea', de: [520, 200], a: [620, 200], color: 'blanco', grosor: 5, desde: o.c},
  {e: 'texto', en: [500, 330], texto: 'CONDENSADOR (F)', color: 'cian', desde: o.c},
  {e: 'circulo', c: [820, 200], r: 90, color: 'verde', grosor: 5, desde: o.t},
  {e: 'linea', de: [690, 200], a: [790, 200], color: 'blanco', grosor: 5, desde: o.t},
  {e: 'linea', de: [790, 140], a: [790, 260], color: 'verde', grosor: 7, desde: o.t},
  {e: 'linea', de: [790, 170], a: [870, 110], color: 'blanco', grosor: 5, desde: o.t},
  {e: 'linea', de: [790, 230], a: [870, 290], flecha: true, color: 'blanco', grosor: 5, desde: o.t},
  {e: 'texto', en: [820, 340], texto: 'TRANSISTOR', color: 'verde', desde: o.t},
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'resistencia-condensador-transistor',
  id: 'Atemporales-Componentes',
  ninos: false,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Tres componentes',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:protoboard', titulo: 'Una tarjeta llena de piezas diminutas'},
        {en: 'laberinto', tipo: 'titulo', lineas: [{texto: '¿Un laberinto', color: 'blanco', tamano: 110}, {texto: 'IMPOSIBLE?', tamano: 160}]},
        {en: 'tres', tipo: 'diagrama', titulo: 'Tres piezas en todas partes', elementos: simbolos({r: 'resistencia', c: 'condensador', t: 'transistor'})},
      ],
    },
    '02': presentacion9({
      l1: 'Resistencia, condensador',
      l2: 'y TRANSISTOR',
      materia: MATERIA,
      tamano2: 120,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: calcula tu primera resistencia', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'La resistencia',
      elenco: [profe9([{en: 'ohmios', pose: 'senala'}, {en: 'calor', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El freno de la corriente', elementos: [
          {e: 'linea', de: [60, 300], a: [300, 300], color: 'cian', grosor: 14},
          {e: 'poli', puntos: [[300, 300], [400, 300]], color: 'cian', grosor: 4},
          {e: 'linea', de: [400, 300], a: [640, 300], color: 'cian', grosor: 14},
          {e: 'texto', en: [350, 240], texto: 'manguera apretada', color: 'amarillo'},
          zigzag(100, 470, 300, 'resistencia#2'),
          {e: 'texto', en: [250, 560], texto: 'se mide en ohmios (Ω)', color: 'amarillo', desde: 'ohmios'},
        ]},
        {en: 'ley', tipo: 'operacion', titulo: 'LEY DE OHM', pasos: [{expr: 'V = I · R', desde: 'voltaje', color: 'amarillo'}]},
        {en: 'colores', tipo: 'foto', src: 'img:resistencias', titulo: 'Rayitas de colores: un código de números'},
        {en: 'calor', tipo: 'pildora', texto: 'Parte de la energía se vuelve calor: tostadora, plancha, ducha', color: 'naranja'},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Para qué sirve frenar',
      elenco: [profe9([{en: 'potenciometro', pose: 'senala'}, {en: 'habilidades', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'TRES TRABAJOS', numerada: true, items: [
          {texto: '**Proteger**: el LED no se quema', desde: 'proteger', icono: 'fluent-emoji:shield'},
          {texto: '**Controlar**: el potenciómetro del volumen', desde: 'controlar', icono: 'fluent-emoji:control-knobs'},
          {texto: '**Calentar** a propósito', desde: 'calor', icono: 'fluent-emoji:fire'},
        ]},
        {en: 'millones', tipo: 'pildora', texto: 'De pocos ohmios a millones de ohmios', color: 'amarillo'},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'El condensador',
      elenco: [profe9([{en: 'tanque', pose: 'senala'}, {en: 'cuidado', expresion: 'preocupado', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Dos placas y un aislante', elementos: [
          {e: 'linea', de: [420, 120], a: [420, 480], color: 'cian', grosor: 12},
          {e: 'linea', de: [580, 120], a: [580, 480], color: 'cian', grosor: 12},
          {e: 'texto', en: [500, 540], texto: 'aislante', color: 'blanco'},
          ...[160, 240, 320, 400].map((y) => ({e: 'texto', en: [380, y], texto: '+', tam: 44, color: 'rojo', desde: 'positivas'} as ElementoDiagrama)),
          ...[160, 240, 320, 400].map((y) => ({e: 'texto', en: [620, y], texto: '−', tam: 44, color: 'cian', desde: 'negativas'} as ElementoDiagrama)),
          ...[180, 300, 420].map((y) => ({e: 'linea', de: [440, y], a: [560, y], flecha: true, color: 'amarillo', grosor: 3, desde: 'campo'} as ElementoDiagrama)),
        ]},
        {en: 'faradios', tipo: 'tarjeta', titulo: 'FARADIOS (F)', texto: 'Un faradio es enorme: casi siempre verás **µF** o **nF**.', icono: 'fluent-emoji:high-voltage', color: 'turquesa'},
        {en: 'cuidado', tipo: 'sello', texto: '⚠ NUNCA ABRAS UN TELEVISOR NI UN MICROONDAS'},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Para qué sirve un condensador',
      elenco: [profe9([{en: 'pantalla', expresion: 'sorpresa', pose: 'senala'}, {en: 'guantes', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'piezas', columnas: 3, items: [
          {texto: 'Soltar de golpe', sub: 'el flash', desde: 'golpe', icono: 'fluent-emoji:camera-with-flash'},
          {texto: 'Suavizar', sub: 'los cargadores', desde: 'suavizar', icono: 'fluent-emoji:electric-plug'},
          {texto: 'Sentir tu dedo', sub: 'la pantalla táctil', desde: 'pantalla', icono: 'fluent-emoji:mobile-phone'},
        ]},
        {en: 'cuadricula', tipo: 'diagrama', titulo: 'Debajo del vidrio', elementos: [
          ...[150, 250, 350, 450].map((y) => ({e: 'linea', de: [200, y], a: [800, y], color: 'cian', grosor: 3} as ElementoDiagrama)),
          ...[260, 380, 500, 620, 740].map((x) => ({e: 'linea', de: [x, 100], a: [x, 500], color: 'cian', grosor: 3} as ElementoDiagrama)),
          {e: 'circulo', c: [500, 250], r: 50, color: 'amarillo', grosor: 6, relleno: true, desde: 'tocas'},
          {e: 'icono', en: [560, 330], icono: 'fluent-emoji:backhand-index-pointing-up', tam: 120, desde: 'tocas'},
        ]},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'parecen', pose: 'senala'}, {en: 'olvidan', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'sello', texto: '✗ «EL CONDENSADOR ES UNA PILA PEQUEÑA»'},
        {en: 'parecen', tipo: 'comparar', izq: {titulo: 'PILA', icono: 'fluent-emoji:battery', color: 'naranja', items: [{texto: 'energía **química**', desde: 'quimicas'}, {texto: 'horas o días, voltaje casi constante', desde: 'despacio'}]}, der: {titulo: 'CONDENSADOR', icono: 'fluent-emoji:high-voltage', color: 'turquesa', desde: 'campo', items: [{texto: '**campo eléctrico**', desde: 'campo'}, {texto: 'segundos o milésimas', desde: 'segundos'}]}},
      ],
    },
    '08': {
      fondo: 'blueprint',
      plano: 'El LED que se apaga despacio',
      elenco: [profe9([{en: 'desconectas', expresion: 'sorpresa', pose: 'senala'}, {en: 'temporizadores', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: '9 V · 470 Ω · LED · 1000 µF', elementos: [
          {e: 'poli', puntos: [[150, 450], [150, 150], [350, 150]], color: 'blanco', grosor: 5},
          zigzag(350, 150, 160),
          {e: 'poli', puntos: [[510, 150], [700, 150], [700, 450], [150, 450]], color: 'blanco', grosor: 5},
          {e: 'texto', en: [430, 90], texto: '470 Ω', color: 'amarillo'},
          {e: 'texto', en: [90, 300], texto: '9 V', color: 'blanco'},
          {e: 'poli', cerrado: true, puntos: [[670, 260], [730, 260], [700, 320]], color: 'rojo', grosor: 5},
          {e: 'texto', en: [780, 300], texto: 'LED', color: 'rojo', ancla: 'start'},
          {e: 'poli', puntos: [[700, 200], [880, 200], [880, 280]], color: 'blanco', grosor: 4, desde: 'paralelo'},
          {e: 'linea', de: [840, 285], a: [920, 285], color: 'cian', grosor: 7, desde: 'paralelo'},
          {e: 'linea', de: [840, 310], a: [920, 310], color: 'cian', grosor: 7, desde: 'paralelo'},
          {e: 'poli', puntos: [[880, 315], [880, 400], [700, 400]], color: 'blanco', grosor: 4, desde: 'paralelo'},
          {e: 'texto', en: [880, 470], texto: '1000 µF', color: 'cian', desde: 'paralelo'},
        ]},
        {en: 'desconectas', tipo: 'pildora', texto: 'Desconectas la pila… y el LED se apaga poco a poco', color: 'amarillo'},
        {en: 'ejemplo', tipo: 'operacion', pasos: [{expr: '10 000 Ω × 100 µF = 1 s', desde: 'ejemplo', color: 'amarillo'}]},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'El transistor',
      elenco: [profe9([{en: 'llave', pose: 'senala'}, {en: 'fabrica', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Tres patas', elementos: simbolos({t: 'transistor'}).slice(9)},
        {en: 'llave', tipo: 'tarjeta', titulo: 'UNA LLAVE CON PALANQUITA', texto: 'Una **corriente pequeña** controla una **corriente grande**.', icono: 'fluent-emoji:potable-water', color: 'verde'},
        {en: 'interruptor', tipo: 'comparar', izq: {titulo: 'INTERRUPTOR', icono: 'tabler:toggle-right', color: 'turquesa', items: [{texto: 'encendido o apagado: **1 o 0**', desde: 'cero'}]}, der: {titulo: 'AMPLIFICADOR', icono: 'fluent-emoji:loudspeaker', color: 'naranja', desde: 'amplificador', items: [{texto: 'micrófono → altavoz', desde: 'microfono'}]}},
        {en: 'fabrica', tipo: 'pildora', texto: 'No fabrica energía: controla la de la fuente', color: 'amarillo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Finales de 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:oblea-silicio', titulo: 'Una oblea de silicio llena de chips'},
        {en: 'nanometro', tipo: 'cifra', valor: '2 nm', texto: 'TSMC: producción en volumen · 1 nm = una millonésima de milímetro', icono: 'fluent-emoji:microscope'},
        {en: 'nanohojas', tipo: 'tarjeta', titulo: 'NANOHOJAS', texto: 'La compuerta **rodea el canal** por todos lados: más control, menos energía.', icono: 'fluent-emoji:sandwich', color: 'violeta'},
        {en: 'doscientos', tipo: 'cifra', valor: '> 200 000 millones', texto: 'de transistores en un solo chip de IA', icono: 'fluent-emoji:robot'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'John Bardeen', sub: 'Laboratorios Bell, 1947', pelo: 'calvo', ropa: 'traje', colorRopa: '#3A4A5A', gafas: false, accesorio: 'ninguno'},
      anio: '1947',
      sub: 'El primer transistor',
      globos: [{quien: 'tempo', texto: 'Mis tatarabuelos funcionaban con tubos de vacío.', en: 'tubos', hasta: 'diciembre#2'}],
      bloques: [
        {en: 'tubos', tipo: 'foto', src: 'img:rele', titulo: 'Antes: piezas grandes y calientes'},
        {en: 'diciembre#2', tipo: 'piezas', titulo: 'LABORATORIOS BELL', columnas: 3, items: [
          {texto: 'John Bardeen', desde: 'bardeen', icono: 'fluent-emoji:man-scientist'},
          {texto: 'Walter Brattain', desde: 'brattain', icono: 'fluent-emoji:man-scientist'},
          {texto: 'William Shockley', desde: 'shockley', icono: 'fluent-emoji:man-scientist'},
        ]},
        {en: 'nobel', tipo: 'cifra', valor: 'Nobel 1956', texto: 'de Física para los tres', icono: 'fluent-emoji:1st-place-medal'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: 'LED rojo con pila de 9 V. El LED necesita 2 V y 0,02 A. ¿Qué resistencia?',
      opciones: ['350 Ω', '4,5 Ω', '0,35 Ω'],
      correcta: 0,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'R = (9 − 2) ÷ 0,02 = 350 Ω → usas la siguiente más alta: 470 Ω.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Lo calculaste bien? Cuéntamelo', color: 'amarillo'}],
    }),
    '13': cierre9({
      fondo: 'blueprint',
      ideas: ['Resistencia: frena, protege y calienta (V = I · R)', 'Condensador: guarda y suelta energía muy rápido', 'Transistor: interruptor y amplificador'],
      siguiente: 'La geometría de las pirámides',
      ninos: false,
      proximo: 'antes',
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:mobile-phone', texto: '¿Cómo sabe dónde tocaste?', tamano: 340}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: [
          ...[150, 250, 350, 450].map((y) => ({e: 'linea', de: [200, y], a: [800, y], color: 'cian', grosor: 3} as ElementoDiagrama)),
          ...[260, 380, 500, 620, 740].map((x) => ({e: 'linea', de: [x, 100], a: [x, 500], color: 'cian', grosor: 3} as ElementoDiagrama)),
          {e: 'circulo', c: [500, 250], r: 50, color: 'amarillo', grosor: 6, relleno: true, desde: 'tocas'},
        ]},
        {en: 'guantes', tipo: 'sello', texto: 'CON GUANTES GRUESOS NO FUNCIONA'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      fondo: 'blueprint',
      gancho: [{en: 0, tipo: 'foto', src: 'img:oblea-silicio', titulo: 'Miles de millones de transistores'}],
      idea: [
        {en: 0, tipo: 'tarjeta', titulo: 'UNA LLAVE CON PALANQUITA', texto: 'Una corriente **pequeña** controla una **grande**.', icono: 'fluent-emoji:potable-water', color: 'verde'},
        {en: 'interruptor', tipo: 'titulo', lineas: [{texto: '1 o 0', tamano: 220}]},
        {en: 'doscientos', tipo: 'cifra', valor: '> 200 000 millones', texto: 'en un chip de IA', icono: 'fluent-emoji:robot'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'LAS 3 PIEZAS', tamano: 120}, {texto: 'DE TODO', color: 'blanco', tamano: 140}, {texto: 'el idioma de la electrónica', color: 'cian', tamano: 56}],
    personaje: 'tempo',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'tabler:cpu'},
  },
};
