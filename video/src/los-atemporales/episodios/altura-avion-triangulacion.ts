import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/altura-avion-triangulacion/manifest.json';
import m1 from '../../../public/los-atemporales/altura-avion-triangulacion/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/altura-avion-triangulacion/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo calcular la altura de un avión desde dos puntos? · bachillerato 10.º–11.º · blueprint.
   Triangulación con dos observadores (los pilotos usan altímetro, radioaltímetro y GPS). h = b / (cot α + cot β). */
const MATERIA = 'Trigonometría · 10.º y 11.º';

/** A y B en el suelo, el avión arriba, entre los dos (α = 45°, β = 60°, a escala). */
const triangulacion = (o: {miradaA?: string; miradaB?: string; altura?: string; pedazos?: string; numeros?: boolean} = {}): ElementoDiagrama[] => {
  const A: [number, number] = [120, 520];
  const B: [number, number] = [880, 520];
  // h = 760 / (1 + 0,577) ≈ 482 px; el pie queda a 482 px de A.
  const P: [number, number] = [602, 38];
  const pie: [number, number] = [602, 520];
  return [
    {e: 'linea', de: [60, 520], a: [940, 520], color: 'blanco', grosor: 3},
    {e: 'cota', de: [A[0], 570], a: [B[0], 570], texto: o.numeros ? 'base = 16 km' : 'base (conocida)', separa: 0},
    {e: 'texto', en: [A[0], 495], texto: 'A', color: 'cian', tam: 44},
    {e: 'texto', en: [B[0], 495], texto: 'B', color: 'cian', tam: 44},
    {e: 'icono', en: P, icono: 'fluent-emoji:airplane', tam: 70},
    {e: 'linea', de: A, a: P, color: 'amarillo', grosor: 5, desde: o.miradaA},
    {e: 'arco', c: A, r: 90, de: 0, a: 45, color: 'amarillo', grosor: 4, texto: o.numeros ? '45°' : 'α', desde: o.miradaA},
    {e: 'linea', de: B, a: P, color: 'naranja', grosor: 5, desde: o.miradaB},
    {e: 'arco', c: B, r: 90, de: 120, a: 180, color: 'naranja', grosor: 4, texto: o.numeros ? '60°' : 'β', desde: o.miradaB},
    {e: 'linea', de: P, a: pie, color: 'verde', grosor: 4, punteado: true, desde: o.altura},
    {e: 'texto', en: [640, 300], texto: o.numeros ? 'h ≈ 10,1 km' : 'h', color: 'verde', ancla: 'start', tam: 40, desde: o.altura},
    {e: 'poli', puntos: [[572, 520], [572, 490], [602, 490]], color: 'blanco', grosor: 3, desde: o.altura},
    {e: 'texto', en: [330, 470], texto: 'h · cot α', color: 'amarillo', desde: o.pedazos},
    {e: 'texto', en: [715, 470], texto: 'h · cot β', color: 'naranja', desde: o.pedazos},
  ];
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'altura-avion-triangulacion',
  id: 'Atemporales-Avion',
  ninos: false,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Altura de un avión',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:avion-estela', titulo: '¿A qué altura vuela?'},
        {en: 'amigo', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Tú', desde: 'amigo', icono: 'fluent-emoji:person-standing'},
          {texto: 'Un amigo', desde: 'distintos', icono: 'fluent-emoji:person-standing'},
          {texto: 'Un ángulo cada uno', desde: 'angulo', icono: 'fluent-emoji:triangular-ruler'},
        ]},
        {en: 'triangulacion', tipo: 'titulo', lineas: [{texto: 'TRIANGULACIÓN', tamano: 150}]},
      ],
    },
    '02': presentacion9({
      l1: 'La altura de un AVIÓN',
      l2: 'desde dos puntos',
      materia: MATERIA,
      tamano2: 110,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto con dos ángulos iguales', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'Un solo ángulo no basta',
      elenco: [profe9([{en: 'linea', pose: 'senala'}, {en: 'cruzan', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Una línea de mirada', elementos: [
          {e: 'linea', de: [60, 520], a: [940, 520], color: 'blanco', grosor: 3},
          {e: 'linea', de: [120, 520], a: [900, 70], color: 'amarillo', grosor: 5},
          {e: 'icono', en: [330, 400], icono: 'fluent-emoji:airplane', tam: 60, desde: 'cerca'},
          {e: 'icono', en: [770, 145], icono: 'fluent-emoji:airplane', tam: 60, desde: 'lejos'},
          {e: 'texto', en: [330, 340], texto: '¿cerca y bajo?', color: 'cian', desde: 'cerca'},
          {e: 'texto', en: [770, 90], texto: '¿lejos y alto?', color: 'cian', desde: 'lejos'},
        ]},
        {en: 'otra', tipo: 'sello', texto: 'SE NECESITA OTRA LÍNEA QUE SE CRUCE', bien: true},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Dos observadores',
      elenco: [profe9([{en: 'base', pose: 'senala'}, {en: 'truco', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Dos triángulos con la misma altura', elementos: triangulacion({miradaA: 'alfa', miradaB: 'beta', altura: 'debajo', pedazos: 'pedazos'})},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'La fórmula',
      elenco: [profe9([{en: 'cotangente', pose: 'senala'}, {en: 'despejamos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'TRIANGULACIÓN', pasos: [
          {expr: 'pedazo A = h · cot α', desde: 'tangente'},
          {expr: 'pedazo B = h · cot β', desde: 'mismo'},
          {expr: 'base = h · (cot α + cot β)', desde: 'sumamos'},
          {expr: 'h = base ÷ (cot α + cot β)', desde: 'despejamos', color: 'amarillo'},
        ]},
        {en: 'cotangente', tipo: 'pildora', texto: 'cot θ = 1 ÷ tan θ', color: 'amarillo', capa: true},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Ejemplo con números',
      elenco: [profe9([{en: 'telefono', pose: 'senala'}, {en: 'comerciales', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: '16 km · 45° · 60°', elementos: triangulacion({numeros: true, altura: 'sumamos'})},
        {en: 'sumamos', tipo: 'operacion', pasos: [
          {expr: 'cot 45° + cot 60° = 1 + 0,577', desde: 'sumamos'},
          {expr: '16 ÷ 1,577 ≈ 10,1 km', desde: 'dieciseis#2', color: 'amarillo'},
        ]},
      ],
    },
    '07': {
      fondo: 'blueprint',
      plano: 'Ley de senos',
      elenco: [profe9([{en: 'senos', pose: 'senala'}, {en: 'caminos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'OTRO CAMINO', pasos: [
          {expr: 'ángulo del avión = 180° − α − β = 75°', desde: 'tercer'},
          {expr: 'AP = base · sen β ÷ sen 75°', desde: 'senos'},
          {expr: 'h = AP · sen α ≈ 10,1 km', desde: 'despues', color: 'amarillo'},
        ]},
        {en: 'caminos', tipo: 'sello', texto: 'DOS CAMINOS, LA MISMA RESPUESTA', bien: true},
      ],
    },
    '08': {
      fondo: 'aula',
      elenco: [profe9([{en: 'falla', expresion: 'preocupado', pose: 'senala'}, {en: 'juntos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'sello', texto: '✗ CADA GRUPO MIDE CUANDO QUIERE'},
        {en: 'doscientos', tipo: 'cifra', valor: '≈ 250 m/s', texto: 'avanza un avión comercial: unos segundos lo cambian todo', icono: 'fluent-emoji:airplane'},
        {en: 'juntos', tipo: 'pildora', texto: '3, 2, 1 por el celular… ¡y medimos juntos!', color: 'verde'},
        {en: 'restan', tipo: 'tarjeta', titulo: 'DEL MISMO LADO', texto: 'Si los dos están del mismo lado del avión, las cotangentes **se restan**.', icono: 'fluent-emoji:warning', color: 'naranja'},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'claros', pose: 'senala'}, {en: 'muchisimas', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'LOS PILOTOS NO CALCULAN ASÍ', items: [
          {texto: '**Altímetro**: mide la presión del aire', desde: 'altimetro', icono: 'tabler:gauge'},
          {texto: '**Radioaltímetro**: una señal que rebota', desde: 'radioaltimetro', icono: 'fluent-emoji:satellite-antenna'},
          {texto: '**GPS** y **transpondedor**', desde: 'gps', icono: 'fluent-emoji:satellite'},
        ]},
        {en: 'muchisimas', tipo: 'piezas', titulo: 'LA TRIANGULACIÓN SIRVE PARA', columnas: 4, items: [
          {texto: 'Mapas', desde: 'mapas', icono: 'fluent-emoji:world-map'},
          {texto: 'Terrenos', desde: 'terrenos', icono: 'fluent-emoji:national-park'},
          {texto: 'Montañas', desde: 'montanas', icono: 'fluent-emoji:snow-capped-mountain'},
          {texto: 'Señales', desde: 'senales', icono: 'fluent-emoji:satellite-antenna'},
        ]},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Julio de 2026', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '153 359', texto: 'vuelos comerciales el 23 de julio de 2026 (Flightradar24)', icono: 'fluent-emoji:airplane'},
        {en: 'antenas', tipo: 'diagrama', titulo: 'Multilateración', elementos: [
          {e: 'icono', en: [500, 120], icono: 'fluent-emoji:airplane', tam: 80},
          {e: 'icono', en: [150, 500], icono: 'fluent-emoji:satellite-antenna', tam: 70},
          {e: 'icono', en: [500, 540], icono: 'fluent-emoji:satellite-antenna', tam: 70},
          {e: 'icono', en: [850, 500], icono: 'fluent-emoji:satellite-antenna', tam: 70},
          {e: 'linea', de: [500, 160], a: [170, 460], color: 'cian', punteado: true, grosor: 3},
          {e: 'linea', de: [500, 160], a: [500, 490], color: 'cian', punteado: true, grosor: 3},
          {e: 'linea', de: [500, 160], a: [830, 460], color: 'cian', punteado: true, grosor: 3},
          {e: 'texto', en: [500, 330], texto: 'diferencias de tiempo', color: 'amarillo', desde: 'diferencias'},
        ]},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Willebrord Snellius', sub: 'Países Bajos, 1615', pelo: 'largo', colorPelo: '#4A3A2A', barba: 'bigote', ropa: 'levita', colorRopa: '#1E1E28', accesorio: 'libro'},
      anio: '1615',
      sub: 'El Eratóstenes holandés',
      globos: [{quien: 'invitado', texto: '△△△ … × 33', en: 'cadena', hasta: 'libro'}],
      bloques: [
        {en: 'base', tipo: 'tarjeta', titulo: 'UNA BASE CORTA', texto: 'Midió con cuidado **una sola base**, y luego ángulos entre **torres de iglesias**.', icono: 'fluent-emoji:church', color: 'turquesa'},
        {en: 'cadena', tipo: 'diagrama', titulo: 'Una cadena de triángulos', elementos: [
          {e: 'poli', puntos: [[80, 450], [220, 200], [360, 450], [500, 200], [640, 450], [780, 200], [920, 450]], color: 'amarillo', grosor: 5},
          {e: 'linea', de: [80, 450], a: [920, 450], color: 'amarillo', grosor: 3},
          {e: 'linea', de: [220, 200], a: [780, 200], color: 'amarillo', grosor: 3},
          {e: 'cota', de: [80, 520], a: [360, 520], texto: 'base medida', separa: 0},
        ]},
        {en: 'libro', tipo: 'pildora', texto: '«Eratosthenes Batavus»: así se hicieron los mapas durante siglos', color: 'amarillo'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: 'Base de 10 km, el avión entre los dos. Ambos miden 45°. ¿A qué altura vuela?',
      opciones: ['5 km', '10 km', '7,1 km'],
      correcta: 0,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'h = 10 ÷ (1 + 1) = 5 km. La C multiplicó por el seno.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Cómo lo resolviste?', color: 'amarillo'}],
    }),
    '13': cierre9({
      fondo: 'blueprint',
      ideas: ['Un ángulo no basta: dos observadores y una base', 'h = base ÷ (cot α + cot β)', 'Los dos ángulos, al mismo tiempo'],
      siguiente: '¿Hay infinitos más grandes que otros?',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      fondo: 'blueprint',
      gancho: [{en: 0, tipo: 'foto', src: 'img:avion-estela', titulo: '¿Con dos ángulos?'}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: triangulacion({numeros: true, miradaA: 'cuarenta', miradaB: 'sesenta', altura: 'dieciseis#2'})},
        {en: 'dieciseis#2', tipo: 'operacion', pasos: [{expr: '16 ÷ 1,577 ≈ 10 km', desde: 'dieciseis#2', color: 'amarillo'}]},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'cifra', valor: '153 359', texto: 'vuelos en un solo día', icono: 'fluent-emoji:airplane'}],
      idea: [
        {en: 0, tipo: 'tarjeta', titulo: 'LA MAYORÍA', texto: 'transmite su **posición y altura**.', icono: 'fluent-emoji:satellite', color: 'turquesa'},
        {en: 'antenas', tipo: 'tarjeta', titulo: 'MULTILATERACIÓN', texto: 'Varias antenas, **instantes distintos** → dónde está el avión.', icono: 'fluent-emoji:satellite-antenna', color: 'amarillo'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿A QUÉ ALTURA', tamano: 110}, {texto: 'VUELA?', color: 'blanco', tamano: 170}, {texto: 'con dos ángulos', color: 'cian', tamano: 64}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:airplane'},
  },
};
