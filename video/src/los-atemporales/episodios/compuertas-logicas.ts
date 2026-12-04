import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/compuertas-logicas/manifest.json';
import m1 from '../../../public/los-atemporales/compuertas-logicas/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/compuertas-logicas/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Qué son las compuertas lógicas? · bachillerato 9.º–11.º · blueprint. Cierra la serie de electrónica. */
const MATERIA = 'Electrónica · 9.º a 11.º';

/** Dos interruptores en serie (AND) o en paralelo (OR) con una bombilla. */
const interruptores = (paralelo: boolean, desde?: string): ElementoDiagrama[] => paralelo
  ? [
      {e: 'poli', puntos: [[100, 300], [250, 300]], color: 'blanco', grosor: 5},
      {e: 'poli', puntos: [[250, 180], [250, 420]], color: 'blanco', grosor: 5},
      {e: 'linea', de: [250, 180], a: [380, 180], color: 'blanco', grosor: 5},
      {e: 'linea', de: [380, 180], a: [480, 130], color: 'amarillo', grosor: 6},
      {e: 'linea', de: [500, 180], a: [620, 180], color: 'blanco', grosor: 5},
      {e: 'linea', de: [250, 420], a: [380, 420], color: 'blanco', grosor: 5},
      {e: 'linea', de: [380, 420], a: [500, 420], color: 'amarillo', grosor: 6, desde},
      {e: 'linea', de: [500, 420], a: [620, 420], color: 'blanco', grosor: 5},
      {e: 'poli', puntos: [[620, 180], [620, 420]], color: 'blanco', grosor: 5},
      {e: 'linea', de: [620, 300], a: [760, 300], color: 'blanco', grosor: 5},
      {e: 'circulo', c: [810, 300], r: 50, color: 'amarillo', grosor: 6, relleno: true, desde},
    ]
  : [
      {e: 'linea', de: [80, 300], a: [220, 300], color: 'blanco', grosor: 5},
      {e: 'linea', de: [220, 300], a: [340, 300], color: 'amarillo', grosor: 6, desde},
      {e: 'linea', de: [340, 300], a: [440, 300], color: 'blanco', grosor: 5},
      {e: 'linea', de: [440, 300], a: [560, 300], color: 'amarillo', grosor: 6, desde},
      {e: 'linea', de: [560, 300], a: [760, 300], color: 'blanco', grosor: 5},
      {e: 'circulo', c: [810, 300], r: 50, color: 'amarillo', grosor: 6, relleno: true, desde},
      {e: 'texto', en: [280, 250], texto: 'A', color: 'cian', tam: 44},
      {e: 'texto', en: [500, 250], texto: 'B', color: 'cian', tam: 44},
    ];

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'compuertas-logicas',
  id: 'Atemporales-Compuertas',
  ninos: false,
  materia: MATERIA,
  estilo: 'blueprint',
  tema: 'Compuertas lógicas',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:door', texto: 'Puerta abierta + iniciar = nada', tamano: 280},
        {en: 'decision', tipo: 'titulo', lineas: [{texto: 'puerta cerrada', color: 'blanco', tamano: 90}, {texto: 'Y', tamano: 160}, {texto: 'botón presionado', color: 'blanco', tamano: 90}]},
        {en: 'cerebro', tipo: 'titulo', lineas: [{texto: 'COMPUERTAS', tamano: 150}, {texto: 'LÓGICAS', color: 'blanco', tamano: 120}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Cómo DECIDE',
      l2: 'un circuito?',
      materia: MATERIA,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un reto con una luz de jardín', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'blueprint',
      plano: 'El bit',
      elenco: [profe9([{en: 'byte', pose: 'senala'}, {en: 'pantalla', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'UN BIT', izq: {titulo: '0', icono: 'fluent-emoji:new-moon', color: 'turquesa', items: [{texto: 'apagado · falso', desde: 'apagado'}]}, der: {titulo: '1', icono: 'fluent-emoji:sun', color: 'amarillo', desde: 'encendido', items: [{texto: 'encendido · verdadero', desde: 'encendido'}]}},
        {en: 'byte', tipo: 'cifra', valor: '8 bits = 1 byte', texto: '256 combinaciones', icono: 'fluent-emoji:input-numbers'},
        {en: 'mayuscula', tipo: 'titulo', lineas: [{texto: 'A = 01000001', tamano: 130}]},
      ],
    },
    '04': {
      fondo: 'blueprint',
      plano: 'Compuerta NOT',
      elenco: [profe9([{en: 'contraria', pose: 'senala'}, {en: 'alumbrado', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'NOT: lleva la contraria', elementos: [
          {e: 'linea', de: [100, 300], a: [350, 300], color: 'blanco', grosor: 5},
          {e: 'poli', cerrado: true, puntos: [[350, 180], [350, 420], [580, 300]], color: 'cian', grosor: 6},
          {e: 'circulo', c: [600, 300], r: 20, color: 'cian', grosor: 6},
          {e: 'linea', de: [620, 300], a: [880, 300], color: 'blanco', grosor: 5},
          {e: 'texto', en: [180, 250], texto: '1', color: 'amarillo', tam: 60, desde: 'entra'},
          {e: 'texto', en: [780, 250], texto: '0', color: 'amarillo', tam: 60, desde: 'sale'},
        ]},
        {en: 'alumbrado', tipo: 'comparar', titulo: 'El alumbrado público', izq: {titulo: 'DE DÍA', icono: 'fluent-emoji:sun', color: 'amarillo', items: [{texto: 'sensor 1 → lámpara 0', desde: 'apaga'}]}, der: {titulo: 'DE NOCHE', icono: 'fluent-emoji:crescent-moon', color: 'violeta', desde: 'noche', items: [{texto: 'sensor 0 → lámpara 1', desde: 'enciende'}]}},
      ],
    },
    '05': {
      fondo: 'blueprint',
      plano: 'Compuerta AND',
      elenco: [profe9([{en: 'tabla', pose: 'senala'}, {en: 'microondas', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'AND: interruptores en serie', elementos: interruptores(false, 'cerrados')},
        {en: 'tabla', tipo: 'pizarra', titulo: 'TABLA DE VERDAD · AND', lineas: [
          {texto: '0 y 0 → 0', desde: 'tabla'},
          {texto: '0 y 1 → 0', desde: 'tabla'},
          {texto: '1 y 0 → 0', desde: 'tabla'},
          {texto: '1 y 1 → 1', desde: 'solo#2', color: 'amarillo'},
        ]},
      ],
    },
    '06': {
      fondo: 'blueprint',
      plano: 'Compuerta OR',
      elenco: [profe9([{en: 'tabla', pose: 'senala'}, {en: 'bus', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'OR: interruptores en paralelo', elementos: interruptores(true, 'basta')},
        {en: 'tabla', tipo: 'pizarra', titulo: 'TABLA DE VERDAD · OR', lineas: [
          {texto: '0 o 0 → 0', desde: 'tabla'},
          {texto: '0 o 1 → 1', desde: 'demas', color: 'amarillo'},
          {texto: '1 o 0 → 1', desde: 'demas', color: 'amarillo'},
          {texto: '1 o 1 → 1', desde: 'incluido', color: 'amarillo'},
        ]},
        {en: 'bus', tipo: 'figura', icono: 'fluent-emoji:bus', texto: 'Dos botones de parada: el timbre suena con cualquiera', tamano: 220},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'scratch', pose: 'senala'}, {en: 'logica', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: '«¿TÉ O CAFÉ?»', icono: 'fluent-emoji:hot-beverage', color: 'naranja', items: [{texto: 'solo uno: **XOR**', desde: 'exclusivo'}]}, der: {titulo: 'OR LÓGICO', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'acepta', items: [{texto: 'acepta **los dos**', desde: 'acepta'}]}},
        {en: 'scratch', tipo: 'chat', titulo: 'En mis clases de Scratch', mensajes: [
          {rol: 'yo', texto: 'si toca al enemigo O no tiene escudo → pierde una vida', desde: 'programan'},
          {rol: 'ia', texto: '¡Pierde vidas con el escudo puesto! Necesitaban Y, no O.', desde: 'aunque'},
        ]},
      ],
    },
    '08': {
      fondo: 'blueprint',
      plano: 'Laboratorio: AND y OR',
      elenco: [profe9([{en: 'serie', pose: 'senala'}, {en: 'paralelo', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'MATERIALES', columnas: 4, items: [
          {texto: 'Pila 9 V', desde: 'pila', icono: 'fluent-emoji:battery'},
          {texto: '470 Ω', desde: 'resistencia', icono: 'tabler:wave-saw-tool'},
          {texto: 'LED', desde: 'led', icono: 'fluent-emoji:light-bulb'},
          {texto: '2 pulsadores', desde: 'pulsadores', icono: 'fluent-emoji:radio-button'},
        ]},
        {en: 'serie', tipo: 'diagrama', titulo: 'En serie = AND', elementos: interruptores(false, 'construir')},
        {en: 'paralelo', tipo: 'diagrama', titulo: 'En paralelo = OR', elementos: interruptores(true, 'eso')},
      ],
    },
    '09': {
      fondo: 'blueprint',
      plano: 'El sumador',
      elenco: [profe9([{en: 'tabla', pose: 'senala'}, {en: 'procesador', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'EN BINARIO', pasos: [{expr: '1 + 1 = 10', desde: 'diez', color: 'amarillo'}, {expr: 'escribo 0 y me llevo 1', desde: 'llevo'}]},
        {en: 'tabla', tipo: 'pizarra', titulo: 'SUMA DE DOS BITS', lineas: [
          {texto: 'cifra = A XOR B', desde: 'xor', color: 'cian'},
          {texto: 'acarreo = A AND B', desde: 'acarreo', color: 'amarillo'},
        ]},
        {en: 'encadenas', tipo: 'lista', items: [
          {texto: 'Muchos sumadores → **números enormes**', desde: 'encadenas', icono: 'fluent-emoji:link'},
          {texto: 'Restas y multiplicaciones', desde: 'restas', icono: 'fluent-emoji:multiply'},
          {texto: 'Un **procesador**', desde: 'procesador', icono: 'tabler:cpu'},
        ]},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Septiembre de 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'UN CHATBOT HECHO DE BLOQUES', texto: 'Un pequeño modelo de lenguaje construido con **redstone**, los circuitos del juego.', icono: 'fluent-emoji:brick', color: 'rojo'},
        {en: 'cuatrocientos', tipo: 'cifra', valor: '≈ 439 millones', texto: 'de bloques', icono: 'fluent-emoji:brick'},
        {en: 'horas', tipo: 'cifra', valor: '≈ 2 horas', texto: 'para responder una frase sencilla', icono: 'fluent-emoji:hourglass-not-done'},
        {en: 'suficientes', tipo: 'pildora', texto: 'Con suficientes compuertas: cualquier computador', color: 'amarillo'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'George Boole', sub: 'Irlanda, 1854', pelo: 'corto', colorPelo: '#3A2A1A', barba: 'corta', ropa: 'levita', colorRopa: '#2A2A3A', accesorio: 'libro'},
      anio: '1854',
      sub: 'Boole y Shannon',
      globos: [{quien: 'invitado', texto: 'verdadero = 1 · falso = 0', en: 'algebra', hasta: 'segunda'}],
      bloques: [
        {en: 'algebra', tipo: 'foto', src: 'img:george-boole', titulo: 'George Boole: el álgebra de dos valores'},
        {en: 'shannon', tipo: 'tarjeta', titulo: 'CLAUDE SHANNON · 1937', texto: 'A los 21 años: los **interruptores** siguen el álgebra de Boole. Su tesis creó los circuitos digitales.', icono: 'tabler:toggle-right', color: 'turquesa'},
        {en: 'libro', tipo: 'pildora', texto: 'Un libro de lógica + una tesis = tu computador', color: 'amarillo'},
      ],
    }),
    '12': reto9({
      fondo: 'blueprint',
      pregunta: 'Luz = movimiento AND (NOT de día). Alguien pasa al mediodía (movimiento 1, día 1). ¿Se enciende?',
      opciones: ['Sí', 'No'],
      correcta: 1,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'NOT 1 = 0 → 1 AND 0 = 0: se queda apagada.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [{en: 'extra', tipo: 'pildora', texto: '💬 ¿Y a medianoche? Escribe la tabla completa', color: 'amarillo'}],
    }),
    '13': cierre9({
      fondo: 'blueprint',
      ideas: ['Un bit: 0 o 1', 'NOT invierte · AND: las dos · OR: al menos una', 'Con compuertas se suma: así nace un procesador'],
      siguiente: 'La paradoja del cumpleaños',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      fondo: 'blueprint',
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '1 + 1 = 10', tamano: 200}, {texto: '¿error?', color: 'blanco', tamano: 90}]}],
      idea: [
        {en: 0, tipo: 'operacion', pasos: [{expr: 'escribo 0', desde: 'escribo'}, {expr: 'me llevo 1', desde: 'llevo'}]},
        {en: 'xor', tipo: 'pizarra', lineas: [{texto: 'cifra = XOR', desde: 'xor', color: 'cian'}, {texto: 'acarreo = AND', desde: 'and', color: 'amarillo'}]},
        {en: 'procesador', tipo: 'figura', icono: 'tabler:cpu', texto: 'Así empieza un procesador', tamano: 280},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:brick', texto: 'Un chatbot hecho de bloques', tamano: 320}],
      idea: [
        {en: 0, tipo: 'tarjeta', titulo: 'REDSTONE', texto: 'Los circuitos del juego permiten construir **compuertas lógicas**.', icono: 'fluent-emoji:brick', color: 'rojo'},
        {en: 'cuatrocientos', tipo: 'cifra', valor: '≈ 439 millones', texto: 'de bloques · ≈ 2 horas por respuesta', icono: 'fluent-emoji:hourglass-not-done'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'AND · OR · NOT', tamano: 120}, {texto: 'ASÍ DECIDE', color: 'blanco', tamano: 130}, {texto: 'un circuito', color: 'cian', tamano: 70}],
    personaje: 'tempo',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'tabler:cpu'},
  },
};
