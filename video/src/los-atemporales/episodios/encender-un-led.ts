import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/encender-un-led/manifest.json';
import m1 from '../../../public/los-atemporales/encender-un-led/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/encender-un-led/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo encender un LED con una pila? · primaria 4.º–6.º · blueprint. Seguridad: solo pilas AA. */
const MATERIA = 'Tecnología · 4.º a 6.º';

/** Circuito en el lienzo: pila (izq), resistencia (arriba), LED (der); `desde` por pieza. */
const circuito = (o: {pila?: string; res?: string; led?: string; cables?: string; corriente?: string; abierto?: boolean} = {}): ElementoDiagrama[] => [
  {e: 'poli', puntos: [[200, 160], [200, 480], [800, 480], [800, 160], [620, 160]], color: 'blanco', grosor: 5, desde: o.cables},
  {e: 'linea', de: [200, 160], a: [380, 160], color: 'blanco', grosor: 5, desde: o.cables},
  {e: 'linea', de: [170, 300], a: [230, 300], color: 'blanco', grosor: 8, desde: o.pila},
  {e: 'linea', de: [185, 330], a: [215, 330], color: 'blanco', grosor: 8, desde: o.pila},
  {e: 'texto', en: [130, 300], texto: '+', tam: 44, color: 'rojo', desde: o.pila},
  {e: 'texto', en: [130, 345], texto: '−', tam: 44, color: 'cian', desde: o.pila},
  {e: 'poli', puntos: [[380, 160], [400, 130], [430, 190], [460, 130], [490, 190], [520, 130], [550, 190], [580, 130], [600, 160], [620, 160]], color: 'amarillo', grosor: 5, desde: o.res},
  {e: 'texto', en: [500, 100], texto: '100 Ω', color: 'amarillo', desde: o.res},
  {e: 'poli', cerrado: true, puntos: [[770, 280], [830, 280], [800, 340]], color: 'rojo', grosor: 5, desde: o.led},
  {e: 'linea', de: [770, 345], a: [830, 345], color: 'rojo', grosor: 5, desde: o.led},
  {e: 'linea', de: [850, 290], a: [900, 250], flecha: true, color: 'rojo', desde: o.led},
  {e: 'texto', en: [900, 330], texto: 'LED', color: 'rojo', desde: o.led},
  ...(o.corriente ? [{e: 'circulo', c: [500, 480], r: 14, color: 'cian', relleno: true, desde: o.corriente} as ElementoDiagrama, {e: 'linea', de: [560, 480], a: [700, 480], flecha: true, color: 'cian', desde: o.corriente} as ElementoDiagrama] : []),
];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'encender-un-led',
  id: 'Atemporales-LED',
  ninos: true,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Primer circuito',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [nino9('mateo', 'izq', [{en: 'nada', expresion: 'preocupado', pose: 'quieto'}], {expresion: 'feliz', pose: 'explica'}), nino9('sofi', 'der', [{en: 'enciende', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'quieto'})],
      globos: [{quien: 'mateo', texto: '¡Está dañado!', en: 'danado', hasta: 'sofi'}],
      bloques: [
        {en: 0, tipo: 'piezas', columnas: 3, items: [
          {texto: 'Un LED', desde: 'led', icono: 'fluent-emoji:light-bulb'},
          {texto: 'Dos pilas', desde: 'pilas', icono: 'fluent-emoji:battery'},
          {texto: 'Cables', desde: 'cables', icono: 'fluent-emoji:electric-plug'},
        ]},
        {en: 'enciende', tipo: 'foto', src: 'img:led-rojo', titulo: '¡Se encendió!'},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'Tu primer', color: 'blanco', tamano: 110}, {texto: 'CIRCUITO', tamano: 170}]},
      ],
    },
    '02': {
      ...presentacion9({
        l1: '¡Enciende',
        l2: 'un LED!',
        materia: MATERIA,
        nino: 'sofi',
        globo: {texto: '¿Por qué tiene una pata más larga?', en: 'larga', hasta: 'reto'},
      }),
      bloques: [
        {en: 0, tipo: 'cortinilla'},
        {en: 'soy', tipo: 'titulo', lineas: [{texto: '¡Enciende', color: 'blanco', tamano: 96}, {texto: 'un LED!', tamano: 150}], sub: MATERIA},
        {en: 'regla', tipo: 'tarjeta', titulo: 'REGLA DE ORO', texto: 'Solo con **pilas**. **Nunca** toques ni conectes nada a un enchufe.', icono: 'fluent-emoji:no-entry', color: 'rojo'},
      ],
    },
    '03': {
      fondo: 'blueprint',
      plano: 'El circuito',
      elenco: [profe9([{en: 'pedacito', expresion: 'preocupado', pose: 'senala'}, {en: 'cerrado', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'CIRCUITO', texto: 'Un **camino cerrado** por donde viaja la electricidad.', icono: 'fluent-emoji:racing-car', color: 'turquesa'},
        {en: 'pista', tipo: 'diagrama', titulo: 'Como una pista de carritos', elementos: [
          {e: 'circulo', c: [500, 300], r: 220, color: 'blanco', grosor: 10},
          {e: 'icono', en: [500, 80], icono: 'fluent-emoji:racing-car', tam: 80},
          {e: 'linea', de: [690, 190], a: [740, 300], color: 'rojo', grosor: 16, desde: 'pedacito'},
          {e: 'texto', en: [870, 250], texto: '¡corte!', color: 'rojo', desde: 'pedacito'},
        ]},
        {en: 'decimos', tipo: 'comparar', izq: {titulo: 'CERRADO', icono: 'fluent-emoji:light-bulb', color: 'verde', items: [{texto: 'el LED **se enciende**', desde: 'cerrado'}]}, der: {titulo: 'ABIERTO', icono: 'fluent-emoji:prohibited', color: 'rojo', desde: 'abierto', items: [{texto: 'la electricidad **no viaja**', desde: 'abierto'}]}},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Las partes',
      elenco: [profe9([{en: 'ingenieros', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'EL EQUIPO', items: [
          {texto: '**Pila**: la fuente de energía', desde: 'pila', icono: 'fluent-emoji:battery'},
          {texto: '**Cables**: el camino', desde: 'cables', icono: 'fluent-emoji:electric-plug'},
          {texto: '**LED**: convierte la electricidad en luz', desde: 'led', icono: 'fluent-emoji:light-bulb'},
          {texto: '**Resistencia**: protege al LED', desde: 'resistencia', icono: 'fluent-emoji:shield'},
        ]},
        {en: 'ingenieros', tipo: 'diagrama', titulo: 'El plano del ingeniero', elementos: circuito({pila: 'ingenieros', res: 'simbolo', led: 'simbolo'})},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'El LED',
      elenco: [profe9([{en: 'larga', pose: 'senala'}, {en: 'tranquilo', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LED = DIODO EMISOR DE LUZ', texto: 'Un diodo es como una **calle de un solo sentido**.', icono: 'fluent-emoji:right-arrow', color: 'rojo'},
        {en: 'larga', tipo: 'diagrama', titulo: 'Las dos patas', elementos: [
          {e: 'poli', cerrado: true, puntos: [[420, 80], [580, 80], [580, 260], [420, 260]], color: 'rojo', grosor: 5},
          {e: 'arco', c: [500, 80], r: 80, de: 0, a: 180, color: 'rojo', grosor: 5},
          {e: 'linea', de: [460, 260], a: [460, 580], color: 'blanco', grosor: 6},
          {e: 'linea', de: [540, 260], a: [540, 480], color: 'blanco', grosor: 6, desde: 'corta'},
          {e: 'cota', de: [380, 260], a: [380, 580], texto: 'larga', separa: -10},
          {e: 'texto', en: [300, 450], texto: '+ ánodo', color: 'rojo', desde: 'larga'},
          {e: 'texto', en: [700, 400], texto: '− cátodo', color: 'cian', desde: 'corta'},
          {e: 'linea', de: [585, 80], a: [585, 260], color: 'amarillo', grosor: 8, desde: 'plano'},
          {e: 'texto', en: [740, 170], texto: 'borde plano = −', color: 'amarillo', desde: 'plano'},
        ]},
        {en: 'tranquilo', tipo: 'pildora', texto: 'Al revés no prende, pero con 2 pilas no se daña', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'La resistencia',
      elenco: [profe9([{en: 'manguera', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'La resistencia:', color: 'blanco', tamano: 100}, {texto: 'el GUARDIÁN', tamano: 150}]},
        {en: 'manguera', tipo: 'figura', icono: 'fluent-emoji:droplet', texto: 'Como apretar una manguera', sub: 'frena un poquito la corriente', tamano: 250},
        {en: 'cien', tipo: 'foto', src: 'img:resistencias', titulo: 'Resistencia de 100 ohmios', pie: 'marrón · negro · marrón'},
      ],
    },
    '07': {
      fondo: 'blueprint',
      plano: 'Error de Mateo',
      elenco: [profe9([{en: 'tecnologia', pose: 'senala'}, {en: 'solo', expresion: 'preocupado', pose: 'explica'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}, {en: 'regla', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'quieto'})],
      globos: [{quien: 'mateo', texto: '¡Pata larga, al más!', en: 'sabe', hasta: 'otro'}],
      bloques: [
        {en: 0, tipo: 'sello', texto: '¡NO ESTÁ DAÑADO: ESTÁ AL REVÉS!'},
        {en: 'regla', tipo: 'titulo', lineas: [{texto: 'Pata LARGA,', tamano: 150}, {texto: 'al MÁS', color: 'blanco', tamano: 150}]},
        {en: 'solo', tipo: 'diagrama', titulo: 'Un solo cable: circuito ABIERTO', elementos: [
          {e: 'linea', de: [200, 300], a: [700, 300], color: 'blanco', grosor: 6},
          {e: 'icono', en: [150, 300], icono: 'fluent-emoji:battery', tam: 100},
          {e: 'icono', en: [760, 300], icono: 'fluent-emoji:light-bulb', tam: 100},
          {e: 'texto', en: [500, 420], texto: '✗ falta el camino de vuelta', color: 'rojo'},
        ]},
      ],
    },
    '08': {
      fondo: 'blueprint',
      plano: 'Construcción',
      etiqueta: {texto: 'MISIÓN · Arma el circuito', en: 0.2},
      elenco: [profe9([{en: 'listo', expresion: 'feliz', pose: 'celebra'}]), nino9('sofi', 'der', [{en: 'felicitaciones', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¡Se encendió! ¡Mi primer circuito!', en: 'felicitaciones', hasta: 99}],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Paso a paso (con un adulto)', elementos: circuito({pila: 'uno', cables: 'dos', res: 'dos', led: 'tres', corriente: 'listo'})},
        {en: 'listo', tipo: 'pildora', texto: '¡LISTO! El LED se enciende 💡', color: 'verde', capa: true},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'Detectives',
      elenco: [profe9([{en: 'clip', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'aislante', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¿Y si pongo mi goma de borrar?', en: 'mateo', hasta: 'crees'}],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: '¿Qué conduce la electricidad?', izq: {titulo: 'CONDUCTORES', icono: 'fluent-emoji:paperclip', color: 'verde', items: [{texto: 'clip de metal ✓', desde: 'clip'}, {texto: 'moneda ✓', desde: 'moneda'}]}, der: {titulo: 'AISLANTES', icono: 'fluent-emoji:prohibited', color: 'rojo', desde: 'aislante', items: [{texto: 'goma de borrar ✗', desde: 'aislante'}, {texto: 'plástico y madera ✗', desde: 'plastico'}]}},
        {en: 'metal#3', tipo: 'tarjeta', titulo: 'POR ESO LOS CABLES…', texto: '…tienen **metal** por dentro y **plástico** por fuera.', icono: 'fluent-emoji:electric-plug', color: 'turquesa'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'BOMBILLO ANTIGUO', icono: 'fluent-emoji:fire', color: 'rojo', items: [{texto: 'casi todo se vuelve **calor**', desde: 'calor'}]}, der: {titulo: 'LED', icono: 'fluent-emoji:light-bulb', color: 'verde', desde: 'setenta', items: [{texto: '**75 % menos** energía', desde: 'setenta'}]}},
        {en: 'informe', tipo: 'barras', titulo: 'Electricidad del mundo usada en luz', sufijo: ' %', items: [{texto: 'Año 2000', valor: 19, color: 'rojo'}, {texto: 'Año 2025', valor: 12, color: 'verde', desde: 'ahora'}]},
        {en: 'planeta', tipo: 'figura', icono: 'fluent-emoji:globe-showing-americas', texto: 'Tu lucecita ayuda al planeta', tamano: 240},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Nick Holonyak', sub: 'EE. UU., 1962', pelo: 'corto', colorPelo: '#2A2A2A', ropa: 'bata', gafas: true, accesorio: 'ninguno'},
      anio: '1962',
      sub: 'La primera lucecita roja',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¿Y por qué tardaron tanto con el azul?', en: 'pregunta', hasta: 'materiales'}],
      bloques: [
        {en: 'rojo', tipo: 'figura', icono: 'fluent-emoji:red-circle', texto: 'El primer LED visible: ROJO', tamano: 240},
        {en: 'nobel', tipo: 'cifra', valor: 'Nobel 2014', texto: 'por el LED azul (3 científicos nacidos en Japón)', icono: 'fluent-emoji:1st-place-medal'},
        {en: 'blanca', tipo: 'diagrama', titulo: 'Rojo + verde + azul = blanco', elementos: [
          {e: 'circulo', c: [420, 240], r: 150, color: 'rojo', relleno: true},
          {e: 'circulo', c: [580, 240], r: 150, color: 'verde', relleno: true},
          {e: 'circulo', c: [500, 380], r: 150, color: 'cian', relleno: true},
          {e: 'texto', en: [500, 300], texto: 'blanco', color: 'blanco', tam: 40},
        ]},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: '¿Qué pasa si conectas el LED al revés?',
      opciones: ['Brilla más fuerte', 'No se enciende', 'Cambia de color'],
      correcta: 1,
      en: 'reves',
      respuesta: 'respuesta',
      explica: 'Es una calle de un solo sentido. Dale la vuelta y listo.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Esta me la sé!', en: 'mateo', hasta: 'segundos'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'PREGUNTA EXTRA', texto: '¿Clip o goma de borrar? Cierra el circuito el **clip**, porque es de metal.', icono: 'fluent-emoji:paperclip', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['Circuito = camino cerrado', 'Pata larga del LED, al más', 'La resistencia protege al LED'],
      siguiente: '¿Por qué el hielo flota en el agua?',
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
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '¿Tu LED', color: 'blanco', tamano: 140}, {texto: 'NO PRENDE?', tamano: 160}]}],
      idea: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:right-arrow', texto: 'Calle de un solo sentido', tamano: 300},
        {en: 'pata', tipo: 'titulo', lineas: [{texto: 'Pata LARGA', tamano: 150}, {texto: 'al MÁS +', color: 'blanco', tamano: 150}]},
        {en: 'resistencia', tipo: 'figura', icono: 'fluent-emoji:shield', texto: 'Y no olvides la resistencia', tamano: 300},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'piezas', columnas: 1, items: [{texto: 'Clip', desde: 0, icono: 'fluent-emoji:paperclip'}, {texto: 'Moneda', desde: 0, icono: 'fluent-emoji:coin'}, {texto: 'Goma de borrar', desde: 0, icono: 'fluent-emoji:pencil'}]}],
      idea: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'CONDUCEN', icono: 'fluent-emoji:check-mark-button', color: 'verde', items: [{texto: 'clip y moneda', desde: 'clip'}]}, der: {titulo: 'AISLAN', icono: 'fluent-emoji:cross-mark', color: 'rojo', desde: 'aislantes', items: [{texto: 'goma y plástico', desde: 'aislantes'}]}},
        {en: 'cables', tipo: 'tarjeta', titulo: 'LOS CABLES', texto: 'Metal por dentro, **plástico** por fuera.', icono: 'fluent-emoji:electric-plug', color: 'turquesa'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¡ENCIENDE', tamano: 120}, {texto: 'UN LED!', color: 'blanco', tamano: 150}, {texto: 'tu primer circuito', color: 'cian', tamano: 64}],
    personaje: 'mateo',
    expresion: 'feliz',
    pose: 'celebra',
    figura: {icono: 'fluent-emoji:light-bulb'},
    insignia: 'PARA NIÑOS',
  },
};
