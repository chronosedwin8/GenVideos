import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/seno-coseno-ondas/manifest.json';
import m1 from '../../../public/los-atemporales/seno-coseno-ondas/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/seno-coseno-ondas/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* Seno y coseno: sonido, olas y matemáticas · bachillerato 10.º–11.º. La senoide es un modelo ideal: las olas reales no lo son. */
const MATERIA = 'Trigonometría · 10.º y 11.º';

/** Círculo unitario a la izquierda y su onda a la derecha. */
const desenrollar = (o: {punto?: string; onda?: string; coseno?: string} = {}): ElementoDiagrama[] => [
  {e: 'circulo', c: [200, 300], r: 140, color: 'blanco', grosor: 4},
  {e: 'linea', de: [40, 300], a: [360, 300], color: 'blanco', grosor: 2},
  {e: 'linea', de: [200, 140], a: [200, 460], color: 'blanco', grosor: 2},
  {e: 'linea', de: [200, 300], a: [299, 201], color: 'amarillo', grosor: 5, desde: o.punto},
  {e: 'linea', de: [299, 201], a: [299, 300], color: 'cian', grosor: 5, desde: o.punto},
  {e: 'linea', de: [200, 300], a: [299, 300], color: 'naranja', grosor: 5, desde: o.punto},
  {e: 'circulo', c: [299, 201], r: 12, color: 'amarillo', relleno: true, desde: o.punto},
  {e: 'texto', en: [335, 250], texto: 'sen', color: 'cian', ancla: 'start', desde: o.punto},
  {e: 'texto', en: [250, 335], texto: 'cos', color: 'naranja', desde: o.punto},
  {e: 'linea', de: [420, 300], a: [960, 300], color: 'blanco', grosor: 2},
  {e: 'onda', de: [420, 300], ancho: 520, amp: 140, ciclos: 1, color: 'cian', grosor: 5, desde: o.onda},
  {e: 'onda', de: [420, 300], ancho: 520, amp: 140, ciclos: 1, fase: 90, color: 'naranja', grosor: 4, punteado: true, desde: o.coseno},
  {e: 'texto', en: [550, 130], texto: '90°', color: 'blanco', desde: o.onda},
  {e: 'texto', en: [810, 480], texto: '270°', color: 'blanco', desde: o.onda},
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'seno-coseno-ondas',
  id: 'Atemporales-SenoCoseno',
  ninos: false,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:rueda-fortuna', titulo: 'Tu altura, segundo a segundo'},
        {en: 'flauta', tipo: 'piezas', columnas: 4, items: [
          {texto: 'Una flauta', desde: 'flauta', icono: 'fluent-emoji:flute'},
          {texto: 'Un péndulo', desde: 'pendulo', icono: 'fluent-emoji:mantelpiece-clock'},
          {texto: 'Un resorte', desde: 'resorte', icono: 'fluent-emoji:spiral-notepad'},
          {texto: 'La corriente', desde: 'corriente', icono: 'fluent-emoji:electric-plug'},
        ]},
        {en: 'forma', tipo: 'diagrama', elementos: [{e: 'onda', de: [80, 300], ancho: 840, amp: 160, ciclos: 3, color: 'cian', grosor: 6}]},
        {en: 'seno', tipo: 'titulo', lineas: [{texto: 'LA FUNCIÓN SENO', tamano: 140}]},
      ],
    },
    '02': presentacion9({
      l1: 'Seno y coseno:',
      l2: 'el secreto de las ONDAS',
      materia: MATERIA,
      tamano2: 110,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto con la nota la', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'unitario', pose: 'senala'}, {en: 'vuelta', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'EN EL TRIÁNGULO', pasos: [{expr: 'sen θ = opuesto ÷ hipotenusa', desde: 'seno'}, {expr: 'cos θ = adyacente ÷ hipotenusa', desde: 'coseno'}]},
        {en: 'unitario', tipo: 'diagrama', titulo: 'Círculo unitario (radio 1)', elementos: desenrollar({punto: 'gira'}).slice(0, 9)},
        {en: 'vuelta', tipo: 'pildora', texto: 'Sirve para cualquier ángulo, incluso más de una vuelta', color: 'amarillo'},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe9([{en: 'magia', pose: 'senala'}, {en: 'cuarto', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Desenrollar el círculo', elementos: desenrollar({onda: 'unes', coseno: 'horizontal'})},
        {en: 'cuarto', tipo: 'comparar', izq: {titulo: 'SENO', icono: 'fluent-emoji:blue-circle', color: 'cian', items: [{texto: 'empieza en el **centro**', desde: 'centro'}]}, der: {titulo: 'COSENO', icono: 'fluent-emoji:orange-circle', color: 'naranja', desde: 'arriba#2', items: [{texto: 'empieza **arriba**', desde: 'arriba#2'}]}},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'inversos', pose: 'senala'}, {en: 'formula', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Tres medidas', elementos: [
          {e: 'linea', de: [80, 300], a: [920, 300], color: 'blanco', grosor: 2},
          {e: 'onda', de: [80, 300], ancho: 840, amp: 180, ciclos: 2, color: 'cian', grosor: 5},
          {e: 'cota', de: [60, 300], a: [60, 120], texto: 'amplitud', separa: 0, desde: 'amplitud'},
          {e: 'cota', de: [80, 540], a: [500, 540], texto: 'período (1 ciclo)', separa: 0, desde: 'periodo'},
          {e: 'texto', en: [720, 80], texto: 'frecuencia = ciclos por segundo (Hz)', color: 'amarillo', desde: 'frecuencia'},
        ]},
        {en: 'inversos', tipo: 'operacion', pasos: [{expr: 'T = 1 ÷ f', desde: 'inversos'}, {expr: 'y = A · sen(2π · f · t)', desde: 'formula', color: 'amarillo'}]},
      ],
    },
    '06': {
      fondo: 'noche',
      elenco: [profe9([{en: 'volumen', pose: 'senala'}, {en: 'escuchar', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'EL SONIDO', texto: 'El diapasón vibra y el aire **se aprieta y se suelta**: variaciones de presión.', icono: 'fluent-emoji:musical-note', color: 'turquesa'},
        {en: 'volumen', tipo: 'comparar', izq: {titulo: 'AMPLITUD = VOLUMEN', icono: 'fluent-emoji:speaker-high-volume', color: 'amarillo', items: [{texto: 'más amplitud, más fuerte', desde: 'fuerte'}]}, der: {titulo: 'FRECUENCIA = TONO', icono: 'fluent-emoji:musical-notes', color: 'cian', desde: 'tono', items: [{texto: 'más frecuencia, más agudo', desde: 'agudo'}]}},
        {en: 'cuatrocientas', tipo: 'cifra', valor: '440 Hz', texto: 'la nota la · el oído oye ≈ 20 a 20 000 Hz', icono: 'fluent-emoji:violin'},
      ],
    },
    '07': {
      fondo: 'claro',
      elenco: [profe9([{en: 'pruebas', pose: 'senala'}, {en: 'modelo', expresion: 'pensando', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: '«Más alto»: ¿volumen o tono?', elementos: [
          {e: 'onda', de: [60, 160], ancho: 400, amp: 50, ciclos: 2, color: 'cian', grosor: 4},
          {e: 'onda', de: [60, 160], ancho: 400, amp: 110, ciclos: 2, color: 'amarillo', grosor: 5, desde: 'volumen#2'},
          {e: 'texto', en: [260, 300], texto: '+ volumen: crece', color: 'amarillo', desde: 'volumen#2'},
          {e: 'onda', de: [540, 160], ancho: 400, amp: 60, ciclos: 2, color: 'cian', grosor: 4},
          {e: 'onda', de: [540, 160], ancho: 400, amp: 60, ciclos: 5, color: 'naranja', grosor: 5, desde: 'aprieta'},
          {e: 'texto', en: [740, 300], texto: '+ tono: se aprieta', color: 'naranja', desde: 'aprieta'},
        ]},
        {en: 'mar', tipo: 'comparar', izq: {titulo: 'SENOIDE IDEAL', icono: 'fluent-emoji:straight-ruler', color: 'cian', items: [{texto: 'crestas y valles iguales', desde: 'senoides'}]}, der: {titulo: 'OLAS REALES', icono: 'fluent-emoji:water-wave', color: 'naranja', desde: 'mar', items: [{texto: 'crestas puntiagudas, valles planos', desde: 'puntiagudas'}, {texto: 'muchas olas mezcladas', desde: 'mezclan'}]}},
        {en: 'modelo', tipo: 'sello', texto: 'LA SENOIDE ES UN MODELO, NO LA REALIDAD EXACTA', bien: true},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Mira tu voz', en: 0.2},
      elenco: [profe9([{en: 'ochocientos', pose: 'senala'}, {en: 'frances', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'PHYPHOX', texto: 'App gratuita de una universidad alemana: **generador de tonos** y **osciloscopio** de audio.', icono: 'fluent-emoji:mobile-phone', color: 'turquesa'},
        {en: 'cuatrocientos', tipo: 'diagrama', elementos: [
          {e: 'onda', de: [60, 300], ancho: 880, amp: 120, ciclos: 3, color: 'cian', grosor: 5},
          {e: 'onda', de: [60, 300], ancho: 880, amp: 120, ciclos: 6, color: 'amarillo', grosor: 4, desde: 'ochocientos'},
          {e: 'texto', en: [500, 520], texto: '440 Hz → 880 Hz: una octava', color: 'amarillo', desde: 'ochocientos'},
        ]},
        {en: 'canta', tipo: 'pildora', texto: 'Tu voz: se repite, pero con picos. ¿Por qué?', color: 'amarillo'},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'timbre', pose: 'senala'}, {en: 'mareas', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Sumar senos', elementos: [
          {e: 'onda', de: [60, 120], ancho: 880, amp: 60, ciclos: 2, color: 'cian', grosor: 3},
          {e: 'onda', de: [60, 260], ancho: 880, amp: 30, ciclos: 4, color: 'naranja', grosor: 3, desde: 'multiplos'},
          {e: 'texto', en: [500, 350], texto: '=', color: 'blanco', tam: 60, desde: 'mezcla'},
          {e: 'poli', puntos: Array.from({length: 89}, (_, i) => [60 + i * 10, 470 - 60 * Math.sin((i / 88) * 4 * Math.PI) - 30 * Math.sin((i / 88) * 8 * Math.PI)] as [number, number]), color: 'amarillo', grosor: 5, desde: 'mezcla'},
        ]},
        {en: 'timbre', tipo: 'tarjeta', titulo: 'TIMBRE', texto: 'La mezcla de **armónicos**: por eso guitarra y piano suenan distinto.', icono: 'fluent-emoji:guitar', color: 'violeta'},
        {en: 'mareas', tipo: 'foto', src: 'img:olas-costa', titulo: 'Mareas: ≈ cada 12 h 25 min', pie: 'se predicen sumando varias ondas'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LIGO · 14 DE ENERO DE 2025', texto: 'Una **onda gravitacional**: dos agujeros negros que se fusionaron. La señal más clara de la historia.', icono: 'fluent-emoji:hole', color: 'violeta'},
        {en: 'chirrido', tipo: 'diagrama', elementos: [
          {e: 'poli', puntos: Array.from({length: 121}, (_, i) => {
            const t = i / 120;
            const a = t < 0.75 ? 40 + 160 * t : 160 * Math.exp(-(t - 0.75) * 12);
            return [60 + i * 7, 300 - a * Math.sin(2 * Math.PI * (3 * t + 9 * t * t))] as [number, number];
          }), color: 'cian', grosor: 4, desde: 'chirrido'},
          {e: 'texto', en: [300, 540], texto: 'chirrido', color: 'amarillo', desde: 'chirrido'},
          {e: 'texto', en: [830, 540], texto: 'campana', color: 'amarillo', desde: 'campana'},
        ]},
        {en: 'hawking', tipo: 'pildora', texto: 'Confirmó una predicción de Stephen Hawking', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Aryabhata', sub: 'India, año 499', pelo: 'corto', colorPelo: '#1A1A1A', barba: 'corta', piel: 'oscura', ropa: 'tunica', colorRopa: '#E8A040', accesorio: 'rollo'},
      anio: '499',
      sub: 'Un bolsillo y unas ondas',
      globos: [{quien: 'invitado', texto: '◠ ½ cuerda', en: 'media', hasta: 'arabes'}],
      bloques: [
        {en: 'arabes', tipo: 'lista', titulo: 'EL VIAJE DE UNA PALABRA', numerada: true, items: [
          {texto: 'Aryabhata: **media cuerda**', desde: 'media', icono: 'fluent-emoji:scroll'},
          {texto: 'Sin vocales: se leyó **bolsillo**', desde: 'bolsillo', icono: 'fluent-emoji:jeans'},
          {texto: 'Latín: **sinus** → seno', desde: 'sinus', icono: 'fluent-emoji:books'},
        ]},
        {en: 'fourier', tipo: 'tarjeta', titulo: 'JOSEPH FOURIER · 1822', texto: 'Toda señal que se repite = **suma de senos y cosenos**. De ahí: MP3, fotos digitales, ondas gravitacionales.', icono: 'fluent-emoji:fire', color: 'naranja'},
      ],
    }),
    '12': reto9({
      pregunta: 'La nota la vibra a 440 Hz. ¿Cuánto dura cada ciclo?',
      opciones: ['440 s', '≈ 2,3 ms', '0,44 s'],
      correcta: 1,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'T = 1 ÷ 440 ≈ 0,0023 s = 2,3 ms. A 880 Hz, la mitad: una octava más arriba.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 ¿Qué onda mediste con tu celular?', color: 'amarillo'}],
    }),
    '13': cierre9({
      ideas: ['Seno = altura · coseno = distancia horizontal', 'Amplitud = volumen · frecuencia = tono', 'Las ondas reales = suma de senoides'],
      siguiente: 'Fin de la serie de trigonometría',
      ninos: false,
      proximo: 'terminamos',
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '«Más alto»', tamano: 160}, {texto: '¿volumen o tono?', color: 'blanco', tamano: 90}]}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: [
          {e: 'onda', de: [60, 150], ancho: 880, amp: 50, ciclos: 3, color: 'cian', grosor: 4},
          {e: 'onda', de: [60, 150], ancho: 880, amp: 120, ciclos: 3, color: 'amarillo', grosor: 5, desde: 'volumen'},
          {e: 'onda', de: [60, 450], ancho: 880, amp: 60, ciclos: 7, color: 'naranja', grosor: 5, desde: 'tono'},
          {e: 'texto', en: [500, 300], texto: 'amplitud = volumen', color: 'amarillo', desde: 'amplitud'},
          {e: 'texto', en: [500, 580], texto: 'frecuencia = tono', color: 'naranja', desde: 'frecuencia'},
        ]},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: 'SENO', tamano: 230}, {texto: '= bolsillo', color: 'blanco', tamano: 100}]}],
      idea: [
        {en: 0, tipo: 'lista', numerada: true, items: [
          {texto: 'Aryabhata: media cuerda', desde: 'media', icono: 'fluent-emoji:scroll'},
          {texto: 'Sin vocales: «bolsillo»', desde: 'bolsillo', icono: 'fluent-emoji:jeans'},
          {texto: 'Latín: sinus → seno', desde: 'sinus', icono: 'fluent-emoji:books'},
        ]},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'SENO Y COSENO', tamano: 110}, {texto: 'EL SECRETO', color: 'blanco', tamano: 130}, {texto: 'del sonido y las ondas', color: 'cian', tamano: 56}],
    personaje: 'tempo',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:musical-notes'},
  },
};
