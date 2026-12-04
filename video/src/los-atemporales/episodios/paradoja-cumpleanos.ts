import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/paradoja-cumpleanos/manifest.json';
import m1 from '../../../public/los-atemporales/paradoja-cumpleanos/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/paradoja-cumpleanos/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* La paradoja del cumpleaños · bachillerato 9.º–11.º. Supuestos: 365 días, uniformes, sin gemelos. Distingue «dos cualesquiera» de «el mío». */
const MATERIA = 'Probabilidad · 9.º a 11.º';

/** Curva P(n) = 1 − ∏(365−k)/365. */
const curva = (desde?: string): ElementoDiagrama[] => {
  const p = (n: number) => {
    let q = 1;
    for (let k = 0; k < n; k++) q *= (365 - k) / 365;
    return 1 - q;
  };
  const x = (n: number) => 100 + n * 11;
  const y = (v: number) => 520 - v * 420;
  return [
    {e: 'linea', de: [100, 520], a: [900, 520], color: 'blanco', grosor: 3},
    {e: 'linea', de: [100, 520], a: [100, 80], color: 'blanco', grosor: 3},
    {e: 'texto', en: [500, 575], texto: 'personas en el grupo', color: 'blanco'},
    {e: 'linea', de: [100, y(0.5)], a: [900, y(0.5)], color: 'blanco', punteado: true, grosor: 2},
    {e: 'texto', en: [80, y(0.5)], texto: '50 %', color: 'blanco', ancla: 'end'},
    {e: 'poli', puntos: Array.from({length: 71}, (_, n) => [x(n), y(p(n))] as [number, number]), color: 'amarillo', grosor: 6, desde},
    {e: 'circulo', c: [x(23), y(p(23))], r: 12, color: 'rojo', relleno: true, desde},
    {e: 'texto', en: [x(23) + 20, y(p(23)) + 40], texto: '23 → 50,7 %', color: 'rojo', ancla: 'start', desde},
    {e: 'texto', en: [x(50), y(p(50)) - 30], texto: '50 → 97 %', color: 'cian', desde},
  ];
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'paradoja-cumpleanos',
  id: 'Atemporales-Cumpleanos',
  ninos: false,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:aula-examen', titulo: '23 estudiantes'},
        {en: 'imposible', tipo: 'titulo', lineas: [{texto: '¿Dos con el', color: 'blanco', tamano: 110}, {texto: 'MISMO DÍA?', tamano: 150}]},
        {en: 'real', tipo: 'cifra', valor: '50,7 %', texto: 'con 23 personas · más del 70 % con 30', icono: 'fluent-emoji:birthday-cake'},
      ],
    },
    '02': presentacion9({
      l1: 'La paradoja del',
      l2: 'CUMPLEAÑOS',
      materia: MATERIA,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto con un salón de 30', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe9([{en: 'reglas', pose: 'senala'}, {en: 'importante', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'SUPONEMOS', numerada: true, items: [
          {texto: 'El año tiene **365 días** (sin el 29 de febrero)', desde: 'primero', icono: 'fluent-emoji:calendar'},
          {texto: 'Todos los días son **igual de probables**', desde: 'segundo', icono: 'fluent-emoji:balance-scale'},
          {texto: 'No hay **gemelos**', desde: 'tercero', icono: 'fluent-emoji:people-hugging'},
        ]},
        {en: 'importante', tipo: 'comparar', izq: {titulo: 'LA PREGUNTA', icono: 'fluent-emoji:people-hugging', color: 'verde', items: [{texto: '¿**dos cualesquiera** coinciden?', desde: 'cualesquiera'}]}, der: {titulo: 'OTRA PREGUNTA', icono: 'fluent-emoji:index-pointing-at-the-viewer', color: 'naranja', desde: 'tu', items: [{texto: '¿alguien cumple **el mismo día que tú**?', desde: 'tu'}]}},
      ],
    },
    '04': {
      fondo: 'pizarra',
      elenco: [profe9([{en: 'veintitres#2', pose: 'senala'}, {en: 'loco', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Personas → parejas', sufijo: ' parejas', items: [
          {texto: '2 personas', valor: 1, color: 'turquesa', desde: 'sola'},
          {texto: '3 personas', valor: 3, color: 'turquesa', desde: 'tres#2'},
          {texto: '4 personas', valor: 6, color: 'turquesa', desde: 'seis'},
          {texto: '23 personas', valor: 253, color: 'amarillo', desde: 'doscientas'},
        ]},
        {en: 'quinientos', tipo: 'operacion', pasos: [{expr: '23 × 22 ÷ 2 = 253', desde: 'quinientos', color: 'amarillo'}]},
      ],
    },
    '05': {
      fondo: 'pizarra',
      elenco: [profe9([{en: 'contrario', pose: 'senala'}, {en: 'dado', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'EL COMPLEMENTO', texto: 'Calcula lo **contrario**: que todos cumplan en días diferentes.', icono: 'fluent-emoji:counterclockwise-arrows-button', color: 'violeta'},
        {en: 'entonces', tipo: 'operacion', pasos: [{expr: 'P(alguna coincidencia) = 1 − P(ninguna)', desde: 'entonces', color: 'amarillo'}]},
        {en: 'dado', tipo: 'figura', icono: 'fluent-emoji:game-die', texto: '¿Al menos un 6 en dos lanzamientos?', sub: '1 − (5/6)² ≈ 31 %', tamano: 220},
      ],
    },
    '06': {
      fondo: 'noche',
      elenco: [profe9([{en: 'multiplicamos', pose: 'senala'}, {en: 'curva', expresion: 'sorpresa', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'PASO A PASO', pasos: [
          {expr: '365/365 · 364/365 · 363/365 · …', desde: 'segunda'},
          {expr: '… · 343/365 ≈ 0,493', desde: 'multiplicamos'},
          {expr: '1 − 0,493 = 50,7 %', desde: 'siete', color: 'amarillo'},
        ]},
        {en: 'curva', tipo: 'diagrama', titulo: 'La curva', elementos: curva('curva')},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'fija', pose: 'senala'}, {en: 'estalla', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'sello', texto: '✗ «LA MITAD DE 365: 183 PERSONAS»'},
        {en: 'confusion', tipo: 'comparar', titulo: 'Con 23 personas', izq: {titulo: 'DOS CUALESQUIERA', icono: 'fluent-emoji:people-hugging', color: 'verde', items: [{texto: '**50,7 %** (253 parejas)', desde: 'confusion'}]}, der: {titulo: 'EL MISMO DÍA QUE TÚ', icono: 'fluent-emoji:index-pointing-at-the-viewer', color: 'naranja', desde: 'cinco', items: [{texto: '**5,9 %** (22 parejas)', desde: 'cinco'}]}},
        {en: 'estalla', tipo: 'pildora', texto: 'Mi prueba anual: un salón de 30 (70 % no es 100 %)', color: 'amarillo'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · 20 salones en una hoja de cálculo', en: 0.2},
      elenco: [profe9([{en: 'nueve', pose: 'senala'}, {en: 'coinciden', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'pizarra', titulo: 'EN LA HOJA DE CÁLCULO', lineas: [
          {texto: '=ALEATORIO.ENTRE(1;365)  × 23 celdas', desde: 'aleatorio', color: 'cian'},
          {texto: '=CONTAR.SI(…) > 1 → ¿coincidencia?', desde: 'contar', color: 'amarillo'},
          {texto: 'F9 → un grupo nuevo · 20 veces', desde: 'nueve'},
        ]},
        {en: 'simule', tipo: 'barras', titulo: 'Coincidencias', sufijo: ' %', items: [{texto: 'Teoría', valor: 50.7, color: 'turquesa'}, {texto: 'Mi simulación (20 000 grupos)', valor: 51, color: 'amarillo', desde: 'cincuenta'}]},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'uniformes', pose: 'senala'}, {en: 'hash', expresion: 'sorpresa', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'FECHAS REALES', texto: 'Hay meses con más nacimientos: la probabilidad **sube un poquito**. Nuestro cálculo es el **caso mínimo**.', icono: 'fluent-emoji:baby', color: 'turquesa'},
        {en: 'hash', tipo: 'tarjeta', titulo: 'CIBERSEGURIDAD', texto: 'Huellas digitales (**hash**): encontrar dos iguales es más fácil de lo que parece. El **ataque de cumpleaños**.', icono: 'fluent-emoji:locked', color: 'rojo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Mundial 2026', en: 0.2},
      elenco: [tempo9('izq', [{en: 'hagamos', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:estadio-futbol', titulo: '48 selecciones · 26 jugadores cada una'},
        {en: 'sesenta', tipo: 'cifra', valor: '≈ 60 %', texto: 'de que en una selección dos cumplan el mismo día', icono: 'fluent-emoji:soccer-ball'},
        {en: 'veintinueve', tipo: 'cifra', valor: '≈ 29 de 48', texto: 'selecciones con al menos una pareja (si las fechas fueran uniformes)', icono: 'fluent-emoji:birthday-cake'},
        {en: 'proyecto', tipo: 'pildora', texto: 'Proyecto: revisa las listas oficiales y compara', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Richard von Mises', sub: 'Austria, 1939', pelo: 'calvo', ropa: 'traje', colorRopa: '#3A3A4A', gafas: true, accesorio: 'libro'},
      anio: '1939',
      sub: 'Un problema de café',
      globos: [{quien: 'invitado', texto: '🎂 + 🎂 = ?', en: 'publico', hasta: 'entonces'}],
      bloques: [
        {en: 'exactitud', tipo: 'tarjeta', titulo: '¿QUIÉN LO PLANTEÓ?', texto: 'Se atribuye a **Harold Davenport** (≈ 1927), que no lo publicó.', icono: 'fluent-emoji:hot-beverage', color: 'naranja'},
        {en: 'publico', tipo: 'tarjeta', titulo: 'VON MISES · 1939', texto: 'Publicó un **análisis** del problema.', icono: 'fluent-emoji:page-facing-up', color: 'violeta'},
        {en: 'leccion', tipo: 'sello', texto: 'NUESTRA INTUICIÓN NO SABE CONTAR PAREJAS'},
      ],
    }),
    '12': reto9({
      fondo: 'pizarra',
      pregunta: 'Un salón de 30 estudiantes. ¿Probabilidad de que al menos dos cumplan el mismo día?',
      opciones: ['≈ 8 %', '≈ 50 %', '≈ 71 %'],
      correcta: 2,
      en: 'reto',
      respuesta: 'respuesta',
      explica: '435 parejas → ≈ 70 %. Que alguien cumpla el mismo día que TÚ: solo ≈ 7,6 %.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Encontraron una pareja en tu salón?', color: 'amarillo'}],
    }),
    '13': cierre9({
      ideas: ['23 personas = 253 parejas → más del 50 %', 'Complemento: 1 − P(nadie coincide)', '«Dos cualesquiera» ≠ «el mismo día que tú»'],
      siguiente: 'La altura de un avión desde dos puntos',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '23', tamano: 280}, {texto: 'personas → 50 %', color: 'blanco', tamano: 90}]}],
      idea: [
        {en: 0, tipo: 'cifra', valor: '253', texto: 'parejas posibles', icono: 'fluent-emoji:people-hugging'},
        {en: 'restas', tipo: 'operacion', pasos: [{expr: '1 − P(todos diferentes)', desde: 'restas'}, {expr: '= 50,7 %', desde: 'cincuenta#2', color: 'amarillo'}]},
        {en: 'suponiendo', tipo: 'pildora', texto: '365 días igual de probables, sin 29 de febrero', color: 'amarillo', capa: true},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'foto', src: 'img:estadio-futbol', titulo: '26 jugadores'}],
      idea: [
        {en: 0, tipo: 'cifra', valor: '≈ 60 %', texto: '325 parejas posibles', icono: 'fluent-emoji:soccer-ball'},
        {en: 'veintinueve', tipo: 'cifra', valor: '≈ 29 de 48', texto: 'selecciones con cumpleañeros repetidos', icono: 'fluent-emoji:birthday-cake'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '23 PERSONAS', tamano: 110}, {texto: '¡50 %!', color: 'blanco', tamano: 140}, {texto: 'la paradoja del cumpleaños', color: 'cian', tamano: 50}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:birthday-cake'},
  },
};
