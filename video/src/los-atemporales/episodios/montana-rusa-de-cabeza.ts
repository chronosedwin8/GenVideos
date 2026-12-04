import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/montana-rusa-de-cabeza/manifest.json';
import m1 from '../../../public/los-atemporales/montana-rusa-de-cabeza/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/montana-rusa-de-cabeza/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Qué evita que una montaña rusa se caiga cuando pasa de cabeza? · primaria 5.º–6.º · blueprint. */
const MATERIA = 'Ciencias · 5.º y 6.º';

/** Loop con vectores en la cima (lienzo 1000×600). */
const loop = (o: {vel?: string; grav?: string; riel?: string; centro?: string} = {}): ElementoDiagrama[] => [
  {e: 'linea', de: [60, 560], a: [940, 560], color: 'blanco', grosor: 4},
  {e: 'circulo', c: [500, 330], r: 220, color: 'blanco', grosor: 8},
  {e: 'icono', en: [500, 110], icono: 'fluent-emoji:roller-coaster', tam: 90},
  {e: 'linea', de: [500, 110], a: [700, 110], flecha: true, color: 'cian', grosor: 6, desde: o.vel},
  {e: 'texto', en: [800, 100], texto: 'velocidad', color: 'cian', desde: o.vel},
  {e: 'linea', de: [500, 110], a: [500, 230], flecha: true, color: 'rojo', grosor: 6, desde: o.grav},
  {e: 'texto', en: [380, 200], texto: 'gravedad', color: 'rojo', desde: o.grav},
  {e: 'linea', de: [530, 110], a: [530, 250], flecha: true, color: 'amarillo', grosor: 6, desde: o.riel},
  {e: 'texto', en: [660, 230], texto: 'empuje del riel', color: 'amarillo', desde: o.riel},
  {e: 'circulo', c: [500, 330], r: 10, color: 'amarillo', relleno: true, desde: o.centro},
  {e: 'texto', en: [500, 390], texto: 'centro', color: 'amarillo', desde: o.centro},
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'montana-rusa-de-cabeza',
  id: 'Atemporales-MontanaRusa',
  ninos: true,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Montaña rusa',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [nino9('sofi', 'izq', [{en: 'cabeza', expresion: 'sorpresa', pose: 'celebra'}], {expresion: 'feliz', pose: 'celebra'}), nino9('mateo', 'der', [{en: 'cabeza', expresion: 'sorpresa', pose: 'celebra'}], {expresion: 'feliz', pose: 'celebra'})],
      globos: [{quien: 'mateo', texto: '¡Estamos de cabeza y no nos caemos!', en: 'cabeza', hasta: 'sostiene'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:montana-rusa-loop', titulo: '¡Aaaah!'},
        {en: 'cinturon', tipo: 'sello', texto: 'SPOILER: NO ES EL CINTURÓN', capa: true, hasta: 'hoy'},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: '¿Por qué NO', color: 'blanco', tamano: 110}, {texto: 'se cae?', tamano: 170}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Por qué no se cae',
      l2: 'la MONTAÑA RUSA?',
      materia: MATERIA,
      nino: 'sofi',
      globo: {texto: '¡Profe, quiero entenderlo para subirme otra vez!', en: 'quiere', hasta: 'plan'},
      tamano2: 120,
      extra: [{en: 'gravedad', tipo: 'pildora', texto: 'Gravedad · Velocidad · Inercia · Fuerza centrípeta', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'La gravedad',
      elenco: [profe9([{en: 'apaga', pose: 'senala'}, {en: 'rapido', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'LA GRAVEDAD SIEMPRE JALA', columnas: 3, items: [
          {texto: 'Cae una manzana', desde: 'manzana', icono: 'fluent-emoji:red-apple'},
          {texto: 'Baja una pelota', desde: 'pelota', icono: 'fluent-emoji:soccer-ball'},
          {texto: 'Te quedas en el piso', desde: 'piso', icono: 'fluent-emoji:person-standing'},
        ]},
        {en: 'apaga', tipo: 'diagrama', titulo: 'Incluso de cabeza', elementos: loop({grav: 'cabeza'})},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'La primera subida',
      elenco: [profe9([{en: 'tanque', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El perfil del recorrido', elementos: [
          {e: 'poli', puntos: [[40, 560], [200, 80], [330, 520], [450, 220], [560, 520], [660, 330], [760, 520], [960, 520]], color: 'blanco', grosor: 6},
          {e: 'cota', de: [120, 560], a: [120, 80], texto: 'la más alta', separa: -10, desde: 'alta'},
          {e: 'texto', en: [200, 50], texto: 'cadena con motor', color: 'cian', desde: 'cadena'},
          {e: 'texto', en: [450, 190], texto: 'más baja', color: 'amarillo', desde: 'colina'},
          {e: 'texto', en: [660, 300], texto: 'más baja aún', color: 'amarillo', desde: 'colina'},
        ]},
        {en: 'guardada', tipo: 'comparar', izq: {titulo: 'ARRIBA', icono: 'fluent-emoji:mountain', color: 'turquesa', items: [{texto: 'energía **guardada**', desde: 'guardada'}]}, der: {titulo: 'ABAJO', icono: 'fluent-emoji:rocket', color: 'rojo', desde: 'bajar', items: [{texto: '**velocidad**', desde: 'bajar'}]}},
        {en: 'tanque', tipo: 'figura', icono: 'fluent-emoji:fuel-pump', texto: 'La primera subida:', sub: 'el tanque de gasolina del viaje', tamano: 240},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'La inercia',
      elenco: [profe9([{en: 'pelota', pose: 'senala'}, {en: 'disparada', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'INERCIA', texto: 'Lo que se mueve quiere seguir **en línea recta**, si nada lo desvía.', icono: 'fluent-emoji:straight-ruler', color: 'turquesa'},
        {en: 'pelota', tipo: 'diagrama', titulo: 'La pelota y la cuerda', elementos: [
          {e: 'circulo', c: [400, 320], r: 200, color: 'blanco', punteado: true},
          {e: 'circulo', c: [400, 320], r: 10, color: 'blanco', relleno: true},
          {e: 'linea', de: [400, 320], a: [541, 179], color: 'amarillo', grosor: 4},
          {e: 'circulo', c: [541, 179], r: 26, color: 'rojo', relleno: true},
          {e: 'linea', de: [541, 179], a: [900, 179 + 359], color: 'cian', grosor: 6, flecha: true, punteado: true, desde: 'suelto'},
          {e: 'texto', en: [780, 400], texto: '¡sale derecho!', color: 'cian', desde: 'disparada'},
        ]},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Fuerza centrípeta',
      elenco: [profe9([{en: 'centripeta', pose: 'senala'}, {en: 'treinta', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'En la cima del loop', elementos: loop({vel: 'rapido', riel: 'empujandolo', grav: 'curvo', centro: 'centro'})},
        {en: 'centripeta', tipo: 'tarjeta', titulo: 'FUERZA CENTRÍPETA', texto: 'La fuerza que **busca el centro** de la curva.', icono: 'fluent-emoji:bullseye', color: 'amarillo'},
        {en: 'diez', tipo: 'cifra', valor: '≈ 36 km/h', texto: 'basta en la cima de un loop de 10 m de radio', icono: 'fluent-emoji:automobile'},
      ],
    },
    '07': {
      fondo: 'blueprint',
      plano: 'Error de Mateo',
      elenco: [profe9([{en: 'clase', pose: 'senala'}, {en: 'ruedas', pose: 'explica'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'celebra'})],
      globos: [{quien: 'mateo', texto: '¡Lo que me salva es el cinturón!', en: 'seguro', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'sello', texto: 'EL ARNÉS ES PROTECCIÓN EXTRA'},
        {en: 'balde', tipo: 'figura', icono: 'fluent-emoji:bucket', texto: 'El balde que no moja', tamano: 260},
        {en: 'ruedas', tipo: 'diagrama', titulo: 'Abrazado al riel', elementos: [
          {e: 'poli', cerrado: true, puntos: [[200, 260], [800, 260], [800, 340], [200, 340]], color: 'blanco', grosor: 6},
          {e: 'circulo', c: [380, 220], r: 36, color: 'cian', desde: 'arriba'},
          {e: 'circulo', c: [620, 220], r: 36, color: 'cian', desde: 'arriba'},
          {e: 'circulo', c: [380, 380], r: 36, color: 'amarillo', desde: 'abajo'},
          {e: 'circulo', c: [620, 380], r: 36, color: 'amarillo', desde: 'abajo'},
          {e: 'circulo', c: [160, 300], r: 30, color: 'verde', desde: 'lados'},
          {e: 'circulo', c: [840, 300], r: 30, color: 'verde', desde: 'lados'},
          {e: 'texto', en: [500, 520], texto: 'ruedas arriba, abajo y a los lados', color: 'amarillo', desde: 'lados'},
        ]},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'MISIÓN · El balde', en: 0.2},
      elenco: [profe9([{en: 'despacio', expresion: 'preocupado', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'cae', expresion: 'sorpresa', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'sofi', texto: '¡El agua no se cae!', en: 'cae', hasta: 'inercia'}],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'ANTES DE EMPEZAR', texto: 'Al **aire libre**, con **poca agua**, con un **adulto** y lejos de otras personas.', icono: 'fluent-emoji:warning', color: 'rojo'},
        {en: 'balancealo', tipo: 'piezas', columnas: 2, items: [
          {texto: 'Balancéalo', desde: 'balancealo', icono: 'fluent-emoji:bucket'},
          {texto: '¡Vuelta completa rápida!', desde: 'giralo', icono: 'fluent-emoji:counterclockwise-arrows-button'},
        ]},
        {en: 'despacio', tipo: 'pildora', texto: 'Si giras muy despacio… ¡te mojas!', color: 'amarillo'},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Loop de canicas',
      etiqueta: {texto: 'MISIÓN · Montaña rusa de canicas', en: 0.2},
      elenco: [profe9([{en: 'arriba', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Rampa + loop de cartulina', elementos: [
          {e: 'poli', puntos: [[60, 80], [380, 520], [600, 520]], color: 'blanco', grosor: 6},
          {e: 'circulo', c: [600, 400], r: 120, color: 'blanco', grosor: 6},
          {e: 'circulo', c: [250, 340], r: 14, color: 'rojo', relleno: true, desde: 'baja'},
          {e: 'texto', en: [250, 300], texto: 'desde abajo: ✗', color: 'rojo', desde: 'cae'},
          {e: 'circulo', c: [80, 100], r: 14, color: 'verde', relleno: true, desde: 'arriba'},
          {e: 'texto', en: [200, 60], texto: 'desde más arriba: ✓', color: 'verde', desde: 'completa'},
          {e: 'cota', de: [860, 520], a: [860, 280], texto: 'r', separa: 0},
        ]},
        {en: 'media', tipo: 'cifra', valor: '> 2,5 × r', texto: 'la altura mínima para soltarla (en la práctica, un poco más)', icono: 'fluent-emoji:triangular-ruler'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Diciembre de 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '≈ 250 km/h', texto: 'Falcon’s Flight · Arabia Saudita · la más rápida del mundo', icono: 'fluent-emoji:roller-coaster'},
        {en: 'acantilado', tipo: 'barras', titulo: 'Récords', sufijo: ' m', items: [{texto: 'Caída por el acantilado', valor: 150, color: 'rojo'}, {texto: 'Recorrido (≈ 4 km)', valor: 4000, color: 'turquesa', desde: 'cuatro'}]},
        {en: 'motores', tipo: 'tarjeta', titulo: '¿DE DÓNDE SALE TANTA VELOCIDAD?', texto: 'De la **altura**… y de **motores** que la empujan en algunos tramos.', icono: 'fluent-emoji:rocket', color: 'naranja'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Werner Stengel', sub: 'ingeniero, 1976', pelo: 'canoso', ropa: 'traje', gafas: true, accesorio: 'rollo'},
      anio: '1895',
      sub: 'El loop en forma de gota',
      nino: 'sofi',
      invitadoEn: 'ingeniero',
      globos: [{quien: 'sofi', texto: '¿Por qué tiene forma de gota al revés?', en: 'gota', hasta: 'parque'}],
      bloques: [
        {en: 'flip', tipo: 'tarjeta', titulo: 'FLIP FLAP RAILWAY · 1895', texto: 'Un loop **circular**: el apretón abajo lastimaba el cuello.', icono: 'fluent-emoji:face-with-head-bandage', color: 'rojo'},
        {en: 'gota', tipo: 'comparar', izq: {titulo: 'CÍRCULO', icono: 'fluent-emoji:red-circle', color: 'rojo', items: [{texto: 'viaje brusco', desde: 'gota'}]}, der: {titulo: 'GOTA AL REVÉS', icono: 'fluent-emoji:droplet', color: 'verde', desde: 'gota', items: [{texto: 'más cerrado arriba, más suave', desde: 'suave'}]}},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: '¿Por qué la primera subida de una montaña rusa es la más alta?',
      opciones: ['Para que se vea bonita', 'Ahí gana la energía para todo el recorrido', 'Porque arriba está el motor'],
      correcta: 1,
      en: 'primera',
      respuesta: 'respuesta',
      explica: 'Ninguna colina puede ser más alta que la primera.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'jaja', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Para ver todo el parque desde arriba!', en: 'mateo', hasta: 'jaja'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'RETO EXTRA', texto: 'Dibuja tu montaña rusa: primera subida **la más alta** y un loop **en forma de gota**.', icono: 'fluent-emoji:notebook', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['La gravedad siempre jala hacia abajo', 'Por inercia, el carrito quiere seguir derecho', 'El riel lo empuja al centro: fuerza centrípeta'],
      siguiente: '¿Cómo puede una planta atrapar insectos?',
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
      gancho: [{en: 0, tipo: 'foto', src: 'img:montana-rusa-loop', titulo: '¿Por qué no te caes?'}],
      idea: [
        {en: 0, tipo: 'tarjeta', titulo: 'INERCIA', texto: 'Quieres seguir **derecho**.', icono: 'fluent-emoji:straight-ruler', color: 'turquesa'},
        {en: 'riel', tipo: 'diagrama', elementos: loop({vel: 'riel', riel: 'centripeta'})},
        {en: 'cinturon', tipo: 'pildora', texto: 'El cinturón: solo protección extra', color: 'amarillo'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:bucket', texto: '¡De cabeza y no se cae!', tamano: 360}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: [
          {e: 'circulo', c: [500, 300], r: 230, color: 'blanco', punteado: true},
          {e: 'icono', en: [500, 70], icono: 'fluent-emoji:bucket', tam: 110},
          {e: 'linea', de: [500, 70], a: [760, 70], flecha: true, color: 'cian', grosor: 6, desde: 'recta'},
          {e: 'linea', de: [500, 120], a: [500, 260], flecha: true, color: 'amarillo', grosor: 6, desde: 'fondo'},
        ]},
        {en: 'afuera', tipo: 'tarjeta', titulo: 'HAZLO BIEN', texto: 'Afuera, con **poca agua** y con un **adulto**.', icono: 'fluent-emoji:warning', color: 'rojo'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿POR QUÉ', tamano: 120}, {texto: 'NO SE CAE?', color: 'blanco', tamano: 140}, {texto: 'la física del loop', color: 'cian', tamano: 64}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'celebra',
    figura: {icono: 'fluent-emoji:roller-coaster'},
    insignia: 'PARA NIÑOS',
  },
};
