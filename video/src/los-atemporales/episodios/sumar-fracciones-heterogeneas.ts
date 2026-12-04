import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/sumar-fracciones-heterogeneas/manifest.json';
import {cierre, elencoMision, fr, portal, presentacion, profe, quiz, resumen} from './ayudas';

/* Cómo sumar fracciones heterogéneas · niños 4.º–5.º · serie «Fracciones sin miedo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'sumar-fracciones-heterogeneas',
  id: 'Atemporales-SumarHeterogeneas',
  ninos: true,
  materia: 'Matemáticas · 4.º y 5.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'sofi', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'imposible', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'mateo', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'imposible', expresion: 'sorpresa', pose: 'quieto'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'hoy', expresion: 'feliz', pose: 'explica'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Son 2/5 de jugo!', en: 'sumo', hasta: 'tempo'},
        {quien: 'tempo', texto: 'Medición: imposible. Bip.', en: 'imposible', hasta: 'hoy'},
      ],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:jarra-jugo', titulo: 'Jugo de mora + jugo de mango'},
        {en: 'sumo', tipo: 'operacion', titulo: 'La cuenta de Mateo', pasos: [{expr: '1/2 + 1/3 = 2/5', desde: 'quintos', color: 'rojo'}]},
        {en: 'porque', tipo: 'fracciones', titulo: '¡2/5 es menos que 1/2!', items: [fr('barra', 5, 2, '2/5'), fr('barra', 2, 1, '1/2', {op: '<'})]},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'Sumar fracciones', color: 'blanco', tamano: 100}, {texto: 'HETEROGÉNEAS', tamano: 130}], sub: 'Dos caminos'},
      ],
    },
    '02': presentacion({
      l1: 'Sumar fracciones',
      l2: 'HETEROGÉNEAS',
      tamano2: 130,
      materia: 'Matemáticas · 4.º y 5.º',
      extra: [
        {en: 'anterior', tipo: 'operacion', titulo: 'Ya sabemos:', pasos: [{expr: '2/8 + 3/8 = 5/8', desde: 'anterior', nota: 'homogéneas'}]},
        {en: 'nivel', tipo: 'titulo', lineas: [{texto: '¡Subimos de', color: 'blanco', tamano: 100}, {texto: 'NIVEL!', tamano: 170}]},
      ],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'mira', pose: 'senala'}, {en: 'monedas', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'HETEROGÉNEAS', tamano: 140}, {texto: '= denominadores DIFERENTES', color: 'blanco', tamano: 76}]},
        {en: 'mira', tipo: 'fracciones', items: [fr('circulo', 2, 1, '1/2'), fr('circulo', 3, 1, '1/3', {op: '+'})], nota: {texto: 'Pedazos de distinto tamaño', desde: 'distinto'}},
        {en: 'monedas', tipo: 'tarjeta', titulo: 'COMO LAS MONEDAS', texto: '2 de $500 + 3 de $100 **no** son 5 monedas iguales.', icono: 'fluent-emoji:coin', color: 'naranja'},
        {en: 'primero', tipo: 'titulo', lineas: [{texto: 'Primero: pedazos del', color: 'blanco', tamano: 90}, {texto: 'MISMO TAMAÑO', tamano: 140}]},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Mismo tamaño', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'tomamos', pose: 'explica'}, {en: 'ahora#3', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'tomamos'}],
      bloques: [
        portal(1, 'Pedazos del mismo tamaño'),
        {en: 'tomamos', tipo: 'fracciones', items: [fr('circulo', 2, 1, '1/2'), fr('circulo', 6, 3, '3/6', {op: '=', desde: 'seis'})]},
        {en: 'despues', tipo: 'fracciones', items: [fr('circulo', 3, 1, '1/3'), fr('circulo', 6, 2, '2/6', {op: '=', desde: 'seis#2'})]},
        {en: 'ahora#3', tipo: 'titulo', lineas: [{texto: '¡Los dos en', color: 'blanco', tamano: 110}, {texto: 'SEXTOS!', tamano: 170}]},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe([{en: 'asi', pose: 'senala'}, {en: 'truco', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'fracciones', items: [{forma: 'circulo', partes: 6, grupos: [{n: 3, color: 'violeta'}, {n: 2, color: 'amarillo', desde: 'dos'}], etiqueta: '3/6 + 2/6 = 5/6'}]},
        {en: 'asi', tipo: 'operacion', pasos: [{expr: '1/2 + 1/3 = 3/6 + 2/6 = 5/6', desde: 'asi'}]},
        {en: 'mira', tipo: 'figura', icono: 'img:jarra-jugo', texto: '5/6: ¡casi llena!', tamano: 300},
        {en: 'truco', tipo: 'tarjeta', titulo: 'LA CLAVE', texto: 'Convertir las **heterogéneas** en **homogéneas**.', icono: 'fluent-emoji:key', color: 'violeta'},
      ],
    },
    '06': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'tabla#3', pose: 'senala'}, {en: 'minimo', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Cómo supe', color: 'blanco', tamano: 110}, {texto: 'que eran SEXTOS?', tamano: 130}]},
        {
          en: 'tabla#3',
          tipo: 'operacion',
          titulo: 'Las tablas',
          pasos: [
            {expr: '2 → 2 , 4 , 6 , 8', desde: 'tabla#3'},
            {expr: '3 → 3 , 6 , 9', desde: 'tabla#4'},
            {expr: '6', desde: 'seis#3', nota: '¡está en las dos!'},
          ],
        },
        {en: 'minimo', tipo: 'tarjeta', titulo: 'MÍNIMO COMÚN MÚLTIPLO', texto: 'El número **más pequeño** que está en las dos tablas: **6**.', icono: 'fluent-emoji:magnifying-glass-tilted-left', color: 'turquesa'},
        {en: 'nuevo', tipo: 'titulo', lineas: [{texto: 'Es el NUEVO', tamano: 130}, {texto: 'denominador', color: 'blanco', tamano: 110}]},
      ],
    },
    '07': {
      fondo: 'claro',
      elenco: [profe([{en: 'paso#2', pose: 'senala'}, {en: 'once', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'Paso a paso: 2/3 + 1/4',
          pasos: [
            {expr: '3 → 3 , 6 , 9 , 12', desde: 'tabla'},
            {expr: '4 → 4 , 8 , 12', desde: 'tabla#2', nota: 'mínimo común múltiplo: 12'},
            {expr: '2/3 = 8/12', desde: 'ocho#2', nota: '× 4 arriba y abajo'},
            {expr: '1/4 = 3/12', desde: 'multiplico#2', nota: '× 3 arriba y abajo'},
            {expr: '8/12 + 3/12 = 11/12', desde: 'once'},
          ],
        },
      ],
    },
    '08': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'mira', pose: 'senala'}, {en: 'clase', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'preocupado', pose: 'explica', cambios: [{en: 'mira', expresion: 'sorpresa', pose: 'quieto'}, {en: 'sentido', expresion: 'pensando', pose: 'piensa'}, {en: 'atrapa', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¿Entonces no se suma arriba y abajo?', en: 'quintos', hasta: 'mira'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'El error de Mateo', pasos: [{expr: '1/2 + 1/3 = 2/5', color: 'rojo', nota: '✗ arriba con arriba, abajo con abajo'}]},
        {en: 'mira', tipo: 'fracciones', titulo: '2/5 está ANTES de 1/2', items: [fr('barra', 10, 4, '2/5 = 4/10'), fr('barra', 2, 1, '1/2', {op: '<'})]},
        {en: 'clase', tipo: 'tarjeta', titulo: 'EN MIS CLASES', texto: 'Antes de entregar un resultado: **¿tiene sentido?**', icono: 'fluent-emoji:thinking-face', color: 'violeta'},
        {en: 'sume', tipo: 'titulo', lineas: [{texto: 'Si sumé 1/2 y algo más…', color: 'blanco', tamano: 80}, {texto: '¡el resultado es MAYOR!', tamano: 110}]},
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · La mariposa', en: 'mision'},
      elenco: elencoMision('sofi', [{en: 'multiplico', pose: 'explica'}, {en: 'resultado', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, 'El camino de la mariposa'),
        {en: 'volvamos', tipo: 'figura', icono: 'fluent-emoji:butterfly', texto: '2/3 + 1/4', sub: 'Multiplico en cruz', tamano: 300},
        {
          en: 'multiplico',
          tipo: 'operacion',
          titulo: 'La mariposa 🦋',
          pasos: [
            {expr: '2 × 4 = 8', desde: 'multiplico', nota: 'ala 1'},
            {expr: '3 × 1 = 3', desde: 'tres', nota: 'ala 2'},
            {expr: '8 + 3 = 11', desde: 'sumo', nota: 'numerador'},
            {expr: '3 × 4 = 12', desde: 'despues', nota: 'cuerpo: denominador'},
            {expr: '2/3 + 1/4 = 11/12', desde: 'resultado'},
          ],
        },
      ],
    },
    '10': {
      fondo: 'aula',
      elenco: [profe([{en: 'divido', pose: 'senala'}, {en: 'caminos', expresion: 'feliz', pose: 'celebra'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'simplificar', expresion: 'feliz', pose: 'senala'}]}],
      globos: [{quien: 'sofi', texto: '¡Hay que simplificar!', en: 'simplificar', hasta: 'directo'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¡Ojo con', color: 'blanco', tamano: 110}, {texto: 'LA MARIPOSA!', tamano: 140}]},
        {
          en: 'sumemos',
          tipo: 'operacion',
          titulo: '1/4 + 1/6',
          pasos: [
            {expr: '1/4 + 1/6 = 10/24', desde: 'diez#2', nota: 'con la mariposa'},
            {expr: '10/24 = 5/12', desde: 'divido', nota: '÷ 2'},
            {expr: '3/12 + 2/12 = 5/12', desde: 'directo', nota: 'con el mínimo común múltiplo'},
          ],
        },
        {en: 'caminos', tipo: 'tarjeta', titulo: 'LOS DOS CAMINOS SIRVEN', texto: 'Con la mariposa, **simplifica al final**.', icono: 'fluent-emoji:butterfly', color: 'verde'},
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [profe([{en: 'cuarto', pose: 'senala'}, {en: 'cuando', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'UN ATAJO', tamano: 160}]},
        {
          en: 'cuarto',
          tipo: 'operacion',
          titulo: '1/4 + 3/8',
          pasos: [
            {expr: '4 × 2 = 8', desde: 'cabe#2', nota: 'el 4 cabe en el 8'},
            {expr: '1/4 = 2/8', desde: 'convierto'},
            {expr: '2/8 + 3/8 = 5/8', desde: 'sumo'},
          ],
        },
        {en: 'cuando', tipo: 'fracciones', items: [{forma: 'barra', partes: 8, grupos: [{n: 2}, {n: 3, color: 'turquesa'}], etiqueta: '5/8'}], nota: {texto: 'El denominador mayor ya es el común', desde: 'comun'}},
      ],
    },
    '12': {
      fondo: 'aula',
      elenco: [profe([{en: 'circulo', pose: 'senala'}, {en: 'preguntate', expresion: 'feliz', pose: 'explica'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'pedacito', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: '¡Casi la pizza completa!', en: 'pedacito', hasta: 'preguntate'}],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: '¿Y tres fracciones?',
          pasos: [
            {expr: '1/2 + 1/4 + 1/8', desde: 'medio'},
            {expr: '8', desde: 'comun', nota: 'el denominador común'},
            {expr: '4/8 + 2/8 + 1/8 = 7/8', desde: 'siete'},
          ],
        },
        {en: 'circulo', tipo: 'fracciones', items: [{forma: 'circulo', partes: 8, grupos: [{n: 4, color: 'violeta'}, {n: 2, color: 'amarillo'}, {n: 1, color: 'verde'}], etiqueta: '7/8'}]},
        {en: 'preguntate', tipo: 'titulo', lineas: [{texto: '¿TIENE SENTIDO?', tamano: 140}], sub: '¡Sí!'},
      ],
    },
    '13': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · Las sedes del Mundial', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'once', pose: 'explica'}, {en: 'cinco', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: Mundial 2026.', en: 'tempo', hasta: 'mundial'}],
      bloques: [
        portal(3, 'Las sedes del Mundial', '2026'),
        {en: 'mundial', tipo: 'foto', src: 'img:estadio-futbol', titulo: 'Mundial 2026 · 16 ciudades'},
        {en: 'once', tipo: 'fracciones', titulo: '16 ciudades, 3 países', items: [{forma: 'barra', partes: 16, grupos: [{n: 11, color: 'turquesa', desde: 'once'}, {n: 3, color: 'verde', desde: 'mexico'}, {n: 2, color: 'rojo', desde: 'canada'}], etiqueta: '11 EE. UU. · 3 México · 2 Canadá'}]},
        {
          en: 'parte',
          tipo: 'operacion',
          titulo: '¿Fuera de Estados Unidos?',
          pasos: [
            {expr: '1/8 + 3/16', desde: 'parte', nota: 'Canadá + México'},
            {expr: '1/8 = 2/16', desde: 'cabe'},
            {expr: '2/16 + 3/16 = 5/16', desde: 'cinco'},
          ],
        },
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'listo', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: dos caminos, un resultado.', en: 0.2, hasta: 'primera'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {en: 'primera', tipo: 'operacion', pasos: [{expr: '1/3 + 1/6 = ?', desde: 'primera'}, {expr: '3/5 + 1/2 = ?', desde: 'segunda'}]},
        {en: 'listo', tipo: 'operacion', pasos: [{expr: '2/6 + 1/6 = 3/6 = 1/2', desde: 'listo'}, {expr: '6/10 + 5/10 = 11/10 = 1 1/10', desde: 'segunda#2'}]},
      ],
    },
    '15': quiz([
      {en: 'pregunta', pregunta: '1/2 + 1/3 = ?', opciones: ['2/5', '5/6'], correcta: 1, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: 'Para sumar heterogéneas, primero…', opciones: ['Igualo los denominadores', 'Sumo los denominadores'], correcta: 0, respuesta: 'denominadores#2+0.4'},
      {en: 'pregunta#3', pregunta: '1/4 + 3/8 = ?', opciones: ['4/12', '5/8'], correcta: 1, respuesta: 'octavos#2+0.4'},
    ]),
    '16': resumen(['Primero vuélvelas **homogéneas** (pedazos del mismo tamaño)', '**Mínimo común múltiplo** o **mariposa** (simplifica al final)', 'Pregúntate: **¿tiene sentido?**'], ['uno', 'dos', 'tres#2']),
    '17': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'img:jarra-jugo', texto: '5/6 de jugo: ¡salud!', tamano: 320},
      siguiente: 'Cómo multiplicar fracciones',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '08', gancho: [{texto: '1/2 + 1/3'}, {texto: 'NO es 2/5', color: 'blanco'}, {texto: '¿Por qué? 😱', color: 'cian'}]},
    {id: 'short-2', escena: '09', gancho: [{texto: 'El método de'}, {texto: 'la MARIPOSA', color: 'blanco'}, {texto: 'para sumar fracciones 🦋', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'SUMAR FRACCIONES', color: 'blanco', tamano: 90}, {texto: 'HETEROGÉNEAS', tamano: 120}, {texto: '2 métodos fáciles', color: 'cian', tamano: 60}],
    personaje: 'sofi',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:butterfly'},
    insignia: 'PARA NIÑOS',
  },
};
