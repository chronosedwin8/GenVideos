import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/balon-pentagonos-hexagonos/manifest.json';
import m1 from '../../../public/los-atemporales/balon-pentagonos-hexagonos/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/balon-pentagonos-hexagonos/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Por qué el balón de fútbol clásico combina pentágonos y hexágonos? · primaria 4.º–6.º · blueprint · cierre de temporada. */
const MATERIA = 'Matemáticas · 4.º a 6.º';

const poligono = (n: number, x: number, y: number, r: number, rot = -90, extra: Partial<ElementoDiagrama> = {}): ElementoDiagrama =>
  ({e: 'poli', cerrado: true, puntos: Array.from({length: n}, (_, k) => [x + r * Math.cos(((rot + (360 / n) * k) * Math.PI) / 180), y + r * Math.sin(((rot + (360 / n) * k) * Math.PI) / 180)] as [number, number]), ...extra}) as ElementoDiagrama;

/** Un pentágono rodeado de 5 hexágonos (una «flor» del balón). */
const flor = (cx = 500, cy = 300, r = 70, desde?: string): ElementoDiagrama[] => [
  poligono(5, cx, cy, r * 0.85, -90, {color: 'cian', relleno: true, grosor: 5}),
  ...[0, 1, 2, 3, 4].map((k) => {
    const a = ((-90 + 36 + 72 * k) * Math.PI) / 180;
    return poligono(6, cx + Math.cos(a) * r * 1.75, cy + Math.sin(a) * r * 1.75, r, (-90 + 36 + 72 * k) * 1 + 30, {color: 'blanco', grosor: 4, desde});
  }),
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'balon-pentagonos-hexagonos',
  id: 'Atemporales-Balon',
  ninos: true,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Balón',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [nino9('mateo', 'der', [{en: 'pelota', expresion: 'sorpresa', pose: 'senala'}], {expresion: 'feliz', pose: 'celebra'})],
      globos: [{quien: 'mateo', texto: '¿Por qué tiene dos figuras distintas?', en: 'manchas', hasta: 'pentagonos'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:balon-futbol', titulo: 'El balón clásico'},
        {en: 'pentagonos', tipo: 'comparar', izq: {titulo: 'NEGRAS', icono: 'fluent-emoji:black-large-square', color: 'turquesa', items: [{texto: '5 lados: **pentágonos**', desde: 'pentagonos'}]}, der: {titulo: 'BLANCAS', icono: 'fluent-emoji:white-large-square', color: 'naranja', desde: 'hexagonos', items: [{texto: '6 lados: **hexágonos**', desde: 'hexagonos'}]}},
        {en: 'pelota', tipo: 'titulo', lineas: [{texto: 'Solo hexágonos:', color: 'blanco', tamano: 100}, {texto: '¡NO hay pelota!', tamano: 140}]},
      ],
    },
    '02': presentacion9({
      l1: 'Los PENTÁGONOS',
      l2: 'del BALÓN',
      materia: MATERIA,
      nino: 'sofi',
      globo: {texto: '¿Cuántas caras tiene?', en: 'pregunta', hasta: 'contar'},
      extra: [{en: 'temporada', tipo: 'pildora', texto: '¡Último video de la temporada!', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'El poliedro',
      elenco: [profe9([{en: 'arista', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'POLIEDRO', texto: 'Un cuerpo 3D con **caras planas** que son polígonos.', icono: 'fluent-emoji:game-die', color: 'turquesa'},
        {en: 'dado', tipo: 'diagrama', titulo: 'El cubo (un dado)', elementos: [
          {e: 'poli', cerrado: true, puntos: [[320, 220], [620, 220], [620, 520], [320, 520]], color: 'blanco', grosor: 6},
          {e: 'poli', puntos: [[320, 220], [440, 120], [740, 120], [620, 220]], color: 'blanco', grosor: 6},
          {e: 'poli', puntos: [[740, 120], [740, 420], [620, 520]], color: 'blanco', grosor: 6},
          {e: 'poli', cerrado: true, relleno: true, puntos: [[320, 220], [620, 220], [620, 520], [320, 520]], color: 'cian', desde: 'cara'},
          {e: 'linea', de: [620, 220], a: [620, 520], color: 'amarillo', grosor: 12, desde: 'arista'},
          {e: 'circulo', c: [740, 120], r: 16, color: 'rojo', relleno: true, desde: 'vertice'},
        ]},
        {en: 'seis', tipo: 'operacion', pasos: [{expr: '6 caras', desde: 'seis'}, {expr: '12 aristas', desde: 'doce'}, {expr: '8 vértices', desde: 'ocho'}]},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Las dos figuras',
      elenco: [profe9([{en: 'panal', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Pentágono y hexágono', elementos: [
          poligono(5, 280, 300, 170, -90, {color: 'cian', grosor: 6}),
          {e: 'texto', en: [280, 540], texto: '5 lados · 108°', color: 'cian', desde: 'ciento'},
          poligono(6, 720, 300, 170, 0, {color: 'blanco', grosor: 6, desde: 'hexagono'}),
          {e: 'texto', en: [720, 540], texto: '6 lados · 120°', color: 'blanco', desde: 'veinte'},
        ]},
        {en: 'panal', tipo: 'operacion', titulo: 'El panal: 3 hexágonos', pasos: [{expr: '3 × 120° = 360° → plano', desde: 'trescientos'}]},
        {en: 'redondo', tipo: 'pildora', texto: 'Pero un balón no es plano: necesita doblarse', color: 'amarillo'},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'Los 12 grados',
      elenco: [profe9([{en: 'magia', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Una esquina del balón', pasos: [{expr: '108° + 120° + 120° = 348°', desde: 'sumemos'}, {expr: 'faltan 12°', desde: 'faltan', color: 'rojo'}]},
        {en: 'cierras', tipo: 'diagrama', titulo: 'Al cerrar el hueco, se levanta', elementos: flor(500, 300, 70)},
        {en: 'pelota', tipo: 'titulo', lineas: [{texto: 'Los pentágonos', color: 'blanco', tamano: 100}, {texto: 'DOBLAN el balón', tamano: 130}]},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Euler',
      elenco: [profe9([{en: 'magica', pose: 'senala'}, {en: 'increible', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Contemos el balón', items: [{texto: 'Pentágonos', valor: 12, color: 'turquesa'}, {texto: 'Hexágonos', valor: 20, color: 'naranja', desde: 'veinte'}, {texto: 'Caras', valor: 32, color: 'amarillo', desde: 'caras'}]},
        {en: 'noventa', tipo: 'operacion', pasos: [{expr: '90 aristas (costuras)', desde: 'noventa'}, {expr: '60 vértices', desde: 'sesenta'}]},
        {en: 'magica', tipo: 'operacion', titulo: 'La fórmula de Euler', pasos: [{expr: '32 − 90 + 60 = 2', desde: 'menos', color: 'amarillo'}, {expr: 'cubo: 6 − 12 + 8 = 2', desde: 'cubo'}]},
      ],
    },
    '07': {
      fondo: 'blueprint',
      plano: 'Error de Mateo',
      elenco: [profe9([{en: 'clases', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}, {en: 'doce', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'mateo', texto: '¡Treinta y cinco! No… ¿veintisiete?', en: 'perdio', hasta: 'clases'}],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Solo hexágonos: una alfombra plana', elementos: [0, 1, 2, 3].flatMap((c) => [0, 1, 2].map((f) => poligono(6, 230 + c * 150, 160 + f * 170 + (c % 2) * 85, 90, 0, {color: 'blanco'})))},
        {en: 'clases', tipo: 'tarjeta', titulo: 'EL TRUCO DE LA TIZA', texto: 'Marca cada cara con **tiza** y cuenta primero los **pentágonos**.', icono: 'fluent-emoji:pencil', color: 'turquesa'},
        {en: 'doce', tipo: 'cifra', valor: '¡12!', texto: 'pentágonos · luego, 20 hexágonos', icono: 'fluent-emoji:soccer-ball'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'MISIÓN · Balón de papel', en: 0.2},
      elenco: [profe9([{en: 'prueba', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'solita', expresion: 'sorpresa', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'sofi', texto: '¡Se levantó solita!', en: 'solita', hasta: 'tres'}],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'TRES PRUEBAS', numerada: true, items: [
          {texto: '3 hexágonos: quedan **planos**', desde: 'uno', icono: 'tabler:hexagon'},
          {texto: '1 pentágono + 2 hexágonos: **¡se levanta!**', desde: 'dos#2', icono: 'fluent-emoji:up-arrow'},
          {texto: '1 pentágono + 5 hexágonos: una **cúpula**', desde: 'tres', icono: 'fluent-emoji:classical-building'},
        ]},
        {en: 'cupula', tipo: 'diagrama', elementos: flor(500, 300, 70)},
        {en: 'papel', tipo: 'pildora', texto: '12 + 20 piezas = tu balón de papel', color: 'amarillo'},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Molécula C60',
      elenco: [profe9([{en: 'sesenta', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:fullereno-c60', titulo: 'Una molécula con forma de balón: C₆₀'},
        {en: 'sesenta', tipo: 'cifra', valor: '60 átomos', texto: 'de carbono, uno en cada vértice', icono: 'fluent-emoji:atom-symbol'},
        {en: 'nobel', tipo: 'cifra', valor: 'Nobel 1996', texto: 'de Química para sus descubridores', icono: 'fluent-emoji:1st-place-medal'},
        {en: 'doce', tipo: 'pildora', texto: 'Siempre hacen falta exactamente 12 pentágonos', color: 'amarillo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Mundial 2026', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'De 32 a 4 paneles', izq: {titulo: 'MÉXICO 1970', icono: 'fluent-emoji:soccer-ball', color: 'turquesa', items: [{texto: '**32 paneles** cosidos', desde: 'treinta'}, {texto: 'negro y blanco para la TV', desde: 'blanco'}]}, der: {titulo: 'MUNDIAL 2026', icono: 'fluent-emoji:trophy', color: 'naranja', desde: 'cuatro', items: [{texto: '**4 paneles**', desde: 'cuatro'}, {texto: 'un triángulo por los 3 países', desde: 'triangulo'}]}},
        {en: 'chip', tipo: 'figura', icono: 'tabler:cpu', texto: 'Un chip que mide cómo se mueve', tamano: 240},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Leonhard Euler', sub: 'siglo XVIII', pelo: 'peluca', ropa: 'levita', colorRopa: '#3A4A6A', accesorio: 'libro'},
      anio: '1750',
      sub: 'La fórmula de Euler',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¿Y nadie lo había visto antes?', en: 'sofi', hasta: 'griegos'}],
      bloques: [
        {en: 'relacion', tipo: 'titulo', lineas: [{texto: 'C − A + V', tamano: 170}, {texto: '= 2', color: 'blanco', tamano: 170}]},
        {en: 'arquimedes', tipo: 'tarjeta', titulo: 'ARQUÍMEDES', texto: 'Describió **13 sólidos** con dos o más tipos de polígonos. Uno tiene la forma del balón.', icono: 'fluent-emoji:classical-building', color: 'naranja'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: '¿Cuántos pentágonos tiene el balón clásico de fútbol?',
      opciones: ['20', '12', '32'],
      correcta: 1,
      en: 'cuantos',
      respuesta: 'respuesta',
      explica: '12 pentágonos + 20 hexágonos = 32 caras.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'sí', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'mateo', texto: '¡Veinte! No… ¡doce!', en: 'duda', hasta: 'segundos'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'RETO EXTRA', texto: 'Pirámide de base cuadrada: **5 − 8 + 5 = ?** ¿Te da 2?', icono: 'fluent-emoji:notebook', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['Poliedro: caras, aristas y vértices', 'Los pentágonos doblan la superficie: faltan 12°', 'Euler: caras − aristas + vértices = 2'],
      siguiente: '¡Nueva temporada muy pronto!',
      ninos: true,
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'sofi', lugar: 'izq2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'mateo', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
      ],
      proximo: 'temporada',
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'cifra', valor: '12', texto: 'pentágonos. Ni 11, ni 13.', icono: 'fluent-emoji:soccer-ball'}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: flor(500, 300, 75)},
        {en: 'treinta', tipo: 'operacion', pasos: [{expr: '32 caras · 90 aristas · 60 vértices', desde: 'treinta'}, {expr: '32 − 90 + 60 = 2', desde: 'menos', color: 'amarillo'}]},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'comparar', izq: {titulo: 'PANAL', icono: 'fluent-emoji:honeybee', color: 'naranja', items: [{texto: 'plano', desde: 0}]}, der: {titulo: 'BALÓN', icono: 'fluent-emoji:soccer-ball', color: 'turquesa', items: [{texto: 'redondo', desde: 0}]}}],
      idea: [
        {en: 0, tipo: 'operacion', pasos: [{expr: '120 + 120 + 120 = 360° → plano', desde: 'tres'}, {expr: '108 + 120 + 120 = 348°', desde: 'cuarenta'}]},
        {en: 'faltan', tipo: 'cifra', valor: '12°', texto: 'que convierten un piso en un balón', icono: 'fluent-emoji:soccer-ball'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿POR QUÉ', tamano: 120}, {texto: 'PENTÁGONOS?', color: 'blanco', tamano: 120}, {texto: 'la geometría del balón', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:soccer-ball'},
    insignia: 'PARA NIÑOS',
  },
};
