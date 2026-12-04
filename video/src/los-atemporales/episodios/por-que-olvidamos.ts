import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/por-que-olvidamos/manifest.json';
import m1 from '../../../public/los-atemporales/por-que-olvidamos/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/por-que-olvidamos/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Por qué olvidamos? Así funciona la memoria · bachillerato 8.º–11.º. */
const MATERIA = 'Biología · 8.º a 11.º';

/** Curva del olvido (Ebbinghaus) y curva con repasos espaciados. */
const curvas = (repasos?: string): ElementoDiagrama[] => {
  const pts = (k: number): [number, number][] => Array.from({length: 40}, (_, i) => [100 + i * 20, 520 - 400 * Math.exp(-i / k)] as [number, number]);
  return [
    {e: 'linea', de: [100, 520], a: [920, 520], color: 'blanco', grosor: 3},
    {e: 'linea', de: [100, 520], a: [100, 100], color: 'blanco', grosor: 3},
    {e: 'texto', en: [520, 580], texto: 'tiempo →', color: 'blanco'},
    {e: 'texto', en: [60, 90], texto: 'recuerdo', color: 'blanco', ancla: 'start'},
    {e: 'poli', puntos: pts(4), color: 'rojo', grosor: 5},
    {e: 'poli', puntos: pts(18), color: 'verde', grosor: 5, desde: repasos},
  ];
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'por-que-olvidamos',
  id: 'Atemporales-Memoria',
  ninos: false,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿A qué', color: 'blanco', tamano: 140}, {texto: 'VINE?', tamano: 200}]},
        {en: 'cancion', tipo: 'figura', icono: 'fluent-emoji:musical-notes', texto: 'Pero esa canción de hace 5 años…', sub: '¡te la sabes completa!', tamano: 280},
        {en: 'usb', tipo: 'sello', texto: 'TU CEREBRO NO ES UNA MEMORIA USB'},
      ],
    },
    '02': presentacion9({
      l1: '¿Por qué',
      l2: 'OLVIDAMOS?',
      materia: MATERIA,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: planea tu próximo examen', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'patron', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '≈ 86 000 millones', texto: 'de neuronas en tu cerebro', icono: 'fluent-emoji:brain'},
        {en: 'neurona', tipo: 'foto', src: 'img:neuronas', titulo: 'Neuronas vistas al microscopio'},
        {en: 'sinapsis', tipo: 'tarjeta', titulo: 'SINAPSIS', texto: 'El punto donde dos neuronas **se pasan el mensaje**.', icono: 'fluent-emoji:high-voltage', color: 'violeta'},
        {en: 'patron', tipo: 'tarjeta', titulo: 'UN RECUERDO', texto: 'Es un **patrón de conexiones**: neuronas que aprendieron a encenderse **juntas**.', icono: 'fluent-emoji:sparkles', color: 'turquesa'},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe9([{en: 'sinapsis', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'DEL PASTO A LA CARRETERA', columnas: 3, items: [
          {texto: '1 vez: casi ni huella', desde: 'huella', icono: 'fluent-emoji:herb'},
          {texto: 'Muchas veces: sendero', desde: 'sendero', icono: 'fluent-emoji:footprints'},
          {texto: 'Todos los días: carretera', desde: 'carretera', icono: 'fluent-emoji:motorway'},
        ]},
        {en: 'potenciacion', tipo: 'tarjeta', titulo: 'POTENCIACIÓN A LARGO PLAZO', texto: 'Cada vez que usas una conexión, la sinapsis se vuelve **más fuerte**.', icono: 'fluent-emoji:flexed-biceps', color: 'verde'},
        {en: 'pasto#2', tipo: 'pildora', texto: 'Si no la usas, el pasto vuelve a crecer', color: 'amarillo'},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'hipocampo', pose: 'senala'}, {en: 'cuarto', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'TRES TIPOS DE MEMORIA', numerada: true, items: [
          {texto: '**Sensorial**: un instante', desde: 'sensorial', icono: 'fluent-emoji:eye'},
          {texto: '**De trabajo**: una mesa pequeña', desde: 'trabajo', icono: 'fluent-emoji:clipboard'},
          {texto: '**De largo plazo**: años', desde: 'largo', icono: 'fluent-emoji:books'},
        ]},
        {en: 'hipocampo', tipo: 'foto', src: 'img:cerebro-modelo', titulo: 'El hipocampo ayuda a consolidar', pie: 'tiene forma de caballito de mar'},
        {en: 'cuarto', tipo: 'pildora', texto: 'Al cruzar la puerta, otra idea empujó la tuya de la mesa', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [profe9([{en: 'falla', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: '¿POR QUÉ OLVIDAMOS?', numerada: true, items: [
          {texto: 'Nunca entró: **no pusiste atención**', desde: 'primera', icono: 'fluent-emoji:mobile-phone'},
          {texto: 'Se debilitó por **falta de uso**', desde: 'segunda', icono: 'fluent-emoji:herb'},
          {texto: '**Interferencia**: otro recuerdo lo tapa', desde: 'tercera', icono: 'fluent-emoji:key'},
          {texto: 'Está, pero **no encuentras la pista**', desde: 'cuarta', icono: 'fluent-emoji:tongue'},
        ]},
        {en: 'falla', tipo: 'tarjeta', titulo: 'OLVIDAR NO ES UNA FALLA', texto: 'Si recordaras cada detalle, tu cerebro estaría lleno de **ruido**.', icono: 'fluent-emoji:wastebasket', color: 'turquesa'},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'ilusion', pose: 'senala'}, {en: 'clases', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'RELEER Y SUBRAYAR', icono: 'fluent-emoji:books', color: 'rojo', items: [{texto: 'la noche antes', desde: 'noche'}, {texto: '«sensación de saber»', desde: 'ilusion'}]}, der: {titulo: 'PREGUNTAS EN VOZ ALTA', icono: 'fluent-emoji:speaking-head', color: 'verde', desde: 'ratos', items: [{texto: '3 ratos cortos', desde: 'ratos'}, {texto: '¡les va mejor!', desde: 'mejor'}]}},
        {en: 'reconocer', tipo: 'sello', texto: 'RECONOCER ≠ RECORDAR'},
        {en: 'clases', tipo: 'pildora', texto: 'Mis clases: 3 preguntas de la semana pasada', color: 'amarillo'},
      ],
    },
    '08': {
      fondo: 'rojo',
      etiqueta: {texto: 'EXPERIMENTO · Tu memoria de trabajo', en: 0.2},
      elenco: [profe9([{en: 'truco', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '7 números', tamano: 150}, {texto: 'en 5 segundos', color: 'blanco', tamano: 100}]},
        {en: 'cuatro', tipo: 'titulo', lineas: [{texto: '4 9 1 7 3 8 2', tamano: 170}], hasta: 'ahora#2'},
        {en: 'ahora#2', tipo: 'figura', icono: 'fluent-emoji:hourglass-not-done', texto: '¿Cuántos recuerdas?', tamano: 280},
        {en: 'truco', tipo: 'titulo', lineas: [{texto: '491 · 73 · 82', tamano: 160}, {texto: '¡3 piezas en vez de 7!', color: 'blanco', tamano: 80}]},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'duerme', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'La curva del olvido', elementos: curvas('espacia')},
        {en: 'espacia', tipo: 'lista', titulo: 'TRES HÁBITOS', numerada: true, items: [
          {texto: '**Espacia** el estudio', desde: 'espacia', icono: 'fluent-emoji:calendar'},
          {texto: '**Ponte a prueba**', desde: 'prueba', icono: 'fluent-emoji:card-index-dividers'},
          {texto: '**Duerme**', desde: 'duerme', icono: 'fluent-emoji:sleeping-face'},
        ]},
        {en: 'trasnocharte', tipo: 'pildora', texto: 'Trasnochar = apagar el PC antes de guardar', color: 'amarillo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2024–2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'NATURE HUMAN BEHAVIOUR · MAYO DE 2025', texto: 'Solo el grupo que **durmió** recordó **mejor** las secuencias.', icono: 'fluent-emoji:sleeping-face', color: 'violeta'},
        {en: 'profundo', tipo: 'pildora', texto: 'Más sueño profundo → más mejora', color: 'amarillo', capa: true},
        {en: 'nueva', tipo: 'foto', src: 'img:libros-escritorio', titulo: 'NYU, 2024: hasta células de riñón «aprenden» mejor con repasos espaciados'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Hermann Ebbinghaus', sub: 'Alemania, 1885', pelo: 'corto', colorPelo: '#4A3A2A', barba: 'larga', ropa: 'levita', colorRopa: '#2E3A4A', accesorio: 'libro'},
      anio: '1885',
      sub: 'El hombre que se puso a olvidar',
      globos: [{quien: 'invitado', texto: 'DAX… BOK… YAT…', en: 'dax', hasta: 'metronomo'}],
      bloques: [
        {en: 'silabas', tipo: 'piezas', columnas: 4, items: [
          {texto: 'DAX', desde: 'dax', icono: 'fluent-emoji:memo'},
          {texto: 'BOK', desde: 'bok', icono: 'fluent-emoji:memo'},
          {texto: 'YAT', desde: 'yat', icono: 'fluent-emoji:memo'},
          {texto: 'ZIF', desde: 'yat', icono: 'fluent-emoji:memo'},
        ]},
        {en: 'curva', tipo: 'diagrama', titulo: 'Su descubrimiento', elementos: curvas('repasar')},
      ],
    }),
    '12': reto9({
      pregunta: 'Examen en 2 semanas y solo 3 horas. ¿Qué plan recuerda más, incluso un mes después?',
      opciones: ['3 horas seguidas la noche antes', '3 sesiones de 1 hora, con preguntas y durmiendo bien', '3 horas subrayando con colores'],
      correcta: 1,
      en: 'plan',
      respuesta: 'respuesta',
      explica: 'Mismo tiempo, pero espaciado, con práctica de recuperación y con sueño.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Cómo estudias tú? ¿Qué vas a cambiar?', color: 'amarillo'}],
    }),
    '13': cierre9({
      ideas: ['Un recuerdo es un camino entre neuronas', 'Olvidamos por atención, falta de uso o interferencia', 'Espacia, ponte a prueba y duerme'],
      siguiente: '¿De dónde sale la electricidad de una pila?',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'sello', texto: '¿RELEER Y SUBRAYAR? ✗'}],
      idea: [
        {en: 0, tipo: 'sello', texto: 'RECONOCER ≠ RECORDAR'},
        {en: 'ciencia', tipo: 'lista', items: [
          {texto: 'Ratos cortos, días distintos', desde: 'ratos', icono: 'fluent-emoji:calendar'},
          {texto: 'Hazte preguntas', desde: 'preguntas', icono: 'fluent-emoji:card-index-dividers'},
          {texto: 'Duerme', desde: 'duerme', icono: 'fluent-emoji:sleeping-face'},
        ]},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: 'Memoriza', color: 'blanco', tamano: 140}, {texto: 'ESTO', tamano: 220}]}],
      idea: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '4 9 1 7', tamano: 180}, {texto: '3 8 2', tamano: 180}], hasta: 'ahora'},
        {en: 'ahora', tipo: 'figura', icono: 'fluent-emoji:hourglass-not-done', texto: 'Repítelos sin mirar', tamano: 300},
        {en: 'agruparlos', tipo: 'titulo', lineas: [{texto: '491 · 73 · 82', tamano: 130}]},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿POR QUÉ', tamano: 130}, {texto: 'OLVIDAMOS?', color: 'blanco', tamano: 140}, {texto: 'y cómo estudiar mejor', color: 'cian', tamano: 60}],
    personaje: 'profe',
    expresion: 'pensando',
    pose: 'piensa',
    figura: {icono: 'fluent-emoji:brain'},
  },
};
