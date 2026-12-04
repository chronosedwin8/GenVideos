import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/por-que-el-hielo-flota/manifest.json';
import m1 from '../../../public/los-atemporales/por-que-el-hielo-flota/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/por-que-el-hielo-flota/short-2/manifest.json';
import {cierre9, nino9, presentacion9, profe9, tempo9, vertical9} from './ayudas9';

/* ¿Por qué el hielo flota en el agua si está hecho de la misma sustancia? · primaria 4.º–6.º. */
const MATERIA = 'Ciencias · 4.º a 6.º';

const red = (desde?: string): ElementoDiagrama[] => {
  const out: ElementoDiagrama[] = [];
  for (let c = 0; c < 4; c++)
    for (let f = 0; f < 3; f++) {
      const x = 260 + c * 150;
      const y = 140 + f * 170 + (c % 2) * 85;
      out.push({e: 'poli', cerrado: true, puntos: [0, 1, 2, 3, 4, 5].map((k) => [x + 90 * Math.cos((Math.PI / 3) * k), y + 90 * Math.sin((Math.PI / 3) * k)] as [number, number]), color: 'cian', desde});
    }
  return out;
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'por-que-el-hielo-flota',
  id: 'Atemporales-Hielo',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [nino9('sofi', 'izq', [{en: 'rebelde', expresion: 'sorpresa', pose: 'senala'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¿Por qué el hielo no se hunde?', en: 'piensalo', hasta: 'rebelde'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:hielo-vaso', titulo: 'Hielo en la limonada'},
        {en: 'sustancia', tipo: 'comparar', izq: {titulo: 'AGUA LÍQUIDA', icono: 'fluent-emoji:droplet', color: 'turquesa', items: [{texto: 'H₂O', desde: 'sustancia'}]}, der: {titulo: 'HIELO', icono: 'fluent-emoji:ice', color: 'violeta', desde: 'sustancia', items: [{texto: 'H₂O', desde: 'sustancia'}]}},
        {en: 'rebelde', tipo: 'titulo', lineas: [{texto: 'El agua es una', color: 'blanco', tamano: 100}, {texto: 'REBELDE', tamano: 180}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Por qué',
      l2: 'FLOTA el hielo?',
      materia: MATERIA,
      nino: 'mateo',
      globo: {texto: '¡Fácil! Porque es más liviano.', en: 'respuesta', hasta: 'veremos'},
      extra: [{en: 'masa', tipo: 'pildora', texto: 'Masa · Volumen · Densidad', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'aula',
      elenco: [profe9([{en: 'balanza', pose: 'senala'}, {en: 'ojo', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'MASA', texto: 'La cantidad de **materia** de un objeto. Se mide en gramos y kilogramos.', icono: 'fluent-emoji:balance-scale', color: 'naranja'},
        {en: 'plastilina', tipo: 'comparar', izq: {titulo: 'BOLA', icono: 'fluent-emoji:red-circle', color: 'rojo', items: [{texto: '100 g', desde: 'plastilina'}]}, der: {titulo: 'TORTILLA', icono: 'fluent-emoji:flatbread', color: 'rojo', desde: 'tortilla', items: [{texto: '¡100 g también!', desde: 'misma'}]}},
        {en: 'elefante', tipo: 'piezas', columnas: 2, items: [{texto: 'Mucha masa', desde: 'elefante', icono: 'fluent-emoji:elephant'}, {texto: 'Poquita masa', desde: 'pluma', icono: 'fluent-emoji:feather'}]},
      ],
    },
    '04': {
      fondo: 'aula',
      elenco: [profe9([{en: 'bolsas', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'VOLUMEN', texto: 'Cuánto **espacio** ocupa un objeto. Litros, mililitros o cm³.', icono: 'fluent-emoji:package', color: 'turquesa'},
        {en: 'bolsas', tipo: 'comparar', titulo: 'Mismo tamaño…', izq: {titulo: 'ALGODÓN', icono: 'fluent-emoji:cloud', color: 'turquesa', items: [{texto: 'pesa poquito', desde: 'algodon'}]}, der: {titulo: 'PIEDRAS', icono: 'fluent-emoji:rock', color: 'naranja', desde: 'piedras', items: [{texto: 'pesa muchísimo', desde: 'claro'}]}},
      ],
    },
    '05': {
      fondo: 'aula',
      elenco: [profe9([{en: 'oro', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'DENSIDAD', texto: 'Qué tan **apretadita** está la materia en un espacio.', icono: 'fluent-emoji:rock', color: 'violeta'},
        {en: 'divides', tipo: 'operacion', pasos: [{expr: 'densidad = masa ÷ volumen', desde: 'divides'}]},
        {en: 'oro', tipo: 'comparar', titulo: 'La regla de oro', izq: {titulo: 'FLOTA', icono: 'fluent-emoji:wood', color: 'verde', items: [{texto: 'menos denso que el agua', desde: 'flota'}]}, der: {titulo: 'SE HUNDE', icono: 'fluent-emoji:rock', color: 'rojo', desde: 'hunde', items: [{texto: 'más denso que el agua', desde: 'hunde'}]}},
      ],
    },
    '06': {
      fondo: 'noche',
      elenco: [profe9([{en: 'manos', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'nota', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'sofi', texto: '¡Hexágonos otra vez, como en el panal!', en: 'nota', hasta: 'huecos'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'El secreto', color: 'blanco', tamano: 110}, {texto: 'del HIELO', tamano: 160}]},
        {en: 'manos', tipo: 'diagrama', titulo: 'Moléculas que se toman de las manos', elementos: [...red('manos'), {e: 'texto', en: [500, 590], texto: 'red de hexágonos con HUECOS', color: 'amarillo', desde: 'huecos'}]},
        {en: 'diez', tipo: 'cifra', valor: '≈ +9 %', texto: 'de espacio al congelarse: misma masa, más volumen', icono: 'fluent-emoji:ice'},
        {en: 'flota', tipo: 'pildora', texto: 'Hielo: 0,92 g/cm³ · Agua: 1 g/cm³ → ¡flota!', color: 'amarillo'},
      ],
    },
    '07': {
      fondo: 'noche',
      elenco: [profe9([{en: 'iceberg', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'mateo', texto: '¿Un iceberg gigante es liviano?', en: 'eso', hasta: 'flotan'}],
      bloques: [
        {en: 0, tipo: 'sello', texto: 'NO ES POR LIVIANO: ES LA DENSIDAD'},
        {en: 'iceberg', tipo: 'foto', src: 'img:iceberg', titulo: 'Un iceberg en la Antártida'},
        {en: 'noventa', tipo: 'diagrama', titulo: 'Casi el 90 % está escondido', elementos: [
          {e: 'linea', de: [60, 160], a: [940, 160], color: 'cian', grosor: 4},
          {e: 'poli', cerrado: true, puntos: [[440, 160], [500, 60], [560, 160]], color: 'blanco', grosor: 6},
          {e: 'poli', cerrado: true, relleno: true, puntos: [[440, 160], [560, 160], [700, 330], [620, 560], [380, 560], [300, 330]], color: 'cian', grosor: 5},
          {e: 'texto', en: [800, 110], texto: '≈ 10 %', color: 'blanco'},
          {e: 'texto', en: [820, 420], texto: '≈ 90 %', color: 'cian', tam: 44},
        ]},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO 1 · El hielo que crece', en: 0.2},
      elenco: [profe9([{en: 'nunca', expresion: 'preocupado', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'crecio', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¡El hielo creció!', en: 'crecio', hasta: 'agua#3'}],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'MISIÓN HIELO', columnas: 3, items: [
          {texto: 'Vaso lleno hasta el borde', desde: 'vaso', icono: 'fluent-emoji:cup-with-straw'},
          {texto: 'Marca el nivel', desde: 'marca', icono: 'fluent-emoji:pen'},
          {texto: 'Congelador toda la noche', desde: 'congelador', icono: 'fluent-emoji:snowflake'},
        ]},
        {en: 'sobresale', tipo: 'figura', icono: 'fluent-emoji:snow-capped-mountain', texto: '¡Sobresale del borde!', tamano: 260},
        {en: 'nunca', tipo: 'tarjeta', titulo: '¡CUIDADO!', texto: '**Nunca** congeles una botella de **vidrio** cerrada y llena.', icono: 'fluent-emoji:warning', color: 'rojo'},
      ],
    },
    '09': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO 2 · Un iceberg en miniatura', en: 0.2},
      elenco: [profe9([{en: 'sal', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:hielo-vaso', titulo: 'Míralo de lado', pie: 'casi todo el cubo está debajo del agua'},
        {en: 'sal', tipo: 'comparar', izq: {titulo: 'AGUA DULCE', icono: 'fluent-emoji:droplet', color: 'turquesa', items: [{texto: 'flota más bajo', desde: 'diferencia'}]}, der: {titulo: 'AGUA CON SAL', icono: 'fluent-emoji:salt', color: 'violeta', desde: 'sal', items: [{texto: '¡flota más alto!', desde: 'alto'}]}},
        {en: 'salada', tipo: 'pildora', texto: 'El agua salada es más densa', color: 'amarillo'},
      ],
    },
    '10': {
      fondo: 'noche',
      elenco: [profe9([{en: 'peces', pose: 'senala'}, {en: 'salvan', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:lago-congelado', titulo: 'Un lago congelado'},
        {en: 'techo', tipo: 'diagrama', titulo: 'Se congela de arriba hacia abajo', elementos: [
          {e: 'poli', cerrado: true, relleno: true, puntos: [[80, 120], [920, 120], [920, 190], [80, 190]], color: 'blanco', grosor: 4},
          {e: 'texto', en: [500, 170], texto: 'hielo = techo', color: 'blanco'},
          {e: 'poli', puntos: [[80, 190], [140, 540], [860, 540], [920, 190]], color: 'cian', grosor: 5},
          {e: 'icono', en: [380, 380], icono: 'fluent-emoji:tropical-fish', tam: 100, desde: 'peces'},
          {e: 'icono', en: [620, 440], icono: 'fluent-emoji:fish', tam: 90, desde: 'peces'},
          {e: 'texto', en: [500, 580], texto: 'fondo ≈ 4 °C', color: 'amarillo', desde: 'tibia'},
        ]},
        {en: 'salvan', tipo: 'titulo', lineas: [{texto: 'Esos huecos', color: 'blanco', tamano: 100}, {texto: '¡SALVAN VIDAS!', tamano: 140}]},
      ],
    },
    '11': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: 'A23a', texto: 'el iceberg que fue el más grande del mundo', icono: 'fluent-emoji:ice'},
        {en: 'antartida', tipo: 'tarjeta', titulo: 'SU VIAJE', texto: 'Se separó de la Antártida hace casi **40 años**. En 2025 viajó al norte, donde el agua es más cálida.', icono: 'fluent-emoji:world-map', color: 'turquesa'},
        {en: 'marzo', tipo: 'tarjeta', titulo: 'MARZO DE 2025', texto: 'Encalló cerca de **Georgia del Sur** y se fue rompiendo en pedazos.', icono: 'fluent-emoji:satellite', color: 'violeta'},
        {en: 'flotar', tipo: 'titulo', lineas: [{texto: 'Y en todas las fotos:', color: 'blanco', tamano: 90}, {texto: '¡FLOTANDO!', tamano: 150}]},
      ],
    },
    '12': {
      fondo: 'pasado',
      etiqueta: {texto: 'HISTORIA · Arquímedes', en: 'activado', color: 'rojo'},
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'reto', pose: 'explica'}]},
        {quien: 'invitado', lugar: 'der', en: 'activado+1', hasta: 'reto', expresion: 'feliz', pose: 'celebra', invitado: {nombre: 'Arquímedes', sub: 'Siracusa, s. III a. C.', pelo: 'canoso', barba: 'larga', ropa: 'tunica'}},
        {quien: 'mateo', lugar: 'der2', en: 'reto', expresion: 'feliz', pose: 'senala', cambios: [{en: 'segundos', expresion: 'sorpresa', pose: 'quieto'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Se va a derramar!', en: 'mateo', hasta: 'segundos'}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'HISTORIA', sub: 'Arquímedes y el empuje', anio: 's. III a. C.'},
        {en: 'eureka', tipo: 'titulo', lineas: [{texto: '¡EUREKA!', tamano: 170}, {texto: '(según la leyenda)', color: 'blanco', tamano: 60}]},
        {en: 'empuja', tipo: 'tarjeta', titulo: 'EL EMPUJE', texto: 'El agua empuja hacia arriba con el **peso del agua que el objeto aparta**.', icono: 'fluent-emoji:water-wave', color: 'turquesa'},
        {en: 'reto', tipo: 'quiz', n: 1, total: 1, pregunta: 'Vaso lleno hasta el borde con un hielo flotando. Cuando se derrita…', opciones: ['El agua se derrama', 'El nivel baja', 'El nivel queda igual'], correcta: 2, cuenta: 'segundos', respuesta: 'es', explica: 'El hielo ya apartaba la misma agua en la que se convierte.'},
      ],
    },
    '13': cierre9({
      ideas: ['Masa = materia · Volumen = espacio', 'Densidad = qué tan apretada está la materia', 'El hielo forma hexágonos con huecos: flota'],
      siguiente: '¿Por qué los girasoles forman espirales?',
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
      gancho: [{en: 0, tipo: 'foto', src: 'img:iceberg', titulo: 'Millones de toneladas… ¡y flota!'}],
      idea: [
        {en: 0, tipo: 'sello', texto: 'NO ES POR LIVIANO'},
        {en: 'moleculas', tipo: 'diagrama', titulo: 'Hexágonos con huecos', elementos: red()},
        {en: 'denso', tipo: 'cifra', valor: '0,92 < 1', texto: 'el hielo es menos denso que el agua', icono: 'fluent-emoji:ice'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:snow-capped-mountain', texto: '¿Por qué se salió el hielo?', tamano: 340}],
      idea: [
        {en: 0, tipo: 'piezas', columnas: 1, items: [
          {texto: 'Vaso lleno hasta el borde', desde: 'llena', icono: 'fluent-emoji:cup-with-straw'},
          {texto: 'Congelador toda la noche', desde: 'congelador', icono: 'fluent-emoji:snowflake'},
          {texto: '¡El hielo sobresale!', desde: 'sobresale', icono: 'fluent-emoji:snow-capped-mountain'},
        ]},
        {en: 'diez', tipo: 'cifra', valor: '≈ +9 %', texto: 'de espacio al congelarse', icono: 'fluent-emoji:ice'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿POR QUÉ', tamano: 120}, {texto: 'FLOTA EL HIELO?', color: 'blanco', tamano: 110}, {texto: 'el secreto de la densidad', color: 'cian', tamano: 56}],
    personaje: 'sofi',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:ice'},
    insignia: 'PARA NIÑOS',
  },
};
