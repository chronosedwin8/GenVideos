import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/panales-hexagonos/manifest.json';
import m1 from '../../../public/los-atemporales/panales-hexagonos/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/panales-hexagonos/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Por qué los panales de las abejas tienen forma de hexágono? · primaria 4.º–6.º · blueprint. */
const MATERIA = 'Matemáticas · 4.º a 6.º';

/** Hexágono regular de radio r centrado en (x, y). */
const hex = (x: number, y: number, r: number, extra: Partial<ElementoDiagrama> = {}): ElementoDiagrama =>
  ({e: 'poli', cerrado: true, puntos: [0, 1, 2, 3, 4, 5].map((k) => [x + r * Math.cos((Math.PI / 3) * k), y + r * Math.sin((Math.PI / 3) * k)] as [number, number]), ...extra}) as ElementoDiagrama;
const panal = (x0: number, y0: number, r: number, cols: number, filas: number, extra: Partial<ElementoDiagrama> = {}) => {
  const out: ElementoDiagrama[] = [];
  for (let c = 0; c < cols; c++) for (let f = 0; f < filas; f++) out.push(hex(x0 + c * r * 1.5, y0 + f * r * Math.sqrt(3) + (c % 2) * (r * Math.sqrt(3)) / 2, r, extra));
  return out;
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'panales-hexagonos',
  id: 'Atemporales-Panales',
  ninos: true,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Panales',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [nino9('sofi', 'izq', [{en: 'hexagonos', expresion: 'feliz', pose: 'celebra'}], {expresion: 'sorpresa', pose: 'senala'})],
      globos: [{quien: 'sofi', texto: '¡Todas tienen seis lados!', en: 'miles', hasta: 'circulos'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:panal-abejas', titulo: 'Un panal de abejas'},
        {en: 'hexagonos', tipo: 'titulo', lineas: [{texto: 'HEXÁGONOS', tamano: 170}, {texto: '¿casualidad?', color: 'blanco', tamano: 100}]},
        {en: 'plano', tipo: 'diagrama', elementos: [...panal(260, 120, 70, 5, 3), {e: 'texto', en: [500, 560], texto: '6 lados · 120°', color: 'cian', tam: 48}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Por qué los panales',
      l2: 'son HEXÁGONOS?',
      materia: MATERIA,
      nino: 'mateo',
      globo: {texto: '¿Las abejas saben geometría?', en: 'mateo', hasta: 'pregunta#2'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un RETO de esquinas', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'El hexágono',
      elenco: [profe9([{en: 'tuerca', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'HEXÁGONO REGULAR', elementos: [
          hex(500, 300, 220, {color: 'blanco', grosor: 6}),
          {e: 'texto', en: [500, 40], texto: '6 lados iguales', color: 'cian', desde: 'lados'},
          {e: 'circulo', c: [720, 300], r: 12, color: 'amarillo', relleno: true, desde: 'vertices'},
          {e: 'texto', en: [850, 310], texto: 'vértice', color: 'amarillo', desde: 'vertices'},
          {e: 'arco', c: [280, 300], r: 60, de: -60, a: 60, texto: '120°', color: 'cian', desde: 'ciento'},
        ]},
        {en: 'tuerca', tipo: 'tarjetas', items: [
          {titulo: 'Lápiz', texto: 'visto desde la punta', icono: 'fluent-emoji:pencil', desde: 'lapiz'},
          {titulo: 'Tuerca', texto: 'de seis lados', icono: 'fluent-emoji:nut-and-bolt', desde: 'tuerca'},
          {titulo: 'Panal', texto: '¡miles juntos!', icono: 'fluent-emoji:honeybee', desde: 'panal'},
        ]},
        {en: 'llave', tipo: 'cifra', valor: '120°', texto: 'cada ángulo del hexágono: ¡la llave del secreto!', icono: 'fluent-emoji:key'},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Teselado',
      elenco: [profe9([{en: 'sorprendente', expresion: 'sorpresa', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'TESELAR', texto: 'Cubrir una superficie **sin huecos** y **sin encimar** figuras.', icono: 'fluent-emoji:puzzle-piece', color: 'turquesa'},
        {en: 'cuadrados', tipo: 'diagrama', titulo: 'Tres que teselan solos', elementos: [
          ...[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => ({e: 'poli', cerrado: true, puntos: [[60 + i * 80, 160 + j * 80], [140 + i * 80, 160 + j * 80], [140 + i * 80, 240 + j * 80], [60 + i * 80, 240 + j * 80]], color: 'blanco', desde: 'cuadrados'}) as ElementoDiagrama)),
          ...[0, 1, 2, 3].map((i) => ({e: 'poli', cerrado: true, puntos: [[360 + i * 50, 400], [410 + i * 50, 313], [460 + i * 50, 400]], color: 'cian', desde: 'triangulos'}) as ElementoDiagrama),
          ...panal(700, 220, 55, 3, 2, {color: 'amarillo', desde: 'hexagonos'}),
          {e: 'texto', en: [160, 470], texto: 'cuadrados', desde: 'cuadrados'},
          {e: 'texto', en: [460, 470], texto: 'triángulos', color: 'cian', desde: 'triangulos'},
          {e: 'texto', en: [780, 470], texto: 'hexágonos', color: 'amarillo', desde: 'hexagonos'},
        ]},
        {en: 'esquinas', tipo: 'titulo', lineas: [{texto: '¿Por qué solo esos 3?', color: 'blanco', tamano: 90}, {texto: 'Las ESQUINAS', tamano: 140}]},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: '360 grados',
      elenco: [profe9([{en: 'pentagonos', expresion: 'preocupado', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'En cada esquina: una vuelta completa = 360°', pasos: [
          {expr: '6 × 60° = 360° ✓', desde: 'seis'},
          {expr: '4 × 90° = 360° ✓', desde: 'cuatro'},
          {expr: '3 × 120° = 360° ✓', desde: 'tres'},
        ]},
        {en: 'pentagonos', tipo: 'diagrama', titulo: 'Pentágonos: queda un hueco', elementos: [
          ...[0, 1, 2].map((k) => {
            const a0 = (k * 108 * Math.PI) / 180;
            const pts = [0, 1, 2, 3, 4].map((i) => {
              const ang = a0 + (i * 2 * Math.PI) / 5;
              return [500 + 120 * Math.cos(ang) + 150 * Math.cos(a0 + Math.PI / 5), 300 + 120 * Math.sin(ang) + 150 * Math.sin(a0 + Math.PI / 5)] as [number, number];
            });
            return {e: 'poli', cerrado: true, puntos: pts, color: 'blanco', desde: 'pentagonos'} as ElementoDiagrama;
          }),
          {e: 'texto', en: [500, 560], texto: '3 × 108° = 324° → ¡falta un pedacito!', color: 'rojo', desde: 'falta'},
        ]},
        {en: 'panal', tipo: 'cifra', valor: '3 hexágonos', texto: 'se juntan en cada esquina del panal', icono: 'fluent-emoji:honeybee'},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Menos cera',
      elenco: [profe9([{en: 'hexagono#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LA CERA CUESTA', texto: 'Las abejas fabrican la cera con su cuerpo: tienen que comer **mucha miel**.', icono: 'fluent-emoji:honey-pot', color: 'naranja'},
        {en: 'plano', tipo: 'barras', titulo: 'Borde para guardar la misma miel', items: [{texto: 'Triángulo', valor: 4.56, color: 'rojo'}, {texto: 'Cuadrado', valor: 4.0, color: 'naranja'}, {texto: 'Hexágono', valor: 3.72, color: 'verde'}]},
        {en: 'circulo', tipo: 'figura', icono: 'fluent-emoji:baby', texto: 'Casi un círculo', sub: 'como la abeja bebé que crece adentro', tamano: 220},
        {en: 'ahorrador', tipo: 'titulo', lineas: [{texto: 'El hexágono:', color: 'blanco', tamano: 100}, {texto: 'el mejor AHORRADOR', tamano: 120}]},
      ],
    },
    '07': {
      fondo: 'blueprint',
      plano: 'Error de Mateo',
      elenco: [profe9([{en: 'clases', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'huecos', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Círculos! Son más redondos', en: 'idea', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: '¿Y si fueran círculos?', elementos: [
          ...[0, 1, 2, 3].flatMap((i) => [0, 1, 2].map((j) => ({e: 'circulo', c: [230 + i * 180, 150 + j * 150], r: 88, color: 'blanco'}) as ElementoDiagrama)),
          {e: 'texto', en: [500, 580], texto: 'entre ellos quedan HUECOS', color: 'rojo', desde: 'huecos'},
        ]},
        {en: 'clases', tipo: 'tarjeta', titulo: 'EN CLASE', texto: 'Con **pentágonos** o círculos aparecen huecos; con **hexágonos** todo encaja.', icono: 'fluent-emoji:scissors', color: 'turquesa'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Hexágonos con pajitas', en: 0.2},
      elenco: [profe9([{en: 'mira', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'aparece', expresion: 'feliz', pose: 'celebra'}])],
      globos: [{quien: 'sofi', texto: '¡Las pajitas se volvieron hexágonos!', en: 'aparece', hasta: 'espuma'}],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'NECESITAS', items: [
          {texto: 'Unas **20 pajitas**', desde: 'pajitas', icono: 'fluent-emoji:cup-with-straw'},
          {texto: 'Una **banda elástica**', desde: 'banda', icono: 'fluent-emoji:yarn'},
        ]},
        {en: 'punta', tipo: 'diagrama', titulo: 'Vistas desde la punta', elementos: [
          ...[0, 1, 2, 3].flatMap((i) => [0, 1, 2].map((j) => ({e: 'circulo', c: [140 + i * 90 + (j % 2) * 45, 180 + j * 80], r: 44, color: 'blanco'}) as ElementoDiagrama)),
          {e: 'linea', de: [510, 300], a: [590, 300], flecha: true, color: 'amarillo', desde: 'aprietan'},
          ...panal(660, 200, 46, 3, 2, {color: 'cian', desde: 'aplanan'}),
        ]},
        {en: 'espuma', tipo: 'figura', icono: 'fluent-emoji:bubbles', texto: 'Espuma de jabón', sub: 'las burbujas se juntan de a 3, a 120°', tamano: 230},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: '¿Hacen cuentas?',
      elenco: [profe9([{en: 'misterios', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Las abejas', color: 'blanco', tamano: 110}, {texto: 'hacen cuentas?', tamano: 130}]},
        {en: 'construyen', tipo: 'lista', items: [
          {texto: 'No miden ni suman ángulos', desde: 'miden', icono: 'fluent-emoji:straight-ruler'},
          {texto: 'Moldean la **cera tibia** con patas y boca', desde: 'construyen', icono: 'fluent-emoji:honeybee'},
          {texto: 'Las colmenas que **ahorraban cera** tuvieron más éxito', desde: 'millones', icono: 'fluent-emoji:honey-pot'},
        ]},
        {en: 'misterios', tipo: 'tarjeta', titulo: 'TODAVÍA HAY MISTERIOS', texto: 'Los científicos siguen estudiando **cómo** logran celdas tan perfectas.', icono: 'fluent-emoji:magnifying-glass-tilted-left', color: 'violeta'},
      ],
    },
    '10': {
      fondo: 'blueprint',
      plano: 'Caso 2025',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'UNIVERSIDAD DE COLORADO · 2025', texto: 'Bases de panal **impresas en 3D** con celdas de tamaños raros.', icono: 'fluent-emoji:honeybee', color: 'naranja', fuente: 'PLOS Biology, agosto de 2025'},
        {en: 'adaptaron', tipo: 'piezas', titulo: 'Las abejas se adaptaron', columnas: 3, items: [
          {texto: 'Unieron celdas', desde: 'unieron', icono: 'fluent-emoji:link'},
          {texto: 'Las inclinaron', desde: 'inclinaron', icono: 'fluent-emoji:triangular-ruler'},
          {texto: 'Hicieron capas', desde: 'capa', icono: 'fluent-emoji:books'},
        ]},
        {en: 'rocas', tipo: 'foto', src: 'img:calzada-gigante', titulo: 'Rocas en columnas hexagonales'},
        {en: 'saturno', tipo: 'foto', src: 'img:hexagono-saturno', titulo: 'El hexágono del polo norte de Saturno', pie: 'NASA · Cassini'},
        {en: 'copo', tipo: 'figura', icono: 'fluent-emoji:snowflake', texto: 'Copos de nieve: 6 puntas', tamano: 240},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Papo de Alejandría', sub: 'siglo IV', pelo: 'calvo', colorPelo: '#6B5A4A', barba: 'larga', ropa: 'tunica', accesorio: 'rollo'},
      anio: 's. IV',
      sub: 'El sabio que admiraba a las abejas',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¿Y tardaron tanto en demostrarlo?', en: 'sorprende', hasta: 'quinientos'}],
      bloques: [
        {en: 'escribio', tipo: 'tarjeta', titulo: 'PAPO ESCRIBIÓ…', texto: 'Los hexágonos guardan **más miel** con la misma cera que triángulos o cuadrados.', icono: 'fluent-emoji:scroll', color: 'naranja'},
        {en: 'hales', tipo: 'cifra', valor: '1999', texto: 'Thomas Hales demuestra la «conjetura del panal»', icono: 'fluent-emoji:desktop-computer'},
        {en: 'quinientos', tipo: 'titulo', lineas: [{texto: 'Más de', color: 'blanco', tamano: 100}, {texto: '1500 AÑOS', tamano: 150}]},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: '¿Cuántos hexágonos se juntan en cada esquina del panal?',
      opciones: ['2', '3', '4'],
      correcta: 1,
      en: 'cuantos',
      respuesta: 'respuesta',
      explica: '120° + 120° + 120° = 360°: la vuelta completa.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'respuesta', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Cuatro, como las baldosas!', en: 'mateo', hasta: 'opinas'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'RETO EXTRA', texto: 'Busca **3 hexágonos** en tu casa o tu colegio y dibújalos en tu libreta.', icono: 'fluent-emoji:notebook', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['Solo triángulos, cuadrados y hexágonos teselan solos', 'En cada esquina, los ángulos suman 360°', 'El hexágono guarda más con menos cera'],
      siguiente: '¿Cómo encender un LED con una pila?',
      ninos: true,
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
      ],
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '¿Por qué', color: 'blanco', tamano: 120}, {texto: '6 LADOS?', tamano: 190}]}, {en: 'cuatro', tipo: 'diagrama', capa: true, elementos: panal(330, 200, 70, 3, 2, {color: 'cian'})}],
      idea: [
        {en: 0, tipo: 'diagrama', titulo: 'Círculos: huecos', elementos: [...[0, 1, 2].flatMap((i) => [0, 1].map((j) => ({e: 'circulo', c: [300 + i * 200, 200 + j * 200], r: 98}) as ElementoDiagrama))]},
        {en: 'encajan', tipo: 'diagrama', titulo: 'Hexágonos: encajan', elementos: panal(300, 180, 90, 3, 2, {color: 'amarillo'})},
        {en: 'pared', tipo: 'cifra', valor: '3 × 120° = 360°', texto: 'y menos pared = menos cera', icono: 'fluent-emoji:honeybee'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:cup-with-straw', texto: 'Pajitas redondas…', tamano: 360}],
      idea: [
        {en: 0, tipo: 'diagrama', titulo: 'Apriétalas…', elementos: [...[0, 1, 2, 3].flatMap((i) => [0, 1, 2].map((j) => ({e: 'circulo', c: [260 + i * 150 + (j % 2) * 75, 160 + j * 130], r: 72}) as ElementoDiagrama))]},
        {en: 'aparecen', tipo: 'diagrama', titulo: '¡y aparecen hexágonos!', elementos: panal(280, 170, 85, 4, 2, {color: 'cian'})},
        {en: 'panal', tipo: 'foto', src: 'img:panal-abejas', titulo: 'Como en el panal'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿POR QUÉ', tamano: 110}, {texto: 'HEXÁGONOS?', color: 'blanco', tamano: 140}, {texto: 'la geometría de las abejas', color: 'cian', tamano: 56}],
    personaje: 'sofi',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:honeybee'},
    insignia: 'PARA NIÑOS',
  },
};
