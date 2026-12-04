import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/como-se-forma-un-arcoiris/manifest.json';
import m1 from '../../../public/los-atemporales/como-se-forma-un-arcoiris/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/como-se-forma-un-arcoiris/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo se forma un arcoíris? · primaria 4.º–6.º. */
const MATERIA = 'Ciencias · 4.º a 6.º';
const COLORES = ['#FF3B30', '#FF9500', '#FFE600', '#34C759', '#38E1FF', '#5856D6', '#AF52DE'];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'como-se-forma-un-arcoiris',
  id: 'Atemporales-Arcoiris',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [nino9('mateo', 'der', [{en: 'nunca', expresion: 'preocupado', pose: 'quieto'}], {expresion: 'feliz', pose: 'celebra'})],
      globos: [{quien: 'mateo', texto: '¡Voy por el tesoro del final!', en: 'buscar', hasta: 'corre'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:arcoiris-doble', titulo: 'Después de la lluvia'},
        {en: 'objeto', tipo: 'tarjeta', titulo: 'NO ES UN OBJETO', texto: 'Es un **viaje de la luz** dentro de millones de gotas.', icono: 'fluent-emoji:droplet', color: 'turquesa'},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: '¿Cómo se forma', color: 'blanco', tamano: 110}, {texto: 'un ARCOÍRIS?', tamano: 160}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Cómo se forma',
      l2: 'un ARCOÍRIS?',
      materia: MATERIA,
      nino: 'sofi',
      globo: {texto: '¿De dónde salen los colores?', en: 'pregunta', hasta: 'hoy'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un RETO para cazar arcoíris', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'prisma', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'La luz blanca', color: 'blanco', tamano: 110}, {texto: 'ESCONDE colores', tamano: 130}]},
        {en: 'prisma', tipo: 'foto', src: 'img:prisma-luz', titulo: 'Un prisma separa la luz'},
        {en: 'escondidos', tipo: 'tarjeta', titulo: 'SOFI, LOS COLORES…', texto: '…ya venían en la **luz del Sol**. La gota solo los **separa**.', icono: 'fluent-emoji:sun', color: 'amarillo'},
      ],
    },
    '04': {
      fondo: 'claro',
      elenco: [profe9([{en: 'carrito', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'mateo', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'quieto'})],
      globos: [{quien: 'mateo', texto: '¡El lápiz se partió!', en: 'partido', hasta: 'entero'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:pencil', texto: '¿Un lápiz partido?', sub: 'dentro de un vaso de agua', tamano: 260},
        {en: 'refraccion', tipo: 'tarjeta', titulo: 'REFRACCIÓN', texto: 'La luz **se dobla** al cambiar de material.', icono: 'fluent-emoji:glass-of-milk', color: 'turquesa'},
        {en: 'carrito', tipo: 'diagrama', titulo: 'Como un carrito en la alfombra', elementos: [
          {e: 'linea', de: [80, 330], a: [920, 330], color: 'blanco'},
          {e: 'texto', en: [200, 290], texto: 'baldosa', color: 'blanco'},
          {e: 'texto', en: [200, 400], texto: 'alfombra', color: 'cian'},
          {e: 'linea', de: [240, 80], a: [480, 330], color: 'amarillo', grosor: 8, flecha: true},
          {e: 'linea', de: [480, 330], a: [600, 560], color: 'amarillo', grosor: 8, flecha: true, desde: 'gira'},
        ]},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'corredores', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Cada color se dobla distinto', elementos: [
          {e: 'linea', de: [60, 300], a: [380, 300], color: 'blanco', grosor: 10},
          {e: 'poli', cerrado: true, puntos: [[380, 120], [540, 480], [220, 480]], color: 'blanco', grosor: 5},
          ...COLORES.map((c, i) => ({e: 'linea', de: [420, 300], a: [940, 200 + i * 45], color: c, grosor: 8, desde: i === 0 ? 'rojo' : i === 6 ? 'violeta' : 'demas'}) as ElementoDiagrama),
          {e: 'texto', en: [840, 170], texto: 'rojo: poco', color: '#FF3B30', desde: 'rojo'},
          {e: 'texto', en: [840, 520], texto: 'violeta: mucho', color: '#AF52DE', desde: 'violeta'},
        ]},
        {en: 'corredores', tipo: 'figura', icono: 'fluent-emoji:person-running', texto: 'Corredores que entran a la arena', sub: 'unos frenan más que otros', tamano: 240},
        {en: 'dispersion', tipo: 'tarjeta', titulo: 'DISPERSIÓN', texto: 'Cada color se dobla **un poquito diferente** y la fila se abre.', icono: 'fluent-emoji:rainbow', color: 'violeta'},
      ],
    },
    '06': {
      fondo: 'noche',
      elenco: [profe9([{en: 'rebota', pose: 'senala'}, {en: 'equipo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El viaje dentro de una gota', elementos: [
          {e: 'circulo', c: [500, 300], r: 220, color: 'cian', grosor: 6},
          {e: 'linea', de: [40, 160], a: [330, 160], color: 'blanco', grosor: 8, flecha: true},
          {e: 'linea', de: [330, 160], a: [690, 420], color: 'blanco', grosor: 6, desde: 'dobla'},
          {e: 'linea', de: [690, 420], a: [380, 480], color: 'blanco', grosor: 6, desde: 'rebota'},
          {e: 'linea', de: [380, 480], a: [120, 560], color: '#FF3B30', grosor: 6, desde: 'sale'},
          {e: 'linea', de: [380, 480], a: [150, 600], color: '#AF52DE', grosor: 6, desde: 'sale'},
          {e: 'texto', en: [820, 470], texto: 'rebota', color: 'amarillo', desde: 'rebota'},
          {e: 'arco', c: [380, 480], r: 120, de: 160, a: 200, texto: '≈ 42°', color: 'amarillo', desde: 'cuarenta'},
        ]},
        {en: 'arriba', tipo: 'tarjeta', titulo: 'CADA GOTA, UN COLOR', texto: 'Las de **arriba** te mandan el rojo; las de **abajo**, el violeta.', icono: 'fluent-emoji:droplet', color: 'turquesa'},
        {en: 'equipo', tipo: 'titulo', lineas: [{texto: '¡Un equipo de', color: 'blanco', tamano: 100}, {texto: 'MILLONES de gotas!', tamano: 120}]},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'barranquilla', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}, {en: 'nadie', expresion: 'feliz', pose: 'celebra'}], {expresion: 'preocupado', pose: 'quieto'})],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Por qué Mateo', color: 'blanco', tamano: 100}, {texto: 'nunca llegó?', tamano: 140}]},
        {en: 'secreto', tipo: 'tarjeta', titulo: 'EL SECRETO', texto: 'Cada persona ve **su propio** arcoíris. Si caminas, ¡camina contigo!', icono: 'fluent-emoji:person-walking', color: 'turquesa'},
        {en: 'siete', tipo: 'diagrama', titulo: 'Y no son exactamente 7 colores', elementos: COLORES.map((c, i) => ({e: 'arco', c: [500, 560], r: 420 - i * 40, de: 0, a: 180, color: c, grosor: 18}) as ElementoDiagrama)},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Arcoíris casero', en: 0.2},
      elenco: [profe9([{en: 'segunda', pose: 'senala'}, {en: 'nunca', expresion: 'preocupado', pose: 'explica'}]), nino9('sofi', 'der', [{en: 'ahi', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¡Hice mi propio arcoíris!', en: 'ahi', hasta: 'recuerda'}],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'DOS OPCIONES', columnas: 2, items: [
          {texto: 'Vaso de agua + ventana con Sol', sub: 'y una hoja blanca', desde: 'vaso', icono: 'fluent-emoji:glass-of-milk'},
          {texto: 'Manguera en lluvia fina', sub: 'de espaldas al Sol', desde: 'segunda', icono: 'fluent-emoji:droplet'},
        ]},
        {en: 'recuerda', tipo: 'pildora', texto: 'El Sol SIEMPRE detrás de ti', color: 'amarillo'},
        {en: 'nunca', tipo: 'tarjeta', titulo: '¡CUIDADO!', texto: '**Nunca** mires el Sol directamente.', icono: 'fluent-emoji:warning', color: 'rojo'},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'secundario', pose: 'senala'}, {en: 'oscuro', expresion: 'sorpresa', pose: 'explica'}]), nino9('mateo', 'der', [{en: 'excelente', expresion: 'feliz', pose: 'celebra'}], {expresion: 'sorpresa', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Hay dos! ¡Y uno está al revés!', en: 'mateo', hasta: 'excelente'}],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El doble arcoíris', elementos: [
          ...COLORES.map((c, i) => ({e: 'arco', c: [500, 580], r: 300 - i * 18, de: 0, a: 180, color: c, grosor: 10}) as ElementoDiagrama),
          ...COLORES.map((c, i) => ({e: 'arco', c: [500, 580], r: 400 + i * 14, de: 0, a: 180, color: c, grosor: 7, desde: 'secundario'}) as ElementoDiagrama),
          {e: 'texto', en: [500, 210], texto: 'banda oscura', color: 'amarillo', desde: 'oscuro'},
        ]},
        {en: 'dos#3', tipo: 'tarjeta', titulo: 'ARCOÍRIS SECUNDARIO', texto: 'La luz rebota **dos veces**: más débil y con los colores **al revés**.', icono: 'fluent-emoji:rainbow', color: 'violeta'},
        {en: 'alejandro', tipo: 'pildora', texto: 'La franja oscura: banda de Alejandro', color: 'amarillo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'NORUEGA · DICIEMBRE DE 2025', texto: 'Un arco extra, muy fino, **por dentro** del arcoíris.', icono: 'fluent-emoji:camera', color: 'turquesa', fuente: 'Cloud Appreciation Society'},
        {en: 'supernumerario', tipo: 'tarjeta', titulo: 'ARCO SUPERNUMERARIO', texto: 'Aparece con gotas **muy pequeñas** y del **mismo tamaño**.', icono: 'fluent-emoji:droplet', color: 'violeta'},
        {en: 'avion', tipo: 'foto', src: 'img:arcoiris-circular', titulo: 'Desde un avión: ¡un círculo!', pie: 'desde el suelo solo vemos la mitad de arriba'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'René Descartes', sub: 'Francia, 1637', pelo: 'largo', colorPelo: '#2A1E16', barba: 'bigote', ropa: 'levita', colorRopa: '#222222', accesorio: 'ninguno'},
      anio: '1637',
      sub: 'La gota gigante de Descartes',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¿Una gota gigante de vidrio?', en: 'genial', hasta: 'midio'}],
      bloques: [
        {en: 'esfera', tipo: 'figura', icono: 'fluent-emoji:crystal-ball', texto: 'Una esfera de vidrio con agua', sub: 'como una gota gigante', tamano: 240},
        {en: 'midio', tipo: 'cifra', valor: '42°', texto: 'el ángulo que encontró Descartes', icono: 'fluent-emoji:triangular-ruler'},
        {en: 'newton', tipo: 'tarjeta', titulo: 'ISAAC NEWTON', texto: 'Con un **prisma** demostró que la luz blanca está hecha de colores. Eligió **7**.', icono: 'fluent-emoji:musical-notes', color: 'violeta'},
      ],
    }),
    '12': reto9({
      pregunta: '¿Dónde debe estar el Sol para que veas un arcoíris?',
      opciones: ['Delante de ti', 'Detrás de ti', 'Justo encima de tu cabeza'],
      correcta: 1,
      en: 'debe',
      respuesta: 'respuesta',
      explica: 'El Sol a tu espalda y la lluvia delante.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'respuesta', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Delante, para verlo mejor!', en: 'mateo', hasta: 'opinas'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: '¿Y AL MEDIODÍA?', texto: 'El Sol está muy alto: el arco quedaría **debajo del horizonte**.', icono: 'fluent-emoji:sun', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['La luz blanca tiene todos los colores', 'En la gota, la luz se dobla, rebota y se separa', 'Cada persona ve su propio arcoíris'],
      siguiente: '¿Por qué los panales son hexágonos?',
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
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '¿Por qué nunca', color: 'blanco', tamano: 110}, {texto: 'llegas al FINAL?', tamano: 130}]}],
      idea: [
        {en: 0, tipo: 'cifra', valor: '42°', texto: 'las gotas que te mandan la luz a TI', icono: 'fluent-emoji:rainbow'},
        {en: 'caminas', tipo: 'figura', icono: 'fluent-emoji:person-walking', texto: 'Si caminas…', sub: '¡el arcoíris camina contigo!', tamano: 320},
        {en: 'amigo', tipo: 'figura', icono: 'fluent-emoji:people-hugging', texto: 'Cada persona tiene el suyo', tamano: 320},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:glass-of-milk', texto: 'Un arcoíris en tu casa', tamano: 360}],
      idea: [
        {en: 0, tipo: 'piezas', columnas: 1, items: [
          {texto: 'Vaso con agua en la ventana', desde: 'vaso', icono: 'fluent-emoji:glass-of-milk'},
          {texto: 'Hoja blanca en el piso', desde: 'hoja', icono: 'fluent-emoji:page-facing-up'},
          {texto: '¡Aparecen los colores!', desde: 'colores', icono: 'fluent-emoji:rainbow'},
        ]},
        {en: 'blanca', tipo: 'foto', src: 'img:prisma-luz', titulo: 'La luz blanca tiene todos los colores'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿CÓMO SE FORMA', tamano: 96}, {texto: 'EL ARCOÍRIS?', color: 'blanco', tamano: 130}, {texto: 'el viaje de la luz', color: 'cian', tamano: 64}],
    personaje: 'sofi',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:rainbow'},
    insignia: 'PARA NIÑOS',
  },
};
