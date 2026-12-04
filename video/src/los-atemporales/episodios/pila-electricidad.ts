import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/pila-electricidad/manifest.json';
import m1 from '../../../public/los-atemporales/pila-electricidad/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/pila-electricidad/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿De dónde sale la electricidad de una pila? · bachillerato 8.º–11.º · blueprint. */
const MATERIA = 'Electrónica · 8.º a 11.º';

/** Corte de una pila AA (lienzo 1000×600). */
const corte = (o: {capas?: string; electrones?: string} = {}): ElementoDiagrama[] => [
  {e: 'poli', cerrado: true, puntos: [[150, 200], [820, 200], [820, 400], [150, 400]], color: 'blanco', grosor: 6},
  {e: 'poli', cerrado: true, puntos: [[820, 260], [860, 260], [860, 340], [820, 340]], color: 'blanco', grosor: 5},
  {e: 'texto', en: [890, 300], texto: '+', tam: 60, color: 'rojo'},
  {e: 'texto', en: [110, 300], texto: '−', tam: 60, color: 'cian'},
  {e: 'poli', cerrado: true, puntos: [[180, 230], [790, 230], [790, 370], [180, 370]], color: 'naranja', grosor: 4, desde: o.capas},
  {e: 'poli', cerrado: true, puntos: [[230, 270], [740, 270], [740, 330], [230, 330]], color: 'cian', grosor: 4, punteado: true, desde: o.capas},
  {e: 'poli', cerrado: true, puntos: [[250, 285], [720, 285], [720, 315], [250, 315]], color: 'blanco', grosor: 4, relleno: true, desde: o.capas},
  {e: 'texto', en: [480, 170], texto: 'dióxido de manganeso (cátodo)', color: 'naranja', desde: o.capas},
  {e: 'texto', en: [480, 440], texto: 'polvo de cinc (ánodo) · separador · electrolito', color: 'cian', desde: o.capas},
  {e: 'cota', de: [150, 520], a: [860, 520], texto: 'L 50,5 mm', separa: 0},
  {e: 'linea', de: [140, 330], a: [40, 470], flecha: true, color: 'cian', grosor: 5, desde: o.electrones},
  {e: 'texto', en: [150, 560], texto: 'e⁻ por el cable', color: 'cian', desde: o.electrones},
];

/** Dos tanques: altura = voltaje. */
const tanques = (o: {corriente?: string; res?: string} = {}): ElementoDiagrama[] => [
  {e: 'poli', cerrado: true, puntos: [[100, 80], [260, 80], [260, 300], [100, 300]], color: 'blanco', grosor: 5, relleno: true},
  {e: 'poli', cerrado: true, puntos: [[700, 360], [880, 360], [880, 560], [700, 560]], color: 'blanco', grosor: 5, relleno: true},
  {e: 'poli', puntos: [[260, 280], [560, 280], [560, 540], [700, 540]], color: 'cian', grosor: 10},
  {e: 'poli', puntos: [[260, 280], [560, 280], [560, 540], [700, 540]], color: 'naranja', grosor: 3, desde: o.res},
  {e: 'cota', de: [960, 80], a: [960, 360], texto: 'voltaje', separa: 0},
  {e: 'linea', de: [520, 380], a: [520, 500], flecha: true, color: 'amarillo', grosor: 6, desde: o.corriente},
  {e: 'texto', en: [500, 440], texto: 'corriente', color: 'amarillo', ancla: 'end', desde: o.corriente},
  {e: 'texto', en: [560, 230], texto: 'tubo delgado = resistencia', color: 'naranja', desde: o.res},
];

/** Celdas en serie: n celdas de 1,5 V. */
const serie = (n: number, total: string, desde?: string): ElementoDiagrama[] => [
  ...Array.from({length: n}, (_, i) => ({e: 'poli', cerrado: true, puntos: [[120 + i * 130, 220], [220 + i * 130, 220], [220 + i * 130, 380], [120 + i * 130, 380]], color: 'blanco', grosor: 5, desde} as ElementoDiagrama)),
  ...Array.from({length: n}, (_, i) => ({e: 'texto', en: [170 + i * 130, 300], texto: '1,5 V', tam: 28, color: 'cian', desde} as ElementoDiagrama)),
  {e: 'cota', de: [120, 460], a: [220 + (n - 1) * 130, 460], texto: total, separa: 0},
];

