import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/tangram-7-piezas/manifest.json';
import m1 from '../../../public/los-atemporales/tangram-7-piezas/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/tangram-7-piezas/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Qué puedes construir con solo 7 piezas? El tangram · primaria 4.º–6.º · blueprint.
 * Partición del cuadrado 4×4 (áreas: 4, 4, 2, 1, 1, 2, 2 = 16), verificada a mano. */
const MATERIA = 'Matemáticas · 4.º a 6.º';
type Pt = [number, number];
const PIEZAS: {nombre: string; pts: Pt[]; color: string}[] = [
  {nombre: 'grande 1', pts: [[0, 0], [4, 0], [2, 2]], color: 'rojo'},
  {nombre: 'grande 2', pts: [[0, 0], [2, 2], [0, 4]], color: 'naranja'},
  {nombre: 'mediano', pts: [[4, 2], [4, 4], [2, 4]], color: 'amarillo'},
  {nombre: 'pequeño 1', pts: [[4, 0], [4, 2], [3, 1]], color: 'verde'},
  {nombre: 'pequeño 2', pts: [[1, 3], [2, 2], [3, 3]], color: 'verde'},
  {nombre: 'cuadrado', pts: [[2, 2], [3, 1], [4, 2], [3, 3]], color: 'cian'},
  {nombre: 'romboide', pts: [[0, 4], [1, 3], [3, 3], [2, 4]], color: 'blanco'},
];
const tangram = (x = 300, y = 100, u = 100, desdes: (string | undefined)[] = [], relleno = true): ElementoDiagrama[] =>
  PIEZAS.map((p, i) => ({e: 'poli', cerrado: true, relleno, puntos: p.pts.map(([a, b]) => [x + a * u, y + b * u] as Pt), color: p.color, grosor: 5, desde: desdes[i]}) as ElementoDiagrama);

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'tangram-7-piezas',
  id: 'Atemporales-Tangram',
  ninos: true,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Tangram',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [nino9('sofi', 'izq', [{en: 'gato', expresion: 'feliz', pose: 'celebra'}], {expresion: 'sorpresa', pose: 'senala'})],
      globos: [{quien: 'sofi', texto: '¡Un gato! ¡Ahora un barco!', en: 'gato', hasta: 'cientos'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:tangram-madera', titulo: 'Siete piezas, solo siete'},
        {en: 'cientos', tipo: 'piezas', columnas: 4, items: [
          {texto: 'Gato', desde: 'cientos', icono: 'fluent-emoji:cat'},
          {texto: 'Barco', desde: 'cientos', icono: 'fluent-emoji:sailboat'},
          {texto: 'Conejo', desde: 'cientos', icono: 'fluent-emoji:rabbit'},
          {texto: 'Casa', desde: 'cientos', icono: 'fluent-emoji:house'},
        ]},
        {en: 'tangram', tipo: 'titulo', lineas: [{texto: 'El desafío del', color: 'blanco', tamano: 100}, {texto: 'TANGRAM', tamano: 180}]},
      ],
    },
    '02': presentacion9({
      l1: 'El desafío del',
      l2: 'TANGRAM',
      materia: MATERIA,
      nino: 'mateo',
      globo: {texto: '¡Yo quiero hacer un dinosaurio!', en: 'dinosaurio', hasta: 'reto'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un RETO de tamaños', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'Las 7 piezas',
      elenco: [profe9([{en: 'reglas', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Todas salen de un cuadrado', elementos: [
          {e: 'poli', cerrado: true, puntos: [[300, 100], [700, 100], [700, 500], [300, 500]], color: 'blanco', grosor: 6},
          ...tangram(300, 100, 100, ['grandes', 'grandes', 'mediano', 'pequenos', 'pequenos', 'cuadrado', 'romboide']),
          {e: 'cota', de: [300, 540], a: [700, 540], texto: '4 u'},
        ]},
        {en: 'reglas', tipo: 'lista', titulo: 'LAS REGLAS', numerada: true, items: [
          {texto: 'Usa **las 7 piezas**', desde: 'uno', icono: 'fluent-emoji:keycap-7'},
          {texto: 'Sin **encimarlas**', desde: 'dos#2', icono: 'fluent-emoji:prohibited'},
          {texto: 'Todas **planas** en la mesa', desde: 'tres', icono: 'fluent-emoji:straight-ruler'},
        ]},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Polígonos',
      elenco: [profe9([{en: 'romboide', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Triángulo rectángulo isósceles', elementos: [
          {e: 'poli', cerrado: true, puntos: [[250, 500], [750, 500], [250, 100]], color: 'cian', grosor: 6},
          {e: 'poli', puntos: [[250, 450], [300, 450], [300, 500]], color: 'amarillo', grosor: 4, desde: 'recto'},
          {e: 'texto', en: [345, 430], texto: '90°', color: 'amarillo', desde: 'recto'},
          {e: 'arco', c: [750, 500], r: 90, de: 141, a: 180, texto: '45°', color: 'blanco', desde: 'cuarenta'},
          {e: 'arco', c: [250, 100], r: 90, de: 270, a: 309, texto: '45°', color: 'blanco', desde: 'cuarenta'},
        ]},
        {en: 'romboide', tipo: 'diagrama', titulo: 'El romboide: ¡no es un rectángulo!', elementos: [
          {e: 'poli', cerrado: true, puntos: [[200, 450], [400, 150], [800, 150], [600, 450]], color: 'blanco', grosor: 6},
          {e: 'linea', de: [400, 120], a: [800, 120], color: 'cian', punteado: true, desde: 'paralelos'},
          {e: 'linea', de: [200, 480], a: [600, 480], color: 'cian', punteado: true, desde: 'paralelos'},
          {e: 'texto', en: [500, 560], texto: 'lados de enfrente paralelos', color: 'cian', desde: 'paralelos'},
        ]},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'Áreas',
      elenco: [profe9([{en: 'grande', pose: 'senala'}, {en: 'piensalo', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LA UNIDAD', texto: 'El **triángulo pequeño** será nuestra baldosa.', icono: 'fluent-emoji:triangular-ruler', color: 'verde'},
        {en: 'cuadrado', tipo: 'barras', titulo: '¿Cuántos triángulos pequeños caben?', items: [{texto: 'Cuadrado', valor: 2, color: 'turquesa'}, {texto: 'Romboide', valor: 2, color: 'violeta', desde: 'romboide'}, {texto: 'Triángulo mediano', valor: 2, color: 'amarillo', desde: 'mediano'}, {texto: 'Triángulo grande', valor: 4, color: 'rojo', desde: 'grande'}]},
        {en: 'dieciseis', tipo: 'cifra', valor: '16', texto: 'triángulos pequeños en todo el tangram', icono: 'fluent-emoji:puzzle-piece'},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Transformaciones',
      elenco: [profe9([{en: 'secreto', expresion: 'sorpresa', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'MOVER, GIRAR Y VOLTEAR', columnas: 3, items: [
          {texto: 'Traslación', sub: 'deslizar', desde: 'traslacion', icono: 'fluent-emoji:right-arrow'},
          {texto: 'Rotación', sub: 'girar', desde: 'rotacion', icono: 'fluent-emoji:clockwise-vertical-arrows'},
          {texto: 'Reflexión', sub: 'voltear (espejo)', desde: 'reflexion', icono: 'fluent-emoji:left-right-arrow'},
        ]},
        {en: 'secreto', tipo: 'diagrama', titulo: 'El romboide cambia al voltearlo', elementos: [
          {e: 'poli', cerrado: true, relleno: true, puntos: [[80, 450], [230, 200], [430, 200], [280, 450]], color: 'blanco'},
          {e: 'linea', de: [500, 120], a: [500, 520], color: 'amarillo', punteado: true},
          {e: 'poli', cerrado: true, relleno: true, puntos: [[920, 450], [770, 200], [570, 200], [720, 450]], color: 'cian', desde: 'voltearlo'},
          {e: 'texto', en: [500, 580], texto: 'espejo', color: 'amarillo'},
        ]},
      ],
    },
    '07': {
      fondo: 'blueprint',
      plano: 'Error de Mateo',
      elenco: [profe9([{en: 'clase', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}, {en: 'dieciseis', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡El gato es más grande que el cuadrado!', en: 'dijo', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: '¿El gato es más grande?', elementos: [
          ...tangram(80, 160, 70),
          {e: 'icono', en: [740, 300], icono: 'fluent-emoji:cat', tam: 260},
        ]},
        {en: 'dieciseis', tipo: 'operacion', pasos: [{expr: 'gato = 16 · cuadrado = 16', desde: 'dieciseis', nota: '¡misma área!'}]},
        {en: 'contorno', tipo: 'pildora', texto: 'Cambia la forma y el contorno; el área NO', color: 'amarillo'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'MISIÓN · Haz tu tangram', en: 0.2},
      elenco: [profe9([{en: 'diagonal', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'siete', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¡Ya tengo mis siete piezas!', en: 'pinta', hasta: 'plantilla'}],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'CON UNA HOJA CUADRADA', columnas: 3, items: [
          {texto: 'Corta por la diagonal', desde: 'diagonal', icono: 'fluent-emoji:scissors'},
          {texto: 'Una mitad: 2 triángulos grandes', desde: 'mitad', icono: 'fluent-emoji:triangular-ruler'},
          {texto: 'La otra: las 5 piezas restantes', desde: 'otro', icono: 'fluent-emoji:puzzle-piece'},
        ]},
        {en: 'pinta', tipo: 'diagrama', elementos: tangram(300, 120, 95)},
        {en: 'adulto', tipo: 'pildora', texto: 'Pídele ayuda a un adulto con las tijeras', color: 'amarillo', capa: true},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Figuras',
      elenco: [profe9([{en: 'simetria', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'dragon', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'mateo', texto: '¡Me salió un dragón!', en: 'dragon', hasta: 'equivocadas'}],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'A CONSTRUIR', columnas: 4, items: [
          {texto: 'Casa', desde: 'casa', icono: 'fluent-emoji:house'},
          {texto: 'Flecha', desde: 'flecha', icono: 'fluent-emoji:up-arrow'},
          {texto: 'Barco', desde: 'barco', icono: 'fluent-emoji:sailboat'},
          {texto: 'Pez', desde: 'pez', icono: 'fluent-emoji:fish'},
        ]},
        {en: 'simetria', tipo: 'diagrama', titulo: 'Eje de simetría', elementos: [
          {e: 'poli', cerrado: true, puntos: [[300, 260], [500, 80], [700, 260]], color: 'rojo', grosor: 6},
          {e: 'poli', cerrado: true, puntos: [[340, 260], [660, 260], [660, 540], [340, 540]], color: 'blanco', grosor: 6},
          {e: 'linea', de: [500, 40], a: [500, 580], color: 'amarillo', punteado: true, grosor: 5, desde: 'linea'},
        ]},
        {en: 'equivocadas', tipo: 'tarjeta', titulo: 'NO HAY FIGURAS EQUIVOCADAS', texto: 'Si inventas una con las 7 piezas, **¡es tuya!** Ponle nombre.', icono: 'fluent-emoji:dragon', color: 'verde'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '≈ 3 segundos', texto: 'récord mundial del cubo de Rubik · niño de 11 años · febrero de 2025', icono: 'fluent-emoji:stopwatch'},
        {en: 'espacial', tipo: 'tarjeta', titulo: 'RAZONAMIENTO ESPACIAL', texto: 'Imaginar en tu cabeza cómo se **mueven y encajan** las formas.', icono: 'fluent-emoji:brain', color: 'violeta'},
        {en: 'arquitectos', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Arquitectos', desde: 'arquitectos', icono: 'fluent-emoji:building-construction'},
          {texto: 'Pilotos', desde: 'pilotos', icono: 'fluent-emoji:airplane'},
          {texto: 'Videojuegos', desde: 'videojuegos', icono: 'fluent-emoji:video-game'},
        ]},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Wang y Hsiung', sub: 'China, 1942', pelo: 'corto', colorPelo: '#141414', ropa: 'traje', gafas: true, accesorio: 'libro', piel: 'clara'},
      anio: '1817',
      sub: 'La fiebre del tangram',
      nino: 'sofi',
      invitadoEn: 'cuarenta',
      globos: [{quien: 'sofi', texto: '¿Solo trece figuras sin entradas?', en: 'convexas', hasta: 'solo#2'}],
      bloques: [
        {en: 'china', tipo: 'figura', icono: 'fluent-emoji:ship', texto: 'De China a Europa y América', tamano: 240},
        {en: 'seis', tipo: 'cifra', valor: '+ 6500', texto: 'figuras conocidas hoy', icono: 'fluent-emoji:books'},
        {en: 'convexas', tipo: 'foto', src: 'img:tangram-convexas', titulo: 'Las 13 figuras convexas (1942)', ajuste: 'contain'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: '¿Cuántos triángulos pequeños caben en un triángulo grande?',
      opciones: ['2', '3', '4'],
      correcta: 2,
      en: 'caben',
      respuesta: 'respuesta',
      explica: 'Lados al doble → área por cuatro.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'respuesta', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Dos! Es el doble.', en: 'mateo', hasta: 'piensas'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'RETO EXTRA', texto: 'Arma un **rectángulo** con las 7 piezas: es una de las 13 figuras convexas.', icono: 'fluent-emoji:notebook', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['7 piezas: 5 triángulos, 1 cuadrado y 1 romboide', 'Mover, girar y voltear no cambia el área', 'Con las 7 piezas, toda figura tiene la misma área'],
      siguiente: '¿Qué evita que una montaña rusa se caiga?',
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
      gancho: [{en: 0, tipo: 'diagrama', elementos: [{e: 'poli', cerrado: true, puntos: [[300, 100], [700, 100], [700, 500], [300, 500]], color: 'blanco', grosor: 6}]}],
      idea: [
        {en: 0, tipo: 'diagrama', titulo: 'Dobla y corta…', elementos: [{e: 'poli', cerrado: true, puntos: [[300, 100], [700, 100], [700, 500], [300, 500]], color: 'blanco'}, {e: 'linea', de: [300, 100], a: [700, 500], color: 'amarillo', punteado: true, grosor: 6}]},
        {en: 'grandes', tipo: 'diagrama', titulo: '¡7 piezas!', elementos: tangram(300, 100, 100)},
        {en: 'cientos', tipo: 'figura', icono: 'fluent-emoji:cat', texto: 'Cientos de figuras', tamano: 320},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'comparar', izq: {titulo: 'GATO', icono: 'fluent-emoji:cat', color: 'naranja', items: [{texto: '¿más grande?', desde: 0}]}, der: {titulo: 'CUADRADO', icono: 'fluent-emoji:orange-square', color: 'turquesa', items: [{texto: '¿más pequeño?', desde: 0}]}}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: tangram(300, 100, 100)},
        {en: 'dieciseis', tipo: 'cifra', valor: '16 = 16', texto: 'triángulos pequeños en cada figura', icono: 'fluent-emoji:triangular-ruler'},
        {en: 'contorno', tipo: 'titulo', lineas: [{texto: 'Misma ÁREA,', tamano: 140}, {texto: 'distinta forma', color: 'blanco', tamano: 110}]},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'SOLO 7', tamano: 140}, {texto: 'PIEZAS', color: 'blanco', tamano: 130}, {texto: 'el desafío del tangram', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:puzzle-piece'},
    insignia: 'PARA NIÑOS',
  },
};
