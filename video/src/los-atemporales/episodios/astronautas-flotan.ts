import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/astronautas-flotan/manifest.json';
import m1 from '../../../public/los-atemporales/astronautas-flotan/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/astronautas-flotan/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Por qué los astronautas flotan en el espacio si la gravedad sigue existiendo? · bachillerato 8.º–11.º. Cuentas con Python. */
const MATERIA = 'Física · 8.º a 11.º';

/** Cañón de Newton: tres balas, la última en órbita. */
const canon = (d1?: string, d2?: string, d3?: string): ElementoDiagrama[] => [
  {e: 'circulo', c: [500, 360], r: 200, color: 'cian', grosor: 6},
  {e: 'poli', puntos: [[470, 160], [500, 110], [530, 160]], color: 'blanco', grosor: 6},
  {e: 'poli', puntos: [[500, 115], [600, 130], [660, 190]], color: 'rojo', grosor: 5, desde: d1},
  {e: 'poli', puntos: [[500, 115], [660, 140], [750, 260], [760, 330]], color: 'amarillo', grosor: 5, desde: d2},
  {e: 'circulo', c: [500, 360], r: 250, color: 'verde', grosor: 5, punteado: true, desde: d3},
  {e: 'texto', en: [870, 120], texto: '≈ 27 600 km/h', color: 'verde', desde: d3},
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'astronautas-flotan',
  id: 'Atemporales-Astronautas',
  ninos: false,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'noche',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Una torre de 400 km', elementos: [
          {e: 'linea', de: [100, 580], a: [900, 580], color: 'cian', grosor: 6},
          {e: 'poli', puntos: [[470, 580], [490, 80], [510, 80], [530, 580]], color: 'blanco', grosor: 5},
          {e: 'cota', de: [380, 580], a: [380, 80], texto: '400 km', separa: 0},
          {e: 'icono', en: [500, 60], icono: 'fluent-emoji:person-standing', tam: 70, desde: 'subes'},
          {e: 'texto', en: [700, 70], texto: 'báscula: 89 %', color: 'amarillo', desde: 'marca'},
        ]},
        {en: 'flotan', tipo: 'foto', src: 'img:estacion-espacial', titulo: 'La Estación Espacial Internacional'},
        {en: 'cayendo', tipo: 'titulo', lineas: [{texto: 'No están flotando:', color: 'blanco', tamano: 100}, {texto: 'están CAYENDO', tamano: 150}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Por qué FLOTAN',
      l2: 'los astronautas?',
      materia: MATERIA,
      tamano2: 120,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto para pensar en serio', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'cuadrado', pose: 'senala'}, {en: 'mitad', expresion: 'sorpresa', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'GRAVEDAD', texto: 'La fuerza con la que **dos masas se atraen**.', icono: 'fluent-emoji:globe-showing-americas', color: 'turquesa'},
        {en: 'cuadrado', tipo: 'operacion', pasos: [{expr: 'F = G · m₁ · m₂ / d²', desde: 'cuadrado'}]},
        {en: 'ocho', tipo: 'barras', titulo: 'Aceleración de la gravedad', sufijo: ' m/s²', items: [{texto: 'Superficie', valor: 9.8, color: 'turquesa'}, {texto: 'A 400 km (89 %)', valor: 8.7, color: 'amarillo', desde: 'ocho'}, {texto: 'En la Luna', valor: 1.6, color: 'violeta'}]},
        {en: 'mitad', tipo: 'cifra', valor: '≈ 2600 km', texto: 'de altura para que la gravedad baje a la mitad', icono: 'fluent-emoji:rocket'},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe9([{en: 'ascensor', pose: 'senala'}, {en: 'tranquilo', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LA BÁSCULA NO MIDE LA GRAVEDAD', texto: 'Mide cuánto te empuja el piso: la **fuerza normal**.', icono: 'fluent-emoji:balance-scale', color: 'naranja'},
        {en: 'ascensor', tipo: 'barras', titulo: 'En un ascensor', items: [{texto: 'Arranca hacia arriba', valor: 110, color: 'rojo', desde: 'arranca'}, {texto: 'Frena', valor: 90, color: 'turquesa', desde: 'frena'}, {texto: 'Caída libre', valor: 0, color: 'amarillo', desde: 'cable'}]},
        {en: 'libre', tipo: 'titulo', lineas: [{texto: 'CAÍDA LIBRE', tamano: 160}, {texto: 'sentir que no pesas ≠ no hay gravedad', color: 'blanco', tamano: 56}]},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'orbita', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El cañón de Newton', elementos: canon('despacio', 'lejos', 'curva')},
        {en: 'orbita', tipo: 'tarjeta', titulo: 'ÓRBITA', texto: '**Caer sin parar** alrededor de la Tierra.', icono: 'fluent-emoji:satellite', color: 'verde'},
        {en: 'noventa', tipo: 'piezas', columnas: 3, items: [
          {texto: '≈ 27 600 km/h', desde: 'veintisiete', icono: 'fluent-emoji:rocket'},
          {texto: '1 vuelta / 92 min', desde: 'noventa', icono: 'fluent-emoji:stopwatch'},
          {texto: '+ 15 amaneceres al día', desde: 'amaneceres', icono: 'fluent-emoji:sunrise'},
        ]},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [profe9([{en: 'luna', expresion: 'pensando', pose: 'piensa'}, {en: 'juntos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'pizarra', titulo: 'Respuestas en clase', lineas: [{texto: '✗ «En el espacio no hay gravedad»', desde: 'gravedad', color: 'naranja'}, {texto: '✗ «Flotan porque no hay aire»', desde: 'aire', color: 'naranja'}]},
        {en: 'luna', tipo: 'figura', icono: 'fluent-emoji:full-moon', texto: '¿Y por qué la Luna no se va?', tamano: 280},
        {en: 'juntos', tipo: 'sello', texto: '✓ FLOTAN PORQUE CAEN JUNTOS', bien: true},
      ],
    },
    '07': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · La botella', en: 0.2},
      elenco: [profe9([{en: 'detienen', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'EN EL PATIO', columnas: 3, items: [
          {texto: 'Botella con 2 agujeros', desde: 'botella', icono: 'fluent-emoji:bottle-with-popping-cork'},
          {texto: 'Llénala de agua', desde: 'llenala', icono: 'fluent-emoji:droplet'},
          {texto: 'Déjala caer desde una silla', desde: 'silla', icono: 'fluent-emoji:chair'},
        ]},
        {en: 'detienen', tipo: 'comparar', izq: {titulo: 'QUIETA', icono: 'fluent-emoji:droplet', color: 'turquesa', items: [{texto: 'sale en chorros', desde: 'chorros'}]}, der: {titulo: 'CAYENDO', icono: 'fluent-emoji:down-arrow', color: 'amarillo', desde: 'detienen', items: [{texto: '¡los chorros se detienen!', desde: 'detienen'}]}},
        {en: 'lenta', tipo: 'pildora', texto: 'Grábalo en cámara lenta con el celular', color: 'amarillo'},
      ],
    },
    '08': {
      fondo: 'noche',
      elenco: [profe9([{en: 'bremen', pose: 'senala'}, {en: 'crees', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:vuelo-parabolico', titulo: 'El avión de los vuelos parabólicos (NASA)', pie: '≈ 20 s de ingravidez en cada parábola'},
        {en: 'bremen', tipo: 'cifra', valor: '146 m', texto: 'la torre de caída de Bremen: casi 5 s en caída libre', icono: 'fluent-emoji:building-construction'},
        {en: 'llama', tipo: 'figura', icono: 'fluent-emoji:fire', texto: 'Sin peso, la llama es una esfera azul', tamano: 240},
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Marzo de 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Butch Wilmore y Suni Williams', sufijo: ' días', items: [{texto: 'Misión planeada', valor: 8, color: 'turquesa'}, {texto: 'Duración real', valor: 286, color: 'rojo', desde: 'doscientos'}]},
        {en: 'cuatro', tipo: 'cifra', valor: '4576 órbitas', texto: 'regresaron el 18 de marzo de 2025', icono: 'fluent-emoji:satellite'},
        {en: 'dieciocho', tipo: 'foto', src: 'img:dragon-capsula', titulo: 'Una cápsula Dragon como la del regreso'},
        {en: 'musculos', tipo: 'tarjeta', titulo: 'EL CUERPO SIN PESO', texto: 'Músculos y huesos se debilitan: **2 h de ejercicio diario** y semanas de rehabilitación.', icono: 'fluent-emoji:flexed-biceps', color: 'naranja'},
      ],
    },
    '10': historia9({
      invitado: {nombre: 'Isaac Newton', sub: 'Principia, 1687', pelo: 'peluca', ropa: 'levita', colorRopa: '#5A2A2A', accesorio: 'libro'},
      anio: '1687',
      sub: 'Newton y su cañón',
      globos: [{quien: 'invitado', texto: '🍎 ↓ = 🌙 ↓ ?', en: 'idea', hasta: 'canon'}],
      bloques: [
        {en: 'principia', tipo: 'figura', icono: 'fluent-emoji:green-book', texto: 'Principia (1687)', tamano: 240},
        {en: 'canon', tipo: 'diagrama', titulo: 'El dibujo del cañón', elementos: canon(undefined, undefined, 'vuelta')},
        {en: 'satelite', tipo: 'pildora', texto: 'Casi 300 años antes del primer satélite', color: 'amarillo'},
      ],
    }),
    '11': reto9({
      fondo: 'noche',
      pregunta: 'La estación se detiene en el aire (velocidad cero). ¿Qué pasa?',
      opciones: ['Se queda quieta y ellos flotan', 'Cae a la Tierra, y adentro siguen flotando', 'Los astronautas caen al piso de la estación'],
      correcta: 1,
      en: 'cero',
      respuesta: 'respuesta',
      explica: 'Sin velocidad no hay órbita; caen juntos, así que adentro siguen flotando.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Qué respuesta elegiste antes de verla?', color: 'amarillo'}],
    }),
    '12': cierre9({
      ideas: ['A 400 km la gravedad es del 89 %', 'Flotar = caer junto con la nave', 'Órbita = caer sin tocar el suelo'],
      siguiente: 'El acertijo de Monty Hall',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: 'NO está', color: 'blanco', tamano: 150}, {texto: 'FLOTANDO', tamano: 170}]}],
      idea: [
        {en: 0, tipo: 'cifra', valor: '89 %', texto: 'de gravedad a 400 km', icono: 'fluent-emoji:globe-showing-americas'},
        {en: 'veintisiete', tipo: 'diagrama', elementos: canon(undefined, undefined, 'veintisiete')},
        {en: 'junto', tipo: 'sello', texto: 'CAEN JUNTO CON LA NAVE'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:bottle-with-popping-cork', texto: 'Dos huecos… ¡y la suelto!', tamano: 340}],
      idea: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'QUIETA', icono: 'fluent-emoji:droplet', color: 'turquesa', items: [{texto: 'chorros', desde: 'chorros'}]}, der: {titulo: 'CAYENDO', icono: 'fluent-emoji:down-arrow', color: 'amarillo', desde: 'cae', items: [{texto: 'se detienen', desde: 'detienen'}]}},
        {en: 'estacion', tipo: 'foto', src: 'img:estacion-espacial', titulo: 'Igual que en la estación espacial'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'NO FLOTAN:', tamano: 130}, {texto: '¡CAEN!', color: 'blanco', tamano: 170}, {texto: 'la física de los astronautas', color: 'cian', tamano: 56}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:astronaut'},
  },
};
