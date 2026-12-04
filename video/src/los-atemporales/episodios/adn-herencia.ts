import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/adn-herencia/manifest.json';
import m1 from '../../../public/los-atemporales/adn-herencia/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/adn-herencia/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Qué hay en tu ADN y por qué te pareces a tus padres? · bachillerato 8.º–10.º. */
const MATERIA = 'Biología · 8.º a 10.º';

/** Cuadro de Punnett Aa × Aa. */
const punnett = (desde?: string, verde?: string): ElementoDiagrama[] => [
  {e: 'poli', cerrado: true, puntos: [[300, 120], [700, 120], [700, 520], [300, 520]], color: 'blanco', grosor: 5},
  {e: 'linea', de: [500, 120], a: [500, 520], color: 'blanco', grosor: 4},
  {e: 'linea', de: [300, 320], a: [700, 320], color: 'blanco', grosor: 4},
  {e: 'texto', en: [400, 90], texto: 'A', color: 'amarillo', tam: 48},
  {e: 'texto', en: [600, 90], texto: 'a', color: 'verde', tam: 48},
  {e: 'texto', en: [260, 220], texto: 'A', color: 'amarillo', tam: 48},
  {e: 'texto', en: [260, 420], texto: 'a', color: 'verde', tam: 48},
  {e: 'texto', en: [400, 220], texto: 'AA', color: 'amarillo', tam: 56, desde},
  {e: 'texto', en: [600, 220], texto: 'Aa', color: 'amarillo', tam: 56, desde},
  {e: 'texto', en: [400, 420], texto: 'aA', color: 'amarillo', tam: 56, desde},
  {e: 'texto', en: [600, 420], texto: 'aa', color: 'verde', tam: 56, desde},
  {e: 'circulo', c: [600, 420], r: 80, color: 'verde', grosor: 5, desde: verde},
  {e: 'texto', en: [850, 220], texto: '3/4 amarillas', color: 'amarillo', desde: verde},
  {e: 'texto', en: [850, 420], texto: '1/4 verde', color: 'verde', desde: verde},
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'adn-herencia',
  id: 'Atemporales-ADN',
  ninos: false,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'piezas', columnas: 3, items: [
          {texto: 'La nariz de tu papá', desde: 'nariz', icono: 'fluent-emoji:man'},
          {texto: 'Los ojos de tu mamá', desde: 'ojos', icono: 'fluent-emoji:woman'},
          {texto: '¿Y tu hermano?', desde: 'hermano', icono: 'fluent-emoji:boy'},
        ]},
        {en: 'metros', tipo: 'cifra', valor: '≈ 2 m', texto: 'de hilo en cada célula, si lo estiraras', icono: 'fluent-emoji:dna'},
        {en: 'manual', tipo: 'foto', src: 'img:adn-modelo', titulo: 'Tu ADN: el manual de instrucciones'},
      ],
    },
    '02': presentacion9({
      l1: '¿Qué hay en',
      l2: 'tu ADN?',
      materia: MATERIA,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto de probabilidades con arvejas', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'cromosomas', pose: 'senala'}, {en: 'helice', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'VIAJE DE ZOOM', numerada: true, items: [
          {texto: 'Billones de **células**', desde: 'celulas', icono: 'fluent-emoji:microbe'},
          {texto: 'El **núcleo**: centro de control', desde: 'nucleo', icono: 'fluent-emoji:brain'},
          {texto: '**Cromosomas** en forma de X', desde: 'cromosomas', icono: 'fluent-emoji:cross-mark'},
          {texto: 'El hilo: **ADN**', desde: 'hilo#2', icono: 'fluent-emoji:dna'},
        ]},
        {en: 'helice', tipo: 'tarjeta', titulo: 'DOBLE HÉLICE', texto: 'Una **escalera de caracol** torcida sobre sí misma.', icono: 'fluent-emoji:dna', color: 'violeta'},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe9([{en: 'biblioteca', pose: 'senala'}, {en: 'veinte', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'CUATRO LETRAS', columnas: 2, items: [
          {texto: 'A — T', desde: 'emparejan', icono: 'fluent-emoji:link'},
          {texto: 'C — G', desde: 'emparejan', icono: 'fluent-emoji:link'},
        ]},
        {en: 'tres', tipo: 'cifra', valor: '≈ 3000 millones', texto: 'de pares de letras en tu ADN', icono: 'fluent-emoji:books'},
        {en: 'biblioteca', tipo: 'analogia', items: [
          {texto: 'Cromosomas', es: 'tomos', icono: 'fluent-emoji:dna', icono2: 'fluent-emoji:green-book', desde: 'tomos'},
          {texto: 'Genes', es: 'recetas', icono: 'fluent-emoji:dna', icono2: 'fluent-emoji:page-facing-up', desde: 'recetas'},
          {texto: 'Proteínas', es: 'los trabajadores', icono: 'fluent-emoji:flexed-biceps', icono2: 'fluent-emoji:construction-worker', desde: 'proteinas'},
        ]},
        {en: 'veinte', tipo: 'pildora', texto: 'Unos 20 000 genes', color: 'amarillo'},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'clave', expresion: 'sorpresa', pose: 'senala'}, {en: 'especial', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '46 = 23 pares', texto: 'cromosomas en casi todas tus células', icono: 'fluent-emoji:dna'},
        {en: 'clave', tipo: 'comparar', izq: {titulo: 'DE TU MAMÁ', icono: 'fluent-emoji:woman', color: '#E86A9A', items: [{texto: 'óvulo: **23**', desde: 'ovulo'}]}, der: {titulo: 'DE TU PAPÁ', icono: 'fluent-emoji:man', color: 'turquesa', desde: 'espermatozoide', items: [{texto: 'espermatozoide: **23**', desde: 'espermatozoide'}]}},
        {en: 'especial', tipo: 'pildora', texto: 'Par 23: XX o XY', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [profe9([{en: 'tombola', pose: 'senala'}, {en: 'unico', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'AL AZAR, COMO EN UNA TÓMBOLA', texto: 'De cada par, el óvulo o el espermatozoide guarda **solo uno**.', icono: 'fluent-emoji:game-die', color: 'violeta'},
        {en: 'ocho', tipo: 'operacion', pasos: [{expr: '2²³ ≈ 8 millones por persona', desde: 'ocho'}, {expr: '≈ 70 billones por pareja', desde: 'setenta', color: 'amarillo'}]},
        {en: 'intercambian', tipo: 'pildora', texto: '+ los cromosomas intercambian pedacitos', color: 'amarillo', capa: true},
        {en: 'gemelos', tipo: 'figura', icono: 'fluent-emoji:people-hugging', texto: 'Excepción: gemelos idénticos', tamano: 220},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'baraja', pose: 'senala'}, {en: 'azules', expresion: 'sorpresa', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: '✗ MEZCLAR PINTURAS', icono: 'fluent-emoji:artist-palette', color: 'rojo', items: [{texto: 'mitad y mitad', desde: 'mitad'}]}, der: {titulo: '✓ CARTAS DE UNA BARAJA', icono: 'fluent-emoji:joker', color: 'verde', desde: 'baraja', items: [{texto: 'genes completos: unos sí, otros no', desde: 'completos'}]}},
        {en: 'varios', tipo: 'tarjeta', titulo: 'NO HAY UN GEN POR RASGO', texto: 'Ojos: **varios genes**. Estatura: **muchos genes** y la alimentación.', icono: 'fluent-emoji:eye', color: 'turquesa'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · ADN de fresa', en: 0.2},
      elenco: [profe9([{en: 'nube', expresion: 'sorpresa', pose: 'celebra'}, {en: 'inflamable', expresion: 'preocupado', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'lista', numerada: true, items: [
          {texto: '3 fresas + agua + sal + jabón', desde: 'fresas', icono: 'fluent-emoji:strawberry'},
          {texto: 'Aplasta y **cuela**', desde: 'aplasta', icono: 'fluent-emoji:raised-fist'},
          {texto: 'Un adulto agrega **alcohol muy frío**', desde: 'alcohol', icono: 'fluent-emoji:snowflake'},
        ]},
        {en: 'nube', tipo: 'foto', src: 'img:fresas', titulo: 'Aparece una nube de hilos blancos: ¡ADN!'},
        {en: 'inflamable', tipo: 'sello', texto: '⚠ ALCOHOL INFLAMABLE: NADA DE FUEGO'},
      ],
    },
    '09': {
      fondo: 'pizarra',
      elenco: [profe9([{en: 'combinamos', pose: 'senala'}, {en: 'monedas', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:arvejas', titulo: 'Las arvejas de Mendel'},
        {en: 'dominante', tipo: 'comparar', izq: {titulo: 'A · DOMINANTE', icono: 'fluent-emoji:yellow-circle', color: 'amarillo', items: [{texto: 'si está, se ve', desde: 'dominante'}]}, der: {titulo: 'a · RECESIVA', icono: 'fluent-emoji:green-circle', color: 'verde', desde: 'recesiva', items: [{texto: 'solo se ve con dos', desde: 'dos'}]}},
        {en: 'combinamos', tipo: 'diagrama', titulo: 'Cuadro de Punnett: Aa × Aa', elementos: punnett('combinamos', 'tres')},
        {en: 'monedas', tipo: 'pildora', texto: 'Compruébalo: 2 monedas, 40 lanzamientos', color: 'amarillo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:baby', texto: 'KJ: una enfermedad genética grave del hígado', tamano: 240},
        {en: 'filadelfia', tipo: 'tarjeta', titulo: 'UN TRATAMIENTO A SU MEDIDA', texto: 'Diseñado en **unos seis meses** en Filadelfia.', icono: 'fluent-emoji:hospital', color: 'turquesa'},
        {en: 'bases', tipo: 'tarjeta', titulo: 'EDICIÓN DE BASES (CRISPR)', texto: 'Como un **lápiz** que corrige una sola letra del ADN.', icono: 'fluent-emoji:pencil', color: 'violeta'},
        {en: 'febrero', tipo: 'pildora', texto: 'Feb 2025: primera dosis · un solo paciente, hay que seguir estudiando', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Gregor Mendel', sub: 'monasterio, 1865', pelo: 'corto', colorPelo: '#6A5A4A', ropa: 'levita', colorRopa: '#2A2A2A', gafas: true, accesorio: 'libro'},
      anio: '1865',
      sub: 'Arvejas y una fotografía',
      globos: [{quien: 'invitado', texto: '🟡🟡🟡 : 🟢', en: 'unidades', hasta: 'atencion'}],
      bloques: [
        {en: 'cultivo', tipo: 'foto', src: 'img:arvejas', titulo: 'Miles de plantas de arveja'},
        {en: 'unidades', tipo: 'tarjeta', titulo: 'MENDEL · 1865', texto: 'Los rasgos pasan en **unidades** (genes), y unos dominan sobre otros.', icono: 'fluent-emoji:seedling', color: 'verde'},
        {en: 'franklin', tipo: 'tarjeta', titulo: 'ROSALIND FRANKLIN · 1952', texto: 'La **Fotografía 51**, con rayos X, ayudó a descubrir la doble hélice (1953).', icono: 'fluent-emoji:camera', color: 'violeta'},
      ],
    }),
    '12': reto9({
      fondo: 'pizarra',
      pregunta: 'Dos arvejas amarillas, las dos Aa. ¿Probabilidad de una semilla hija verde?',
      opciones: ['0 %', '25 %', '50 %'],
      correcta: 1,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'Solo 1 de las 4 combinaciones es aa.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [
        {en: 'extra', tipo: 'pildora', texto: 'Extra: AA × aa → ¿cuántas verdes?', color: 'amarillo'},
        {en: 'curioso', tipo: 'pildora', texto: '💬 ¿Qué rasgo curioso heredaste?', color: 'amarillo', abajo: true},
      ],
    }),
    '13': cierre9({
      ideas: ['ADN: 4 letras, cromosomas y genes', '23 de mamá y 23 de papá', 'Combinaciones al azar: cada hermano es único'],
      siguiente: 'Compuertas lógicas: cómo decide un circuito',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'foto', src: 'img:fresas', titulo: 'ADN… ¡de fresa!'}],
      idea: [
        {en: 0, tipo: 'lista', items: [
          {texto: 'Fresas + agua + sal + jabón', desde: 'aplasta', icono: 'fluent-emoji:strawberry'},
          {texto: 'Cuela la mezcla', desde: 'cuela', icono: 'fluent-emoji:cup-with-straw'},
          {texto: 'Alcohol muy frío (un adulto)', desde: 'alcohol', icono: 'fluent-emoji:snowflake'},
        ]},
        {en: 'nube', tipo: 'figura', icono: 'fluent-emoji:dna', texto: 'Millones de hebras de ADN', tamano: 300},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:people-hugging', texto: '¿Por qué tu hermano no se parece a ti?', tamano: 320}],
      idea: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'MAMÁ', icono: 'fluent-emoji:woman', color: '#E86A9A', items: [{texto: '23', desde: 'mama'}]}, der: {titulo: 'PAPÁ', icono: 'fluent-emoji:man', color: 'turquesa', desde: 'papa', items: [{texto: '23', desde: 'papa'}]}},
        {en: 'ocho', tipo: 'cifra', valor: '+ 8 millones', texto: 'de combinaciones por persona', icono: 'fluent-emoji:game-die'},
        {en: 'unico', tipo: 'sello', texto: 'CADA HERMANO ES ÚNICO', bien: true},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿POR QUÉ TE', tamano: 120}, {texto: 'PARECES?', color: 'blanco', tamano: 160}, {texto: 'lo que dice tu ADN', color: 'cian', tamano: 60}],
    personaje: 'profe',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:dna'},
  },
};
