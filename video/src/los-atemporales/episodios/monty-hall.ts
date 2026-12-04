import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/monty-hall/manifest.json';
import m1 from '../../../public/los-atemporales/monty-hall/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/monty-hall/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* El acertijo de Monty Hall · bachillerato 9.º–11.º. Simulación de 100 000 juegos: cambiar gana 66,7 %. Sin marcas del programa. */
const MATERIA = 'Matemáticas · 9.º a 11.º';

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'monty-hall',
  id: 'Atemporales-MontyHall',
  ninos: false,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'rojo',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:puertas-colores', titulo: 'Tres puertas'},
        {en: 'carro', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Puerta 1', sub: 'tu elección', desde: 'eliges', icono: 'fluent-emoji:door'},
          {texto: 'Puerta 2', sub: '¿?', desde: 'carro', icono: 'fluent-emoji:door'},
          {texto: 'Puerta 3', sub: 'cabra', desde: 'abre', icono: 'fluent-emoji:goat'},
        ]},
        {en: 'cambiar', tipo: 'titulo', lineas: [{texto: '¿CAMBIAS', tamano: 170}, {texto: 'a la 2?', color: 'blanco', tamano: 120}]},
        {en: 'doble', tipo: 'pildora', texto: 'Si cambias, ganas el DOBLE de veces', color: 'amarillo'},
      ],
    },
    '02': presentacion9({
      l1: 'El acertijo de',
      l2: 'MONTY HALL',
      materia: MATERIA,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto con 4 puertas', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'aula',
      elenco: [profe9([{en: 'primera', pose: 'senala'}, {en: 'condiciones', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'LAS REGLAS DEL JUEGO', numerada: true, items: [
          {texto: 'El presentador **SABE** dónde está el carro', desde: 'primera', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
          {texto: '**SIEMPRE** abre una puerta con cabra que no elegiste', desde: 'segunda', icono: 'fluent-emoji:goat'},
          {texto: '**SIEMPRE** te ofrece cambiar', desde: 'tercera', icono: 'fluent-emoji:counterclockwise-arrows-button'},
        ]},
        {en: 'condiciones', tipo: 'pildora', texto: 'Si cambian las reglas, cambia la respuesta', color: 'amarillo'},
      ],
    },
    '04': {
      fondo: 'aula',
      elenco: [profe9([{en: 'truco', pose: 'senala'}, {en: 'pausa', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Al principio', izq: {titulo: 'TU PUERTA', icono: 'fluent-emoji:door', color: 'verde', items: [{texto: '**1/3**', desde: 'tercio'}]}, der: {titulo: 'LAS OTRAS DOS', icono: 'fluent-emoji:door', color: 'naranja', desde: 'dos', items: [{texto: '**2/3** juntas', desde: 'dos'}]}},
        {en: 'informacion', tipo: 'tarjeta', titulo: 'EL PRESENTADOR DA INFORMACIÓN', texto: 'Al abrir una cabra, los **2/3** se concentran en la puerta cerrada.', icono: 'fluent-emoji:light-bulb', color: 'amarillo'},
        {en: 'piensalo', tipo: 'tarjeta', titulo: 'PIÉNSALO ASÍ', texto: 'Cambiar = poder abrir **las dos** puertas que no elegiste.', icono: 'fluent-emoji:thinking-face', color: 'violeta'},
      ],
    },
    '05': {
      fondo: 'aula',
      elenco: [profe9([{en: 'duplica', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'pizarra', titulo: 'Tú eliges siempre la 1', lineas: [
          {texto: 'Carro en 1 → si cambias: PIERDES', desde: 'uno#2', color: 'naranja'},
          {texto: 'Carro en 2 → abre la 3 → si cambias: GANAS', desde: 'caso#2', color: 'verde'},
          {texto: 'Carro en 3 → abre la 2 → si cambias: GANAS', desde: 'caso#3', color: 'verde'},
        ]},
        {en: 'duplica', tipo: 'cifra', valor: '2 de 3', texto: 'gana quien cambia · 1 de 3 quien se queda', icono: 'fluent-emoji:trophy'},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [profe9([{en: 'clases', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'sello', texto: '✗ «QUEDAN DOS: ES 50/50»'},
        {en: 'clases', tipo: 'foto', src: 'img:vasos-mesa', titulo: 'Tres vasos y un dulce', pie: '30 rondas en clase'},
        {en: 'final', tipo: 'barras', titulo: 'La tabla de la pizarra', sufijo: ' aciertos', items: [{texto: 'Grupo que cambia', valor: 20, color: 'verde'}, {texto: 'Grupo que no cambia', valor: 10, color: 'rojo'}]},
      ],
    },
    '07': {
      fondo: 'rojo',
      elenco: [profe9([{en: 'quedarias', expresion: 'pensando', pose: 'piensa'}, {en: 'seguro', expresion: 'feliz', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Exageremos:', color: 'blanco', tamano: 110}, {texto: '100 PUERTAS', tamano: 170}]},
        {en: 'abre', tipo: 'comparar', izq: {titulo: 'PUERTA 37', icono: 'fluent-emoji:door', color: 'turquesa', items: [{texto: '**1/100**', desde: 'abre'}]}, der: {titulo: 'PUERTA 74', icono: 'fluent-emoji:door', color: 'amarillo', desde: 'setenta', items: [{texto: '**99/100**', desde: 'seguro'}]}},
        {en: 'pequeno', tipo: 'pildora', texto: 'Con 3 puertas pasa lo mismo, en pequeño', color: 'amarillo'},
      ],
    },
    '08': {
      fondo: 'noche',
      elenco: [profe9([{en: 'simulacion', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Y si el presentador', color: 'blanco', tamano: 90}, {texto: 'NO SABE?', tamano: 160}]},
        {en: 'informacion', tipo: 'tarjeta', titulo: 'ABRE AL AZAR (Y SALE CABRA)', texto: 'Ya no te da información: cambiar o quedarse **da lo mismo**.', icono: 'fluent-emoji:game-die', color: 'violeta'},
        {en: 'simulacion', tipo: 'barras', titulo: 'Simulación: 100 000 juegos', sufijo: ' %', items: [{texto: 'Presentador que SABE', valor: 66.7, color: 'verde'}, {texto: 'Presentador al AZAR', valor: 50, color: 'naranja', desde: 'azar#2'}]},
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Febrero de 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'cierto', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'VELLUM · 2025', texto: 'Probó modelos de IA con razonamiento con **acertijos de reglas cambiadas**.', icono: 'fluent-emoji:robot', color: 'violeta'},
        {en: 'ninguna', tipo: 'chat', titulo: 'Recreación', mensajes: [{rol: 'yo', texto: 'Variante: el presentador NO abre ninguna puerta. ¿Cambio?', desde: 'ninguna'}, {rol: 'ia', texto: 'Debes cambiar: tienes 2/3.', desde: 'cambia'}]},
        {en: 'memorizado', tipo: 'sello', texto: 'MEMORIZÓ LA RESPUESTA: NO LEYÓ LAS REGLAS'},
        {en: 'revisa', tipo: 'pildora', texto: 'Con la IA: revisa si entendió la pregunta', color: 'amarillo'},
      ],
    },
    '10': historia9({
      invitado: {nombre: 'Marilyn vos Savant', sub: 'revista Parade, 1990', pelo: 'largo', colorPelo: '#8A5A2A', ropa: 'vestido', colorRopa: '#7A2E4A', accesorio: 'ninguno'},
      anio: '1990',
      sub: 'Diez mil cartas',
      globos: [{quien: 'invitado', texto: '📬 ≈ 10 000 cartas', en: 'cartas', hasta: 'doctorado'}],
      bloques: [
        {en: 'cartas', tipo: 'cifra', valor: '≈ 10 000', texto: 'cartas; casi 1000 de personas con doctorado decían que se equivocaba', icono: 'fluent-emoji:envelope'},
        {en: 'erdos', tipo: 'tarjeta', titulo: 'PAUL ERDŐS', texto: 'El gran matemático solo se convenció con una **simulación en computador**.', icono: 'fluent-emoji:desktop-computer', color: 'violeta'},
        {en: 'leccion', tipo: 'titulo', lineas: [{texto: 'La intuición engaña:', color: 'blanco', tamano: 90}, {texto: 'HAZ LAS CUENTAS', tamano: 130}]},
      ],
    }),
    '11': reto9({
      pregunta: '4 puertas. Eliges la 1 y el presentador abre 2 cabras. ¿Quedarte / cambiar a la 4?',
      opciones: ['1/4 y 3/4', '1/2 y 1/2', '1/3 y 2/3'],
      correcta: 0,
      en: 'cuatro#2',
      respuesta: 'respuesta',
      explica: 'Tu puerta conserva 1/4; los 3/4 se concentran en la otra.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'comentarios', tipo: 'pildora', texto: '💬 Cuéntame cómo lo resolviste', color: 'amarillo'}],
    }),
    '12': cierre9({
      ideas: ['Funciona porque el presentador SABE', 'Cambiar: 2/3 · Quedarse: 1/3', 'Si abre al azar: 50 %'],
      siguiente: '¿Por qué olvidamos?',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'foto', src: 'img:puertas-colores', titulo: '¿Cambias o te quedas?'}],
      idea: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'TU PUERTA', icono: 'fluent-emoji:door', color: 'turquesa', items: [{texto: '1/3', desde: 'tercio'}]}, der: {titulo: 'LA OTRA', icono: 'fluent-emoji:door', color: 'amarillo', desde: 'dos', items: [{texto: '2/3', desde: 'dos'}]}},
        {en: 'noventa', tipo: 'cifra', valor: '≈ 1000', texto: 'doctores dijeron que estaba mal… y se equivocaron', icono: 'fluent-emoji:envelope'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '100', tamano: 260}, {texto: 'puertas', color: 'blanco', tamano: 130}]}],
      idea: [
        {en: 0, tipo: 'operacion', pasos: [{expr: 'Eliges la 37', desde: 'treinta'}, {expr: 'Abren 98 cabras', desde: 'noventa'}, {expr: 'Queda la 74', desde: 'setenta'}]},
        {en: 'noventa#2', tipo: 'cifra', valor: '99/100', texto: 'gana quien cambia', icono: 'fluent-emoji:trophy'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿CAMBIAS', tamano: 140}, {texto: 'DE PUERTA?', color: 'blanco', tamano: 130}, {texto: '¡duplica tus posibilidades!', color: 'cian', tamano: 56}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:door'},
  },
};
