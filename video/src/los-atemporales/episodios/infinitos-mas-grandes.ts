import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/infinitos-mas-grandes/manifest.json';
import m1 from '../../../public/los-atemporales/infinitos-mas-grandes/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/infinitos-mas-grandes/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Existen infinitos más grandes que otros? · bachillerato 10.º–11.º. Cita de Hilbert (1926) es real y famosa. */
const MATERIA = 'Matemáticas · 10.º y 11.º';

/** Tabla de fracciones recorrida en zigzag. */
const zigzag: ElementoDiagrama[] = [
  ...[1, 2, 3, 4].flatMap((p) => [1, 2, 3, 4].map((q) => ({e: 'texto', en: [200 + (q - 1) * 180, 110 + (p - 1) * 120], texto: `${p}/${q}`, tam: 44, color: 'blanco'} as ElementoDiagrama))),
  {e: 'poli', puntos: [[200, 110], [380, 110], [200, 230], [200, 350], [380, 230], [560, 110], [740, 110], [560, 230], [380, 350], [200, 470]], color: 'amarillo', grosor: 4, desde: 'zigzag'},
];

/** Argumento diagonal: cada cifra en su propia posición. */
const FILAS = ['5139', '2740', '8816', '0332'];
const NUEVO = '6823';
const diagonal: ElementoDiagrama[] = [
  ...FILAS.flatMap((f, i) => [
    {e: 'texto', en: [400, 110 + i * 100], texto: '0,', tam: 52, color: 'blanco'} as ElementoDiagrama,
    ...f.split('').map((d, j) => ({e: 'texto', en: [470 + j * 70, 110 + i * 100], texto: d, tam: 52, color: 'blanco'} as ElementoDiagrama)),
    {e: 'texto', en: [470 + 4 * 70, 110 + i * 100], texto: '…', tam: 52, color: 'blanco'} as ElementoDiagrama,
    {e: 'circulo', c: [470 + i * 70, 100 + i * 100], r: 30, color: 'amarillo', grosor: 4, desde: ['primera', 'segunda', 'tercera', 'tercera'][i]} as ElementoDiagrama,
  ]),
  {e: 'texto', en: [400, 530], texto: '0,', tam: 52, color: 'cian', desde: 'forma'},
  ...NUEVO.split('').map((d, j) => ({e: 'texto', en: [470 + j * 70, 530], texto: d, tam: 52, color: 'cian', desde: 'forma'} as ElementoDiagrama)),
  {e: 'texto', en: [800, 530], texto: '¡no está!', tam: 40, color: 'rojo', desde: 'lista#3'},
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'infinitos-mas-grandes',
  id: 'Atemporales-Infinitos',
  ninos: false,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'noche',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'NATURALES', icono: 'fluent-emoji:input-numbers', color: 'turquesa', items: [{texto: '1, 2, 3, 4…', desde: 'naturales'}]}, der: {titulo: 'PARES', icono: 'fluent-emoji:input-numbers', color: 'amarillo', desde: 'pares', items: [{texto: '2, 4, 6, 8…', desde: 'pares'}]}},
        {en: 'misma', tipo: 'sello', texto: 'LA MISMA CANTIDAD', bien: true},
        {en: 'grandes', tipo: 'titulo', lineas: [{texto: 'Infinitos', color: 'blanco', tamano: 120}, {texto: 'MÁS GRANDES', tamano: 160}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Hay infinitos',
      l2: 'MÁS GRANDES?',
      materia: MATERIA,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto con fracciones', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'aula',
      elenco: [profe9([{en: 'sillas', pose: 'senala'}, {en: 'infinito#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: '¿Más estudiantes o más sillas?', izq: {titulo: 'ESTUDIANTES', icono: 'fluent-emoji:student', color: 'turquesa', items: [{texto: 'cada uno se sienta…', desde: 'siente'}]}, der: {titulo: 'SILLAS', icono: 'fluent-emoji:chair', color: 'naranja', desde: 'sillas', items: [{texto: '…sin que sobre ninguna', desde: 'sobra'}]}},
        {en: 'correspondencia', tipo: 'tarjeta', titulo: 'CORRESPONDENCIA UNO A UNO', texto: 'Emparejar sin contar: funciona **incluso con el infinito**.', icono: 'fluent-emoji:handshake', color: 'violeta'},
      ],
    },
    '04': {
      fondo: 'pizarra',
      elenco: [profe9([{en: 'doble', pose: 'senala'}, {en: 'galileo', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'pizarra', titulo: 'CADA NÚMERO CON SU DOBLE', lineas: [
          {texto: '1 ↔ 2', desde: 'uno'},
          {texto: '2 ↔ 4', desde: 'cuatro'},
          {texto: '3 ↔ 6', desde: 'seis'},
          {texto: 'n ↔ 2n', desde: 'general', color: 'amarillo'},
        ]},
        {en: 'galileo', tipo: 'tarjeta', titulo: 'GALILEO · 1638', texto: 'Notó algo así con los **cuadrados perfectos**… y concluyó que comparar infinitos no tenía sentido.', icono: 'fluent-emoji:telescope', color: 'naranja'},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'administrador', pose: 'senala'}, {en: 'todos', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:pasillo-hotel', titulo: 'El hotel infinito de Hilbert', pie: 'todas las habitaciones ocupadas'},
        {en: 'viajero', tipo: 'operacion', titulo: 'LLEGA 1 VIAJERO', pasos: [{expr: 'habitación n → n + 1', desde: 'siguiente'}, {expr: 'la 1 queda libre', desde: 'libre', color: 'amarillo'}]},
        {en: 'bus', tipo: 'operacion', titulo: 'LLEGA UN BUS INFINITO', pasos: [{expr: 'habitación n → 2n', desde: 'doble'}, {expr: 'quedan libres las impares', desde: 'impares', color: 'amarillo'}]},
      ],
    },
    '06': {
      fondo: 'pizarra',
      elenco: [profe9([{en: 'zigzag', pose: 'senala'}, {en: 'alef', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Cantor: todas las fracciones en fila', elementos: zigzag},
        {en: 'alef', tipo: 'titulo', lineas: [{texto: 'ℵ₀', tamano: 260}, {texto: 'numerable', color: 'blanco', tamano: 90}]},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'reglas', pose: 'senala'}, {en: 'tamano', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'sello', texto: '✗ «HAY LA MITAD DE PARES»'},
        {en: 'diez', tipo: 'pildora', texto: 'Del 1 al 10 sí: 5 pares. Con el infinito, las reglas finitas fallan', color: 'amarillo'},
        {en: 'tamano', tipo: 'tarjeta', titulo: 'EL INFINITO NO ES UN NÚMERO', texto: 'No está en la recta: es **un tamaño**.', icono: 'fluent-emoji:infinity', color: 'violeta'},
      ],
    },
    '08': {
      fondo: 'noche',
      elenco: [profe9([{en: 'supongamos', expresion: 'pensando', pose: 'piensa'}, {en: 'contar', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El argumento diagonal', elementos: diagonal},
        {en: 'contar', tipo: 'sello', texto: 'LOS REALES NO SE PUEDEN CONTAR'},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'escalera', pose: 'senala'}, {en: 'profundas', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'UNA ESCALERA SIN FIN', items: [
          {texto: 'Naturales, pares, fracciones: **ℵ₀**', desde: 'subconjuntos', icono: 'fluent-emoji:input-numbers'},
          {texto: 'Reales: **más grande**', desde: 'reales', icono: 'fluent-emoji:up-arrow'},
          {texto: 'Y otro, y otro…', desde: 'otro', icono: 'fluent-emoji:infinity'},
        ]},
        {en: 'abierta', tipo: 'tarjeta', titulo: '¿HAY ALGO EN MEDIO?', texto: 'Con las reglas usuales, **no se puede responder** ni con sí ni con no.', icono: 'fluent-emoji:red-question-mark', color: 'rojo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'CARDINALES GRANDES', texto: 'Infinitos **enormes** que se siguen estudiando.', icono: 'fluent-emoji:infinity', color: 'violeta'},
        {en: 'aguilera', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Juan Aguilera', desde: 'aguilera', icono: 'fluent-emoji:man-teacher'},
          {texto: 'Joan Bagaria', desde: 'bagaria', icono: 'fluent-emoji:man-teacher'},
          {texto: 'Philipp Lücke', desde: 'lucke', icono: 'fluent-emoji:man-teacher'},
        ]},
        {en: 'exigentes', tipo: 'comparar', izq: {titulo: '«EXIGENTES»', icono: 'fluent-emoji:infinity', color: 'turquesa', items: [{texto: 'tipo nuevo', desde: 'exigentes'}]}, der: {titulo: '«ULTRAEXIGENTES»', icono: 'fluent-emoji:infinity', color: 'naranja', desde: 'ultraexigentes', items: [{texto: 'tipo nuevo', desde: 'ultraexigentes'}]}},
        {en: 'discutiendo', tipo: 'pildora', texto: 'Quanta Magazine, junio 2025 · todavía en discusión', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Georg Cantor', sub: 'Alemania, 1874–1891', pelo: 'corto', colorPelo: '#3A3A3A', barba: 'larga', ropa: 'levita', colorRopa: '#2A2A2A', accesorio: 'libro'},
      anio: '1874',
      sub: 'El paraíso de Cantor',
      globos: [{quien: 'invitado', texto: 'ℵ₀ < c < …', en: 'publico', hasta: 'rechazaron'}],
      bloques: [
        {en: 'rechazaron', tipo: 'tarjeta', titulo: 'RECHAZO', texto: 'Muchos matemáticos de su época **rechazaron** sus ideas. Cantor sufrió mucho.', icono: 'fluent-emoji:cross-mark', color: 'rojo'},
        {en: 'hilbert', tipo: 'tarjeta', titulo: 'DAVID HILBERT · 1926', texto: '«Nadie podrá expulsarnos del paraíso que Cantor creó para nosotros».', icono: 'fluent-emoji:speech-balloon', color: 'violeta'},
        {en: 'bases', tipo: 'pildora', texto: 'La teoría de conjuntos: una base de la matemática moderna', color: 'amarillo'},
      ],
    }),
    '12': reto9({
      pregunta: '¿Hay más fracciones entre 0 y 1 que números naturales?',
      opciones: ['Sí, muchísimas más', 'No, es el mismo tamaño de infinito', 'Hay menos fracciones'],
      correcta: 1,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'El zigzag de Cantor las pone todas en una lista: son numerables.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [
        {en: 'trampa', tipo: 'pildora', texto: 'Trampa: los decimales entre 0 y 1 SÍ son más (diagonal)', color: 'amarillo'},
        {en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Qué te sorprendió más?', color: 'amarillo', abajo: true},
      ],
    }),
    '13': cierre9({
      ideas: ['Comparar infinitos = emparejar uno a uno', 'Naturales, pares y fracciones: el mismo tamaño', 'Los reales: un infinito más grande (diagonal)'],
      siguiente: 'Seno y coseno: sonido, olas y matemáticas',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'foto', src: 'img:pasillo-hotel', titulo: 'Infinitas habitaciones, todas ocupadas'}],
      idea: [
        {en: 0, tipo: 'operacion', titulo: '1 VIAJERO', pasos: [{expr: 'n → n + 1', desde: 'siguiente'}, {expr: 'la 1 queda libre', desde: 'libre', color: 'amarillo'}]},
        {en: 'bus', tipo: 'operacion', titulo: 'UN BUS INFINITO', pasos: [{expr: 'n → 2n', desde: 'doble'}, {expr: 'libres las impares', desde: 'impares', color: 'amarillo'}]},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '¿Naturales', color: 'blanco', tamano: 120}, {texto: 'o PARES?', tamano: 160}]}],
      idea: [
        {en: 0, tipo: 'pizarra', lineas: [{texto: '1 ↔ 2', desde: 'uno'}, {texto: '2 ↔ 4', desde: 'cuatro'}, {texto: '3 ↔ 6', desde: 'seis'}]},
        {en: 'misma', tipo: 'sello', texto: 'LA MISMA CANTIDAD', bien: true},
        {en: 'reales', tipo: 'pildora', texto: 'Pero los reales: un infinito más grande', color: 'amarillo'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '∞ > ∞', tamano: 220}, {texto: '¿ES POSIBLE?', color: 'blanco', tamano: 110}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:infinity'},
  },
};
