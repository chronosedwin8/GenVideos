import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/eratostenes-tierra/manifest.json';
import m1 from '../../../public/los-atemporales/eratostenes-tierra/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/eratostenes-tierra/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo midió Eratóstenes la Tierra con una sombra? · bachillerato 8.º–11.º · blueprint. Equinoccio: sáb 20 mar 2027. */
const MATERIA = 'Trigonometría · 8.º a 11.º';

/** La Tierra con dos ciudades, rayos paralelos y el ángulo en el centro. */
const tierra = (o: {rayos?: string; centro?: string; sombra?: string} = {}): ElementoDiagrama[] => {
  const c: [number, number] = [380, 330];
  const r = 230;
  const pt = (g: number): [number, number] => [c[0] + r * Math.cos((g * Math.PI) / 180), c[1] - r * Math.sin((g * Math.PI) / 180)];
  const siena = pt(0);
  const alej = pt(28);
  return [
    {e: 'circulo', c, r, color: 'blanco', grosor: 5},
    {e: 'texto', en: [siena[0] + 70, siena[1] + 40], texto: 'Siena', color: 'blanco'},
    {e: 'texto', en: [alej[0] + 60, alej[1] - 40], texto: 'Alejandría', color: 'blanco'},
    {e: 'linea', de: [980, siena[1]], a: [siena[0] + 10, siena[1]], flecha: true, color: 'amarillo', grosor: 4, desde: o.rayos},
    {e: 'linea', de: [980, alej[1]], a: [alej[0] + 10, alej[1]], flecha: true, color: 'amarillo', grosor: 4, desde: o.rayos},
    {e: 'texto', en: [860, 80], texto: 'rayos del Sol (paralelos)', color: 'amarillo', desde: o.rayos},
    {e: 'linea', de: alej, a: [alej[0] + 120 * Math.cos((28 * Math.PI) / 180), alej[1] - 120 * Math.sin((28 * Math.PI) / 180)], color: 'cian', grosor: 6, desde: o.sombra},
    {e: 'arco', c: alej, r: 95, de: 0, a: 28, color: 'cian', grosor: 4, texto: '7,2°', desde: o.sombra},
    {e: 'linea', de: c, a: siena, color: 'naranja', grosor: 4, punteado: true, desde: o.centro},
    {e: 'linea', de: c, a: alej, color: 'naranja', grosor: 4, punteado: true, desde: o.centro},
    {e: 'arco', c, r: 130, de: 0, a: 28, color: 'naranja', grosor: 4, texto: '7,2°', desde: o.centro},
  ];
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'eratostenes-tierra',
  id: 'Atemporales-Eratostenes',
  ninos: false,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Medir la Tierra',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:planeta-tierra', titulo: 'Hace más de 2200 años…'},
        {en: 'palo', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Un palo', desde: 'palo', icono: 'fluent-emoji:straight-ruler'},
          {texto: 'Una sombra', desde: 'sombra', icono: 'fluent-emoji:sun'},
          {texto: 'Geometría', desde: 'geometria', icono: 'fluent-emoji:triangular-ruler'},
        ]},
        {en: 'sabado', tipo: 'pildora', texto: 'Este sábado es el equinoccio: ¡puedes repetirlo!', color: 'amarillo'},
      ],
    },
    '02': presentacion9({
      l1: 'Medir la TIERRA',
      l2: 'con una sombra',
      materia: MATERIA,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: haz el cálculo tú mismo', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'pasado',
      elenco: [profe9([{en: 'siena', pose: 'senala'}, {en: 'pregunta', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:biblioteca-alejandria', titulo: 'La biblioteca de Alejandría (recreación)'},
        {en: 'pozos', tipo: 'tarjeta', titulo: 'SIENA (HOY ASUÁN)', texto: 'El día más largo, al mediodía, el Sol iluminaba **el fondo de los pozos**.', icono: 'fluent-emoji:sun', color: 'amarillo'},
        {en: 'pregunta', tipo: 'titulo', lineas: [{texto: '¿Y en Alejandría?', tamano: 120}]},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'La sombra en Alejandría',
      elenco: [profe9([{en: 'gnomon', pose: 'senala'}, {en: 'piensalo', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:gnomon-sombra', titulo: 'Un gnomon: vara vertical y su sombra'},
        {en: 'siete', tipo: 'operacion', pasos: [{expr: 'ángulo ≈ 7,2°', desde: 'siete'}, {expr: '360° ÷ 7,2° = 50', desde: 'trescientos', color: 'amarillo'}]},
        {en: 'curvada', tipo: 'sello', texto: 'SOMBRAS DISTINTAS → TIERRA CURVA', bien: true},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'Rayos paralelos',
      elenco: [profe9([{en: 'alternos', pose: 'senala'}, {en: 'cincuentava', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El mismo ángulo, dos veces', elementos: tierra({rayos: 'paralelos', sombra: 'sombra', centro: 'centro'})},
        {en: 'alternos', tipo: 'pildora', texto: 'Ángulos alternos internos entre paralelas: iguales', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Regla de tres',
      elenco: [profe9([{en: 'tres', pose: 'senala'}, {en: 'palo', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'ALEJANDRÍA → SIENA', pasos: [
          {expr: '7,2° → 5000 estadios', desde: 'cinco'},
          {expr: '360° → 50 × 5000', desde: 'cincuenta'},
          {expr: '= 250 000 estadios', desde: 'doscientos', color: 'amarillo'},
        ]},
        {en: 'depende', tipo: 'barras', titulo: 'Miles de kilómetros (según el estadio)', sufijo: ' mil', items: [
          {texto: 'Una medida del estadio', valor: 39, color: 'turquesa', desde: 'treinta'},
          {texto: 'Otra medida', valor: 46, color: 'naranja', desde: 'cuarenta'},
          {texto: 'Hoy', valor: 40, color: 'verde', desde: 'hoy'},
        ]},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'mito', pose: 'senala'}, {en: 'dibuja', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'sello', texto: '✗ «ANTES CREÍAN QUE ERA PLANA»'},
        {en: 'eclipses', tipo: 'comparar', titulo: 'Los griegos ya lo sabían', izq: {titulo: 'ECLIPSES', icono: 'fluent-emoji:last-quarter-moon', color: 'violeta', items: [{texto: 'sombra curva sobre la Luna', desde: 'eclipses'}]}, der: {titulo: 'BARCOS', icono: 'fluent-emoji:sailboat', color: 'turquesa', desde: 'barcos', items: [{texto: 'se ocultan de abajo hacia arriba', desde: 'barcos'}]}},
        {en: 'complementario', tipo: 'tarjeta', titulo: 'ERROR MATEMÁTICO', texto: 'Medir el ángulo con **el suelo** y no con **la vara**: da el complementario.', icono: 'fluent-emoji:pencil', color: 'rojo'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Equinoccio, sábado 20 de marzo', en: 0.2},
      elenco: [profe9([{en: 'arco', pose: 'senala'}, {en: 'latitud', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'lista', numerada: true, items: [
          {texto: 'Palo de **1 m**, bien vertical (plomada)', desde: 'clava', icono: 'fluent-emoji:straight-ruler'},
          {texto: 'Marca la sombra **cada 5 min**', desde: 'marca', icono: 'fluent-emoji:stopwatch'},
          {texto: 'La más corta = **mediodía solar**', desde: 'corta', icono: 'fluent-emoji:sun'},
        ]},
        {en: 'arco', tipo: 'operacion', pasos: [{expr: 'θ = arctan(sombra ÷ altura)', desde: 'arco', color: 'amarillo'}]},
        {en: 'latitud', tipo: 'pildora', texto: 'En el equinoccio, θ ≈ la latitud de tu ciudad', color: 'amarillo'},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Dos colegios',
      elenco: [profe9([{en: 'regla', pose: 'senala'}, {en: 'videollamada', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Equinoccio, palo de 1 m', izq: {titulo: 'BARRANQUILLA', icono: 'fluent-emoji:sun', color: 'amarillo', items: [{texto: 'sombra ≈ **19 cm**', desde: 'diecinueve'}]}, der: {titulo: 'BOGOTÁ', icono: 'fluent-emoji:sun', color: 'turquesa', desde: 'bogota#2', items: [{texto: 'sombra ≈ **8 cm**', desde: 'ocho'}]}},
        {en: 'seis', tipo: 'operacion', pasos: [
          {expr: 'diferencia ≈ 6,25° · distancia ≈ 695 km', desde: 'seis'},
          {expr: '360 ÷ 6,25 × 695 ≈ 40 000 km', desde: 'cuarenta', color: 'amarillo'},
        ]},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Marzo de 2026', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'PROYECTO ERATÓSTENES · BRASIL', texto: 'Colegios de distintas regiones **midieron sombras** y calcularon la Tierra juntos.', icono: 'fluent-emoji:school', color: 'verde'},
        {en: 'paises', tipo: 'pildora', texto: 'Proyectos parecidos en muchos países, en los equinoccios', color: 'amarillo', capa: true},
        {en: 'escoba', tipo: 'cifra', valor: '≈ 40 000 km', texto: 'con un palo de escoba y una regla', icono: 'fluent-emoji:broom'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Eratóstenes de Cirene', sub: 'Alejandría, siglo III a. C.', pelo: 'corto', colorPelo: '#CFCFCF', barba: 'corta', ropa: 'tunica', colorRopa: '#D9C9A0', accesorio: 'rollo'},
      anio: '−240',
      sub: 'El bibliotecario que lo medía todo',
      globos: [{quien: 'tempo', texto: 'Le decían «Beta», el segundo en todo.', en: 'beta', hasta: 'mapas'}],
      bloques: [
        {en: 'director', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Matemático', desde: 'matematico', icono: 'fluent-emoji:triangular-ruler'},
          {texto: 'Geógrafo', desde: 'geografo', icono: 'fluent-emoji:world-map'},
          {texto: 'Poeta', desde: 'poeta', icono: 'fluent-emoji:scroll'},
        ]},
        {en: 'mapas', tipo: 'tarjeta', titulo: 'UNO DE LOS PRIMEROS MAPAS', texto: 'Con líneas parecidas a nuestras **latitudes y longitudes**.', icono: 'fluent-emoji:world-map', color: 'turquesa'},
        {en: 'criba', tipo: 'tarjeta', titulo: 'LA CRIBA DE ERATÓSTENES', texto: 'Un método para encontrar **números primos** que todavía se enseña.', icono: 'fluent-emoji:input-numbers', color: 'violeta'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: 'Dos ciudades en el mismo meridiano, a 800 km. Diferencia de sombras: 7,2°. ¿Circunferencia del planeta?',
      opciones: ['40 000 km', '5760 km', '111 km'],
      correcta: 0,
      en: 'reto',
      respuesta: 'respuesta',
      explica: '7,2° es 1/50 del círculo: 50 × 800 km = 40 000 km.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Desde qué ciudad mediste y cuánto te dio?', color: 'amarillo'}],
    }),
    '13': cierre9({
      fondo: 'blueprint',
      ideas: ['Rayos paralelos: ángulo de la sombra = ángulo en el centro', 'Ángulo + distancia → regla de tres', 'Repítelo en el equinoccio con un colegio amigo'],
      siguiente: 'Resistencia, condensador y transistor',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      fondo: 'blueprint',
      gancho: [{en: 0, tipo: 'foto', src: 'img:gnomon-sombra', titulo: 'La Tierra… medida con un palo'}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: tierra({rayos: 'sombra', sombra: 'siete', centro: 'cincuentava'})},
        {en: 'cincuenta', tipo: 'operacion', pasos: [{expr: '50 × 5000 estadios', desde: 'cincuenta'}, {expr: '≈ 40 000 km', desde: 'cuarenta', color: 'amarillo'}]},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: 'Este sábado:', color: 'blanco', tamano: 110}, {texto: 'MIDE LA TIERRA', tamano: 130}]}],
      idea: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'BARRANQUILLA', icono: 'fluent-emoji:sun', color: 'amarillo', items: [{texto: '≈ 19 cm', desde: 'diecinueve'}]}, der: {titulo: 'BOGOTÁ', icono: 'fluent-emoji:sun', color: 'turquesa', desde: 'bogota', items: [{texto: '≈ 8 cm', desde: 'ocho'}]}},
        {en: 'regla', tipo: 'cifra', valor: '≈ 40 000 km', texto: 'con una regla de tres', icono: 'fluent-emoji:globe-showing-americas'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'MIDIÓ LA TIERRA', tamano: 110}, {texto: 'CON UN PALO', color: 'blanco', tamano: 130}, {texto: 'hace 2200 años', color: 'cian', tamano: 60}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:globe-showing-europe-africa'},
  },
};
