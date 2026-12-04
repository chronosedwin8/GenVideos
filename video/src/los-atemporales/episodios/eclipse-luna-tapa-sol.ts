import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/eclipse-luna-tapa-sol/manifest.json';
import m1 from '../../../public/los-atemporales/eclipse-luna-tapa-sol/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/eclipse-luna-tapa-sol/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo puede la Luna tapar el Sol si es muchísimo más pequeña? · primaria 4.º–6.º. */
const MATERIA = 'Ciencias · 4.º a 6.º';

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'eclipse-luna-tapa-sol',
  id: 'Atemporales-Eclipse',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'noche',
      elenco: [nino9('mateo', 'der', [{en: 'misterio', expresion: 'pensando', pose: 'piensa'}], {expresion: 'sorpresa', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Se hizo de noche al mediodía!', en: 'noche', hasta: 'eclipse'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:eclipse-total', titulo: 'Un eclipse total de Sol'},
        {en: 'misterio', tipo: 'comparar', izq: {titulo: 'SOL', icono: 'fluent-emoji:sun', color: 'amarillo', items: [{texto: 'gigantesco', desde: 'gigantesco'}]}, der: {titulo: 'LUNA', icono: 'fluent-emoji:full-moon', color: 'turquesa', desde: 'pequena', items: [{texto: 'muchísimo más pequeña', desde: 'pequena'}]}},
        {en: 'resolvemos', tipo: 'titulo', lineas: [{texto: '¿Cómo la Luna', color: 'blanco', tamano: 110}, {texto: 'TAPA al Sol?', tamano: 160}]},
      ],
    },
    '02': {
      ...presentacion9({
        l1: '¿Cómo la LUNA',
        l2: 'tapa al SOL?',
        materia: MATERIA,
        nino: 'sofi',
        globo: {texto: '¿Y por qué no pasa todos los días?', en: 'pregunta', hasta: 'excelente'},
      }),
      bloques: [
        {en: 0, tipo: 'cortinilla'},
        {en: 'soy', tipo: 'titulo', lineas: [{texto: '¿Cómo la LUNA', color: 'blanco', tamano: 96}, {texto: 'tapa al SOL?', tamano: 140}], sub: MATERIA},
        {en: 'regla', tipo: 'tarjeta', titulo: 'LA REGLA MÁS IMPORTANTE', texto: '**Nunca** mires el Sol directamente. Ni siquiera durante un eclipse.', icono: 'fluent-emoji:warning', color: 'rojo'},
      ],
    },
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'moneda', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '+ 1 000 000', texto: 'Tierras cabrían dentro del Sol', icono: 'fluent-emoji:sun'},
        {en: 'canica', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Sol: una pelota gigante', desde: 'estrella', icono: 'fluent-emoji:sun'},
          {texto: 'Tierra: una pelota', desde: 'pelota', icono: 'fluent-emoji:globe-showing-americas'},
          {texto: 'Luna: una canica', desde: 'canica', icono: 'fluent-emoji:full-moon'},
        ]},
        {en: 'cuatrocientas', tipo: 'cifra', valor: '≈ 400 veces', texto: 'más ancho el Sol que la Luna', icono: 'fluent-emoji:straight-ruler'},
        {en: 'moneda', tipo: 'comparar', izq: {titulo: 'LUNA', icono: 'fluent-emoji:coin', color: 'turquesa', items: [{texto: 'una moneda', desde: 'moneda'}]}, der: {titulo: 'SOL', icono: 'fluent-emoji:yellow-circle', color: 'amarillo', desde: 'mesa', items: [{texto: 'una mesa redonda enorme', desde: 'mesa'}]}},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe9([{en: 'pulgar', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'si', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:thumbs-up', texto: 'Estira el brazo y levanta el pulgar', tamano: 260},
        {en: 'edificio', tipo: 'diagrama', titulo: 'Lo cercano tapa lo lejano', elementos: [
          {e: 'circulo', c: [80, 300], r: 18, color: 'blanco', relleno: true},
          {e: 'linea', de: [100, 290], a: [900, 120], color: 'cian', punteado: true},
          {e: 'linea', de: [100, 310], a: [900, 480], color: 'cian', punteado: true},
          {e: 'linea', de: [260, 255], a: [260, 345], color: 'amarillo', grosor: 14},
          {e: 'texto', en: [260, 400], texto: 'pulgar', color: 'amarillo'},
          {e: 'poli', cerrado: true, puntos: [[860, 120], [940, 120], [940, 480], [860, 480]], color: 'blanco', grosor: 5},
          {e: 'texto', en: [900, 540], texto: 'edificio', color: 'blanco'},
        ]},
        {en: 'aparente', tipo: 'tarjeta', titulo: 'TAMAÑO APARENTE', texto: 'Qué tan grande **se ve** algo desde donde estás.', icono: 'fluent-emoji:eye', color: 'violeta'},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'magia', expresion: 'sorpresa', pose: 'celebra'}, {en: 'tapa', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'La coincidencia del 400', pasos: [{expr: 'Sol: 400 veces más ANCHO', desde: 'ancho'}, {expr: 'Sol: 400 veces más LEJOS', desde: 'lejos'}, {expr: '→ se ven del MISMO tamaño', desde: 'compensan', color: 'amarillo'}]},
        {en: 'tapa', tipo: 'figura', icono: 'fluent-emoji:jar', texto: 'Como una tapa en un frasco', tamano: 260},
        {en: 'coincidencia', tipo: 'pildora', texto: 'Una coincidencia muy afortunada', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'noche',
      elenco: [profe9([{en: 'inclinado', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Sol, Luna y Tierra en fila', elementos: [
          {e: 'circulo', c: [110, 300], r: 100, color: 'amarillo', relleno: true},
          {e: 'circulo', c: [560, 300], r: 22, color: 'blanco', relleno: true},
          {e: 'circulo', c: [860, 300], r: 80, color: 'cian', grosor: 5},
          {e: 'poli', cerrado: true, relleno: true, puntos: [[560, 278], [800, 285], [800, 315], [560, 322]], color: 'blanco', desde: 'sombra'},
          {e: 'texto', en: [860, 420], texto: 'total + parcial', color: 'cian', desde: 'parcial'},
        ]},
        {en: 'inclinado', tipo: 'diagrama', titulo: 'Un aro un poquito torcido (≈ 5°)', elementos: [
          {e: 'circulo', c: [500, 300], r: 60, color: 'cian', relleno: true},
          {e: 'poli', cerrado: true, puntos: [[150, 250], [500, 190], [850, 350], [500, 410]], color: 'blanco', punteado: true, grosor: 4},
          {e: 'circulo', c: [850, 350], r: 16, color: 'blanco', relleno: true},
        ]},
        {en: 'alineados', tipo: 'pildora', texto: 'Solo de vez en cuando quedan alineados', color: 'amarillo'},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'hago', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Son iguales! ¡Míralos en el cielo!', en: 'seguro', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'sello', texto: 'SE VEN IGUALES, PERO NO SON IGUALES'},
        {en: 'moneda', tipo: 'figura', icono: 'fluent-emoji:coin', texto: 'Una moneda tapa la lámpara del techo', tamano: 250},
        {en: 'otro', tipo: 'comparar', izq: {titulo: 'ECLIPSE DE SOL', icono: 'fluent-emoji:sun', color: 'amarillo', items: [{texto: 'la Luna tapa al Sol', desde: 'otro'}]}, der: {titulo: 'ECLIPSE DE LUNA', icono: 'fluent-emoji:full-moon', color: 'rojo', desde: 'sombra', items: [{texto: 'la sombra de la Tierra cubre la Luna: **rojiza**', desde: 'rojizo'}]}},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'MISIÓN · Eclipse seguro', en: 0.2},
      elenco: [profe9([{en: 'colador', pose: 'senala'}, {en: 'normales', expresion: 'preocupado', pose: 'explica'}]), nino9('sofi', 'der', [{en: 'aparece', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'sofi', texto: '¡Veo el Sol en la hoja sin mirarlo!', en: 'aparece', hasta: 'colador'}],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'PROYECTOR DE SOL', items: [
          {texto: 'Caja de zapatos con **aluminio** en un hueco', desde: 'caja', icono: 'fluent-emoji:package'},
          {texto: 'Un **agujerito** de alfiler (con un adulto)', desde: 'alfiler', icono: 'fluent-emoji:pushpin'},
          {texto: '**Hoja blanca** adentro, de espaldas al Sol', desde: 'hoja', icono: 'fluent-emoji:page-facing-up'},
        ]},
        {en: 'aparece', tipo: 'foto', src: 'img:proyector-eclipse', titulo: 'El Sol proyectado'},
        {en: 'colador', tipo: 'foto', src: 'img:eclipse-anular', titulo: 'Con un colador (o las hojas de un árbol)', pie: 'muchos solecitos con mordisco'},
        {en: 'normales', tipo: 'tarjeta', titulo: '¡NUNCA!', texto: 'Ni gafas de sol normales: solo **gafas certificadas** para eclipses.', icono: 'fluent-emoji:warning', color: 'rojo'},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'ovalado', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'anillo', expresion: 'sorpresa', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'mateo', texto: '¡Un anillo de fuego!', en: 'anillo', hasta: 'anular'}],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Un camino un poquito ovalado', elementos: [
          {e: 'circulo', c: [500, 300], r: 50, color: 'cian', relleno: true},
          {e: 'poli', cerrado: true, puntos: Array.from({length: 40}, (_, k) => [500 + 380 * Math.cos((k / 40) * 2 * Math.PI) + 60, 300 + 200 * Math.sin((k / 40) * 2 * Math.PI)] as [number, number]), color: 'blanco', punteado: true},
          {e: 'texto', en: [200, 300], texto: 'cerca', color: 'amarillo', desde: 'cerca'},
          {e: 'texto', en: [880, 300], texto: 'lejos', color: 'amarillo', desde: 'lejos'},
        ]},
        {en: 'lejos#2', tipo: 'comparar', izq: {titulo: 'CERCA', icono: 'fluent-emoji:new-moon', color: 'turquesa', items: [{texto: 'tapa todo: **total**', desde: 'total'}]}, der: {titulo: 'LEJOS', icono: 'fluent-emoji:ring', color: 'naranja', desde: 'alcanza', items: [{texto: 'deja un anillo: **anular**', desde: 'anular'}]}},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2026 y 2027', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: '12 DE AGOSTO DE 2026', texto: 'Eclipse total en **España, Islandia y Groenlandia**: casi 2 minutos en España.', icono: 'fluent-emoji:sun', color: 'naranja'},
        {en: 'veintisiete', tipo: 'cifra', valor: '6 min 23 s', texto: '2 de agosto de 2027: el más largo visible desde tierra hasta 2114', icono: 'fluent-emoji:stopwatch'},
        {en: 'egipto', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Sur de España', desde: 'espana#2', icono: 'fluent-emoji:sun'},
          {texto: 'Norte de África', desde: 'africa', icono: 'fluent-emoji:desert'},
          {texto: 'Egipto', desde: 'egipto', icono: 'fluent-emoji:camel'},
        ]},
        {en: 'colombia', tipo: 'pildora', texto: 'Desde Colombia no se verá: síguelo por internet', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Arthur Eddington', sub: 'isla de Príncipe, 1919', pelo: 'corto', colorPelo: '#3A2A1E', ropa: 'traje', accesorio: 'telescopio'},
      anio: '1919',
      sub: 'El eclipse que le dio la razón a Einstein',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¡La luz se dobla!', en: 'doblado', hasta: 'sudamerica'}],
      bloques: [
        {en: 'einstein', tipo: 'diagrama', titulo: 'La idea de Einstein', elementos: [
          {e: 'circulo', c: [500, 300], r: 90, color: 'amarillo', relleno: true},
          {e: 'poli', puntos: [[60, 120], [360, 160], [500, 190], [640, 160], [940, 120]], color: 'cian', grosor: 5, desde: 'dobla'},
          {e: 'texto', en: [500, 90], texto: 'la luz de una estrella se curva', color: 'cian', desde: 'dobla'},
        ]},
        {en: 'equipos', tipo: 'comparar', izq: {titulo: 'SOBRAL', icono: 'fluent-emoji:camera', color: 'verde', items: [{texto: 'Brasil', desde: 'brasil'}]}, der: {titulo: 'PRÍNCIPE', icono: 'fluent-emoji:telescope', color: 'naranja', desde: 'principe', items: [{texto: 'África · Eddington', desde: 'principe'}]}},
        {en: 'sudamerica', tipo: 'pildora', texto: 'Un eclipse en Sudamérica ayudó a demostrarlo', color: 'amarillo'},
      ],
    }),
    '12': reto9({
      pregunta: '¿Por qué la Luna puede tapar al Sol?',
      opciones: ['Porque la Luna es más grande', 'Porque la Luna está mucho más cerca', 'Porque el Sol se apaga un rato'],
      correcta: 1,
      en: 'tapar',
      respuesta: 'respuesta',
      explica: '400 veces más ancho, pero 400 veces más lejos.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'jaja', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Porque el Sol se va a dormir un rato!', en: 'mateo', hasta: 'jaja'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'PREGUNTA EXTRA', texto: '¿Se puede mirar un eclipse sin protección? **¡NUNCA!**', icono: 'fluent-emoji:warning', color: 'rojo'}],
    }),
    '13': cierre9({
      ideas: ['El Sol: 400 veces más ancho y 400 veces más lejos', 'Eclipse = Sol, Luna y Tierra en línea', 'Nunca mires el Sol directamente'],
      siguiente: '¿Por qué el balón tiene pentágonos y hexágonos?',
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
      gancho: [{en: 0, tipo: 'foto', src: 'img:eclipse-total', titulo: '¿Cómo la tapa?'}],
      idea: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:thumbs-up', texto: 'Tu pulgar tapa un edificio', tamano: 300},
        {en: 'cuatrocientas', tipo: 'operacion', pasos: [{expr: '400 × más ancho', desde: 'cuatrocientas'}, {expr: '400 × más lejos', desde: 'lejos'}]},
        {en: 'tapa#3', tipo: 'figura', icono: 'fluent-emoji:jar', texto: 'Encaja como una tapa', tamano: 300},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'cifra', valor: '2 ago 2027', texto: 'el eclipse más largo hasta 2114', icono: 'fluent-emoji:sun'}],
      idea: [
        {en: 0, tipo: 'cifra', valor: '+ 6 minutos', texto: 'de noche en pleno día (Egipto)', icono: 'fluent-emoji:stopwatch'},
        {en: 'linea', tipo: 'figura', icono: 'fluent-emoji:new-moon', texto: 'Sol, Luna y Tierra en línea', tamano: 300},
        {en: 'colombia', tipo: 'pildora', texto: 'Desde Colombia: por internet', color: 'amarillo'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿CÓMO LA LUNA', tamano: 100}, {texto: 'TAPA AL SOL?', color: 'blanco', tamano: 130}, {texto: 'el truco del 400', color: 'cian', tamano: 64}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:new-moon'},
    insignia: 'PARA NIÑOS',
  },
};
