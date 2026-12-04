import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/girasoles-fibonacci/manifest.json';
import m1 from '../../../public/los-atemporales/girasoles-fibonacci/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/girasoles-fibonacci/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Por qué los girasoles forman espirales? Fibonacci · primaria 4.º–6.º. */
const MATERIA = 'Matemáticas · 4.º a 6.º';

/** Semillas que nacen girando `ang` grados (filotaxis de Vogel). */
const semillas = (ang: number, n: number, color: string, desde?: string): ElementoDiagrama[] =>
  Array.from({length: n}, (_, k) => {
    const r = 11 * Math.sqrt(k + 1);
    const a = (k * ang * Math.PI) / 180;
    return {e: 'circulo', c: [500 + r * Math.cos(a), 300 + r * Math.sin(a)], r: 5, relleno: true, color, grosor: 2, desde} as ElementoDiagrama;
  });

/** Espiral de cuadrados de Fibonacci (1, 1, 2, 3, 5, 8) en el lienzo. */
const cuadrosFib = (): ElementoDiagrama[] => {
  const u = 34;
  const cuad = [[0, 0, 1], [1, 0, 1], [0, 1, 2], [2, 0, 3], [-3, -2, 5], [-3, 3, 8]] as const;
  const x0 = 520;
  const y0 = 190;
  const cues = ['cuadradito', 'otro', 'dos', 'tres', 'cinco', 'ocho'];
  return cuad.map(([x, y, s], i) => ({e: 'poli', cerrado: true, puntos: [[x0 + x * u, y0 + y * u], [x0 + (x + s) * u, y0 + y * u], [x0 + (x + s) * u, y0 + (y + s) * u], [x0 + x * u, y0 + (y + s) * u]], color: i > 3 ? 'amarillo' : 'blanco', desde: cues[i]}) as ElementoDiagrama);
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'girasoles-fibonacci',
  id: 'Atemporales-Girasoles',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [nino9('sofi', 'izq', [{en: 'familia', expresion: 'feliz', pose: 'celebra'}], {expresion: 'sorpresa', pose: 'senala'})],
      globos: [{quien: 'sofi', texto: '¡Hay espirales para los dos lados!', en: 'izquierda', hasta: 'cuentas'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:girasol-centro', titulo: 'El centro de un girasol'},
        {en: 'cuentas', tipo: 'comparar', izq: {titulo: 'A LA IZQUIERDA', icono: 'fluent-emoji:counterclockwise-arrows-button', color: 'naranja', items: [{texto: '**34** espirales', desde: 'treinta'}]}, der: {titulo: 'A LA DERECHA', icono: 'fluent-emoji:clockwise-vertical-arrows', color: 'verde', desde: 'cincuenta', items: [{texto: '**55** espirales', desde: 'cincuenta'}]}},
        {en: 'familia', tipo: 'titulo', lineas: [{texto: 'Una familia de', color: 'blanco', tamano: 100}, {texto: 'NÚMEROS famosa', tamano: 130}]},
      ],
    },
    '02': presentacion9({
      l1: 'Los girasoles y',
      l2: 'FIBONACCI',
      materia: MATERIA,
      nino: 'mateo',
      globo: {texto: '¿Las flores saben matemáticas?', en: 'pregunta', hasta: 'hoy'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: ¿qué número sigue?', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'claro',
      elenco: [profe9([{en: 'detectives', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'SUCESIÓN', texto: 'Números **en orden** que siguen una **regla**.', icono: 'fluent-emoji:input-numbers', color: 'naranja'},
        {en: 'dos', tipo: 'operacion', pasos: [{expr: '2, 4, 6, 8…', desde: 'dos', nota: 'regla: sumar 2'}, {expr: '1, 2, 4, 8…', desde: 'duplicar', nota: 'regla: duplicar'}]},
        {en: 'detectives', tipo: 'figura', icono: 'fluent-emoji:detective', texto: 'Un juego de detectives', sub: 'busca la regla y adivina el siguiente', tamano: 240},
      ],
    },
    '04': {
      fondo: 'claro',
      elenco: [profe9([{en: 'mira', expresion: 'sorpresa', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LA REGLA DE FIBONACCI', texto: 'Cada número es **la suma de los dos anteriores**.', icono: 'fluent-emoji:plus', color: 'violeta'},
        {en: 'uno#3', tipo: 'operacion', pasos: [
          {expr: '1 + 1 = 2', desde: 'uno#3'},
          {expr: '1 + 2 = 3', desde: 'tres'},
          {expr: '2 + 3 = 5 · 3 + 5 = 8', desde: 'cinco'},
          {expr: '5 + 8 = 13 · 8 + 13 = 21', desde: 'trece'},
        ]},
        {en: 'mira', tipo: 'titulo', lineas: [{texto: '…21, 34, 55', tamano: 140}, {texto: '¡los del girasol!', color: 'blanco', tamano: 90}]},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe9([{en: 'pinas', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'FIBONACCI EN LAS PLANTAS', columnas: 3, items: [
          {texto: '3 pétalos', sub: 'lirio', desde: 'lirios', icono: 'fluent-emoji:tulip'},
          {texto: '5 pétalos', sub: 'flor del limón', desde: 'limon', icono: 'fluent-emoji:cherry-blossom'},
          {texto: '13, 21 o 34', sub: 'margaritas', desde: 'margaritas', icono: 'fluent-emoji:blossom'},
        ]},
        {en: 'pinas', tipo: 'foto', src: 'img:pina-pino', titulo: 'Piña de pino: 8 y 13 espirales'},
        {en: 'girasoles', tipo: 'pildora', texto: 'Girasoles: 34 y 55, o 55 y 89 · ¡siempre vecinos!', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'noche',
      elenco: [profe9([{en: 'oro', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Por qué', color: 'blanco', tamano: 110}, {texto: 'ESPIRALES?', tamano: 150}]},
        {en: 'cuarto', tipo: 'diagrama', titulo: 'Girando un cuarto de vuelta (90°)', elementos: semillas(90, 140, 'rojo', 'cuarto')},
        {en: 'oro', tipo: 'diagrama', titulo: 'Girando 137,5°: ¡el ángulo de oro!', elementos: semillas(137.508, 260, 'amarillo', 'oro')},
        {en: 'caben', tipo: 'pildora', texto: 'Así caben MÁS semillas en el mismo espacio', color: 'verde'},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'clases', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'celebra'})],
      globos: [{quien: 'mateo', texto: '¡Todas las flores del mundo son Fibonacci!', en: 'segundo', hasta: 'estudio'}],
      bloques: [
        {en: 0, tipo: 'operacion', pasos: [{expr: '1, 1, 2, 4, 6…', desde: 'escribio', nota: '✗ eso es sumar 2', color: 'rojo'}, {expr: '1 + 2 = 3, no 4', desde: 'tres'}]},
        {en: 'estudio', tipo: 'barras', titulo: 'Más de 600 girasoles contados', sufijo: ' %', items: [{texto: 'Cumplen Fibonacci', valor: 80, color: 'verde'}, {texto: 'No cumplen', valor: 20, color: 'rojo', desde: 'cinco'}]},
        {en: 'clases', tipo: 'tarjeta', titulo: 'COMO CIENTÍFICOS', texto: 'Si te sale **12**, no lo borras: **cuentas otra vez**.', icono: 'fluent-emoji:microscope', color: 'turquesa'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'MISIÓN · Cuenta las espirales', en: 0.2},
      elenco: [profe9([{en: 'marcador', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'sofi', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'sofi', texto: '¡Ocho y trece! ¡Fibonacci!', en: 'sofi', hasta: 'otro'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:pina-pino', titulo: 'Una piña de pino'},
        {en: 'marcador', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Marca la escama inicial', desde: 'marcador', icono: 'fluent-emoji:pen'},
          {texto: 'Cuenta hacia la derecha', desde: 'derecha', icono: 'fluent-emoji:right-arrow'},
          {texto: 'Cuenta hacia la izquierda', desde: 'izquierda', icono: 'fluent-emoji:left-arrow'},
        ]},
        {en: 'excepcion', tipo: 'pildora', texto: '¿Otro número? ¡Encontraste una excepción!', color: 'amarillo'},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Espiral de Fibonacci',
      elenco: [profe9([{en: 'espiral', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Cuadrados de Fibonacci', elementos: [
          ...cuadrosFib(),
          {e: 'arco', c: [554, 224], r: 34, de: 90, a: 180, color: 'cian', grosor: 6, desde: 'circulo'},
          {e: 'arco', c: [554, 224], r: 68, de: 180, a: 270, color: 'cian', grosor: 6, desde: 'circulo'},
          {e: 'arco', c: [588, 190], r: 102, de: 270, a: 360, color: 'cian', grosor: 6, desde: 'espiral'},
          {e: 'arco', c: [520, 190], r: 170, de: 0, a: 90, color: 'cian', grosor: 6, desde: 'espiral'},
        ]},
        {en: 'caracoles', tipo: 'foto', src: 'img:nautilo', titulo: 'Como la concha de un caracol de mar'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:sauropod', texto: 'La época de los dinosaurios', tamano: 260},
        {en: 'araucaria', tipo: 'tarjeta', titulo: 'PIÑAS FÓSILES DE ARAUCARIA', texto: 'Del **Jurásico**: más de **160 millones** de años.', icono: 'fluent-emoji:evergreen-tree', color: 'verde', fuente: 'Annals of Botany, 2025'},
        {en: 'escaner', tipo: 'figura', icono: 'fluent-emoji:magnifying-glass-tilted-right', texto: 'Un escáner para verlas por dentro', sub: 'las semillas, en espiral', tamano: 240},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Leonardo de Pisa', sub: '«Fibonacci», 1202', pelo: 'tocado', colorPelo: '#8A2E2E', ropa: 'tunica', colorRopa: '#4A6A8A', accesorio: 'libro'},
      anio: '1202',
      sub: 'Los conejos de Fibonacci',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¿Una sucesión por unos conejos?', en: 'rie', hasta: 'importante'}],
      bloques: [
        {en: 'conejos', tipo: 'operacion', titulo: 'Parejas de conejos cada mes', pasos: [{expr: '1, 1, 2, 3, 5, 8…', desde: 'respuesta'}]},
        {en: 'importante', tipo: 'comparar', titulo: 'Y algo todavía más importante', izq: {titulo: 'ANTES', icono: 'fluent-emoji:classical-building', color: 'naranja', items: [{texto: 'XXVII', desde: 'importante'}]}, der: {titulo: 'DESPUÉS', icono: 'fluent-emoji:input-numbers', color: 'verde', desde: 'cero', items: [{texto: '27', desde: 'cero'}]}},
      ],
    }),
    '12': reto9({
      pregunta: '¿Qué número sigue? 1, 1, 2, 3, 5, 8, 13, 21…',
      opciones: ['29', '34', '42'],
      correcta: 1,
      en: 'sigue',
      respuesta: 'respuesta',
      explica: '13 + 21 = 34',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'cuidado', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Veintiuno más ocho, veintinueve!', en: 'mateo', hasta: 'cuidado'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'RETO EXTRA', texto: '¿Qué número sigue después del **34**? Y busca una flor o fruta con espirales.', icono: 'fluent-emoji:notebook', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['Fibonacci: cada número = suma de los dos anteriores', 'Las semillas giran 137,5° y forman espirales', 'Muchas plantas cumplen, pero no todas'],
      siguiente: '¿Cómo producen luz las luciérnagas?',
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
      gancho: [{en: 0, tipo: 'foto', src: 'img:girasol-centro', titulo: 'Un código secreto'}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: semillas(137.508, 300, 'amarillo')},
        {en: 'treinta', tipo: 'cifra', valor: '34 y 55', texto: 'espirales hacia cada lado', icono: 'fluent-emoji:sunflower'},
        {en: 'uno', tipo: 'operacion', pasos: [{expr: '1, 1, 2, 3, 5, 8…', desde: 'uno'}]},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '1, 1, 2, 3,', tamano: 140}, {texto: '5, 8… ¿?', color: 'blanco', tamano: 150}]}],
      idea: [
        {en: 0, tipo: 'operacion', pasos: [{expr: '5 + 8 = 13', desde: 'cinco'}, {expr: '8 + 13 = 21', desde: 'ocho#2'}]},
        {en: 'conejos', tipo: 'figura', icono: 'fluent-emoji:rabbit', texto: 'Nació con un problema de conejos', tamano: 300},
        {en: 'flores', tipo: 'figura', icono: 'fluent-emoji:sunflower', texto: 'Hoy está en flores y piñas', tamano: 300},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'EL CÓDIGO', tamano: 120}, {texto: 'DEL GIRASOL', color: 'blanco', tamano: 120}, {texto: '1, 1, 2, 3, 5, 8…', color: 'cian', tamano: 64}],
    personaje: 'sofi',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:sunflower'},
    insignia: 'PARA NIÑOS',
  },
};