/** Curva de descarga 1,5 V → 0,9 V. */
const descarga: ElementoDiagrama[] = [
  {e: 'linea', de: [100, 520], a: [920, 520], color: 'blanco', grosor: 3},
  {e: 'linea', de: [100, 520], a: [100, 80], color: 'blanco', grosor: 3},
  {e: 'texto', en: [520, 575], texto: 'tiempo de uso →', color: 'blanco'},
  {e: 'texto', en: [60, 120], texto: '1,5 V', color: 'cian', ancla: 'end'},
  {e: 'poli', puntos: [[100, 120], [250, 170], [450, 210], [650, 260], [780, 330], [880, 440]], color: 'cian', grosor: 6},
  {e: 'linea', de: [100, 440], a: [920, 440], color: 'rojo', punteado: true, grosor: 3, desde: 'cero'},
  {e: 'texto', en: [60, 440], texto: '0,9 V', color: 'rojo', ancla: 'end', desde: 'cero'},
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'pila-electricidad',
  id: 'Atemporales-Pila',
  ninos: false,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'La pila',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:battery', texto: 'El control dejó de funcionar…', tamano: 300},
        {en: 'cables', tipo: 'foto', src: 'img:portapilas', titulo: 'Sin cables, sin pared… y enciende durante meses'},
        {en: 'gasta', tipo: 'titulo', lineas: [{texto: '¿Qué se', color: 'blanco', tamano: 130}, {texto: 'GASTÓ?', tamano: 200}]},
      ],
    },
    '02': presentacion9({
      l1: '¿De dónde sale la electricidad',
      l2: 'de una PILA?',
      materia: MATERIA,
      tamano2: 130,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto con pilas al revés', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'Corte de una pila AA',
      elenco: [profe9([{en: 'separador', pose: 'senala'}, {en: 'cable', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Pila alcalina AA', elementos: corte({capas: 'cinc', electrones: 'cable'})},
        {en: 'quiere', tipo: 'comparar', izq: {titulo: 'CINC', icono: 'fluent-emoji:outbox-tray', color: 'turquesa', items: [{texto: 'quiere **soltar** electrones', desde: 'soltarlos'}]}, der: {titulo: 'DIÓXIDO DE MANGANESO', icono: 'fluent-emoji:inbox-tray', color: 'naranja', desde: 'recibirlos', items: [{texto: 'quiere **recibirlos**', desde: 'recibirlos'}]}},
        {en: 'afuera', tipo: 'sello', texto: 'SOLO PUEDEN PASAR POR AFUERA', bien: true},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Oxidación y reducción',
      elenco: [profe9([{en: 'iones', pose: 'senala'}, {en: 'guardada', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El circuito', elementos: [
          {e: 'poli', cerrado: true, puntos: [[200, 340], [800, 340], [800, 540], [200, 540]], color: 'blanco', grosor: 5},
          {e: 'texto', en: [330, 440], texto: 'OXIDACIÓN (−)', color: 'cian', desde: 'oxida'},
          {e: 'texto', en: [670, 440], texto: 'REDUCCIÓN (+)', color: 'naranja', desde: 'reduce'},
          {e: 'poli', puntos: [[260, 340], [260, 120], [740, 120], [740, 340]], color: 'blanco', grosor: 5, desde: 'cable'},
          {e: 'circulo', c: [500, 120], r: 40, color: 'amarillo', grosor: 5, desde: 'bombilla'},
          {e: 'linea', de: [320, 90], a: [440, 90], flecha: true, color: 'cian', grosor: 5, desde: 'viajan'},
          {e: 'texto', en: [380, 60], texto: 'e⁻', color: 'cian', desde: 'viajan'},
          {e: 'linea', de: [640, 500], a: [360, 500], flecha: true, punteado: true, color: 'amarillo', grosor: 4, desde: 'iones'},
          {e: 'texto', en: [500, 580], texto: 'iones por dentro', color: 'amarillo', desde: 'iones'},
        ]},
        {en: 'guardada', tipo: 'pildora', texto: 'Sin cable, la reacción casi se detiene: una pila guardada dura años', color: 'amarillo'},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'El voltaje',
      elenco: [profe9([{en: 'tanques', pose: 'senala'}, {en: 'tamano', expresion: 'sorpresa', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Diferencia de altura = voltaje', elementos: tanques({corriente: 'corriente', res: 'resistencia'})},
        {en: 'tamano', tipo: 'comparar', izq: {titulo: 'PILA AA', icono: 'fluent-emoji:battery', color: 'turquesa', items: [{texto: '**1,5 V**', desde: 'tamano'}]}, der: {titulo: 'PILA D', icono: 'fluent-emoji:battery', color: 'naranja', desde: 'grande', items: [{texto: '**1,5 V**', desde: 'grande'}, {texto: 'más material: dura más', desde: 'dura'}]}},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Celdas en serie',
      elenco: [profe9([{en: 'seis', expresion: 'sorpresa', pose: 'senala'}, {en: 'control', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:battery', texto: 'Batería de 9 V', tamano: 260},
        {en: 'seis', tipo: 'diagrama', titulo: 'Adentro: 6 celdas en serie', elementos: serie(6, '6 × 1,5 V = 9 V', 'seis')},
        {en: 'control', tipo: 'diagrama', titulo: 'Tu control remoto', elementos: serie(2, '2 × 1,5 V = 3 V', 'control')},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'collar', pose: 'senala'}, {en: 'reaccion', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'sello', texto: '✗ «UN TANQUE DE ELECTRICIDAD»'},
        {en: 'collar', tipo: 'diagrama', titulo: 'El collar de cuentas', elementos: [
          {e: 'circulo', c: [500, 300], r: 220, color: 'blanco', grosor: 4},
          ...Array.from({length: 16}, (_, i) => ({e: 'circulo', c: [500 + 220 * Math.cos((i * Math.PI) / 8), 300 + 220 * Math.sin((i * Math.PI) / 8)], r: 16, color: 'cian', relleno: true} as ElementoDiagrama)),
          {e: 'icono', en: [500, 300], icono: 'fluent-emoji:battery', tam: 120, desde: 'empuja'},
          {e: 'arco', c: [500, 300], r: 280, de: 120, a: 60, color: 'amarillo', grosor: 5, desde: 'gire'},
        ]},
        {en: 'energia', tipo: 'tarjeta', titulo: 'LO QUE SE GASTA', texto: 'La **energía química**: el cinc se oxida hasta que ya no puede reaccionar.', icono: 'fluent-emoji:test-tube', color: 'naranja'},
        {en: 'reaccion', tipo: 'sello', texto: '✓ NO SE ACABAN LOS ELECTRONES: SE ACABA LA REACCIÓN', bien: true},
      ],
    },
    '08': {
      fondo: 'blueprint',
      plano: 'La descarga',
      elenco: [profe9([{en: 'truco', expresion: 'pensando', pose: 'piensa'}, {en: 'basura', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Voltaje mientras se usa', elementos: descarga},
        {en: 'truco', tipo: 'tarjeta', titulo: '¿POR QUÉ REVIVE UN POQUITO?', texto: 'Al descansar, los químicos se **reacomodan** cerca de los electrodos. Dura poco.', icono: 'fluent-emoji:sleeping-face', color: 'violeta'},
        {en: 'basura', tipo: 'pildora', texto: '♻️ Las pilas usadas van a un punto de recolección', color: 'verde'},
      ],
    },
    '09': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · La pila de limón', en: 0.2},
      elenco: [profe9([{en: 'serie', pose: 'senala'}, {en: 'volta', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'MATERIALES', columnas: 3, items: [
          {texto: '3 limones', desde: 'limones', icono: 'fluent-emoji:lemon'},
          {texto: '3 clavos galvanizados', sub: '(cinc)', desde: 'clavos', icono: 'fluent-emoji:nut-and-bolt'},
          {texto: '3 alambres de cobre', desde: 'cobre', icono: 'fluent-emoji:link'},
        ]},
        {en: 'multimetro', tipo: 'foto', src: 'img:limones-pila', titulo: 'Cada limón: casi 1 V'},
        {en: 'serie', tipo: 'operacion', pasos: [{expr: '0,9 V + 0,9 V + 0,9 V', desde: 'serie'}, {expr: '≈ 2,7 V → LED rojo', desde: 'dos', color: 'rojo'}]},
        {en: 'comas', tipo: 'pildora', texto: 'No te comas los limones después', color: 'amarillo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025–2026', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:salt', texto: 'Una batería con un elemento de la sal', tamano: 260},
        {en: 'litio', tipo: 'foto', src: 'img:salar-uyuni', titulo: 'Salar de Uyuni (Bolivia)', pie: 'Argentina, Bolivia y Chile: gran parte del litio del mundo'},
        {en: 'abril', tipo: 'tarjeta', titulo: 'CATL · ABRIL DE 2025', texto: 'Baterías de **ion de sodio** para carros; a comienzos de 2026 llegan a autos de pasajeros.', icono: 'fluent-emoji:automobile', color: 'turquesa'},
        {en: 'principio', tipo: 'pildora', texto: 'Mismo principio: 2 materiales + electrolito + electrones por afuera', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Alessandro Volta', sub: 'Italia, 1800', pelo: 'canoso', ropa: 'levita', colorRopa: '#2E4A3A', accesorio: 'ninguno'},
      anio: '1800',
      sub: 'La primera pila',
      globos: [{quien: 'invitado', texto: 'cinc + cobre + salmuera = ⚡', en: 'apilo', hasta: 'carta'}],
      bloques: [
        {en: 'galvani', tipo: 'comparar', izq: {titulo: 'GALVANI', icono: 'fluent-emoji:frog', color: 'verde', items: [{texto: 'la electricidad viene **del animal**', desde: 'animal'}]}, der: {titulo: 'VOLTA', icono: 'fluent-emoji:nut-and-bolt', color: 'amarillo', desde: 'acuerdo', items: [{texto: 'viene **de los dos metales**', desde: 'metales'}]}},
        {en: 'apilo', tipo: 'foto', src: 'img:pila-volta', titulo: 'Una pila de Volta: discos de cinc y cobre'},
        {en: 'voltio', tipo: 'cifra', valor: '1 V', texto: 'la unidad del voltaje se llama voltio en su honor', icono: 'fluent-emoji:high-voltage'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: 'Dos pilas AA de 1,5 V, en serie y bien puestas. ¿Qué voltaje recibe el control?',
      opciones: ['1,5 V', '3 V', '0,75 V'],
      correcta: 1,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'En serie, los voltajes se suman: 1,5 V + 1,5 V = 3 V.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [
        {en: 'reves', tipo: 'operacion', pasos: [{expr: 'Una al revés: 1,5 V − 1,5 V = 0 V', desde: 'restan', color: 'rojo'}]},
        {en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Te pasó alguna vez? Cuéntamelo', color: 'amarillo'},
      ],
    }),
    '13': cierre9({
      fondo: 'blueprint',
      ideas: ['Pila = reacción de oxidación y reducción', 'Voltaje = la presión que empuja', 'Se descarga porque se gastan los reactivos'],
      siguiente: '¿Cómo medir la altura de un árbol sin treparlo?',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      fondo: 'blueprint',
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '¿Qué se', color: 'blanco', tamano: 150}, {texto: 'GASTA?', tamano: 210}]}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: corte({capas: 'cinc', electrones: 'cable'})},
        {en: 'empuja', tipo: 'sello', texto: 'LA PILA SOLO EMPUJA'},
        {en: 'gasta', tipo: 'tarjeta', titulo: 'LO QUE SE GASTA', texto: 'El **cinc**: cuando se acaba la reacción, deja de empujar.', icono: 'fluent-emoji:test-tube', color: 'naranja'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'foto', src: 'img:limones-pila', titulo: '3 limones = 1 pila'}],
      idea: [
        {en: 0, tipo: 'piezas', columnas: 1, items: [
          {texto: 'Clavo galvanizado (cinc)', desde: 'clavo', icono: 'fluent-emoji:nut-and-bolt'},
          {texto: 'Alambre de cobre', desde: 'cobre', icono: 'fluent-emoji:link'},
          {texto: 'Jugo = electrolito', desde: 'jugo', icono: 'fluent-emoji:lemon'},
        ]},
        {en: 'serie', tipo: 'cifra', valor: '≈ 2,7 V', texto: 'tres limones en serie: suficiente para un LED rojo', icono: 'fluent-emoji:light-bulb'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿QUÉ HAY', tamano: 130}, {texto: 'DENTRO?', color: 'blanco', tamano: 160}, {texto: 'la química de una pila', color: 'cian', tamano: 56}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:battery'},
  },
};
