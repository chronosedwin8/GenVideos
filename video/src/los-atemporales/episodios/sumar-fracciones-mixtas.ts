import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/sumar-fracciones-mixtas/manifest.json';
import {cierre, elencoMision, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* Cómo sumar números mixtos · niños 4.º–5.º · serie «Fracciones sin miedo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'sumar-fracciones-mixtas',
  id: 'Atemporales-SumarMixtos',
  ninos: true,
  materia: 'Matemáticas · 4.º y 5.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'sofi', lugar: 'izq', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'rego', expresion: 'sorpresa', pose: 'quieto'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'rego', expresion: 'preocupado', pose: 'quieto'}, {en: 'hoy', expresion: 'feliz', pose: 'explica'}]},
      ],
      globos: [
        {quien: 'sofi', texto: '¿Nos va a caber?', en: 'caber', hasta: 'mateo#2'},
        {quien: 'mateo', texto: '¡Ya se está regando!', en: 'rego', hasta: 'hoy'},
      ],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:tazas-medidoras', titulo: 'La receta', pie: '1 1/2 + 2 1/4 tazas de harina'},
        {en: 'recipiente', tipo: 'figura', icono: 'fluent-emoji:bowl-with-spoon', texto: 'Solo aguanta 3 tazas', tamano: 280},
        {en: 'rego', tipo: 'sello', texto: '¡SE REGÓ!'},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'SUMAR', tamano: 150}, {texto: 'números MIXTOS', color: 'blanco', tamano: 110}]},
      ],
    },
    '02': presentacion({
      l1: 'Cómo SUMAR',
      l2: 'números MIXTOS',
      tamano2: 120,
      materia: 'Matemáticas · 4.º y 5.º',
      extra: [{en: 'caminos', tipo: 'titulo', lineas: [{texto: '¡Dos caminos!', tamano: 150}], sub: 'Escoge el que más te guste'}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'entonces', pose: 'senala'}, {en: 'enteros', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Un mixto es una suma', pasos: [{expr: '1 1/2 = 1 + 1/2', desde: 'taza'}, {expr: '2 1/4 = 2 + 1/4', desde: 'dos'}]},
        {en: 'entonces', tipo: 'operacion', pasos: [{expr: '(1 + 2) + (1/2 + 1/4)', desde: 'entonces'}]},
        {en: 'enteros', tipo: 'titulo', lineas: [{texto: 'Enteros con enteros,', tamano: 110}, {texto: 'fracciones con fracciones', color: 'blanco', tamano: 90}]},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Por separado', en: 'mision'},
      elenco: elencoMision('sofi', [{en: 'enteros', pose: 'explica'}, {en: 'juntamos', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'enteros'}],
      bloques: [
        portal(1, 'El camino por separado'),
        {
          en: 'enteros',
          tipo: 'operacion',
          pasos: [
            {expr: '1 + 2 = 3', desde: 'enteros', nota: 'enteros'},
            {expr: '1/2 + 1/4 = 2/4 + 1/4 = 3/4', desde: 'igualamos', nota: 'fracciones'},
            {expr: '1 1/2 + 2 1/4 = 3 3/4', desde: 'juntamos'},
          ],
        },
        {en: 'recipiente', tipo: 'fracciones', items: [{forma: 'circulo', partes: 4, figuras: 4, grupos: [{n: 12}, {n: 3, color: 'rojo'}], etiqueta: '3 tazas + 3/4 que sobran'}], nota: {texto: '¡Por eso se regó!', desde: 'rego'}},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe([{en: 'forman', pose: 'senala'}, {en: 'llevas', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: '2 3/4 + 1 2/4',
          pasos: [
            {expr: '2 + 1 = 3', desde: 'enteros'},
            {expr: '3/4 + 2/4 = 5/4', desde: 'fracciones'},
            {expr: '5/4 = 1 1/4', desde: 'forman', nota: '¡llevo 1!'},
            {expr: '3 + 1 1/4 = 4 1/4', desde: 'resultado'},
          ],
        },
        {en: 'llevas', tipo: 'titulo', lineas: [{texto: 'Como cuando', color: 'blanco', tamano: 100}, {texto: 'LLEVAS UNA', tamano: 150}]},
      ],
    },
    '06': preguntaTempo({
      texto: 'Pregunta: ¿hay que llevar?',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '1 3/4 + 2 2/4 = ?'}]}],
      pasos: [
        {expr: '1 + 2 = 3', desde: 'listo'},
        {expr: '3/4 + 2/4 = 5/4 = 1 1/4', desde: 'fracciones'},
        {expr: '3 + 1 1/4 = 4 1/4', desde: 'llevamos'},
      ],
    }),
    '07': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'menor', pose: 'senala'}, {en: 'monedas', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'terminado', expresion: 'pensando', pose: 'piensa'}, {en: 'convierte', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¿3 5/4 no está bien?', en: 'quedo', hasta: 'terminado'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Mateo llegó a…', pasos: [{expr: '3 5/4', color: 'naranja', nota: '¡casi! no está terminado'}]},
        {en: 'menor', tipo: 'tarjeta', titulo: 'EN UN NÚMERO MIXTO', texto: 'La fracción debe ser **menor que 1**. Si se pasa, **hay que llevar**.', icono: 'fluent-emoji:warning', color: 'naranja'},
        {
          en: 'monedas',
          tipo: 'tarjetas',
          titulo: 'COMO CAMBIAR MONEDAS',
          items: [
            {titulo: '5 × $200', texto: '= **$1.000**', icono: 'fluent-emoji:coin', color: 'naranja', desde: 'monedas'},
            {titulo: '4 CUARTOS', texto: '= **1 entero**', icono: 'fluent-emoji:pie', color: 'turquesa', desde: 'cuartos#2'},
          ],
        },
        {en: 'convierte', tipo: 'operacion', pasos: [{expr: '3 5/4 = 4 1/4', desde: 'convierte', nota: '✓'}]},
      ],
    },
    '08': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Todo en fracción', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'convertimos', pose: 'explica'}, {en: 'mismo', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, 'Todo en fracción'),
        {
          en: 'convertimos',
          tipo: 'operacion',
          titulo: 'Con el caracol 🐌',
          pasos: [
            {expr: '1 1/2 = 3/2', desde: 'medios'},
            {expr: '2 1/4 = 9/4', desde: 'nueve'},
            {expr: '3/2 = 6/4', desde: 'igualamos'},
            {expr: '6/4 + 9/4 = 15/4', desde: 'sumamos'},
            {expr: '15/4 = 3 3/4', desde: 'volvemos'},
          ],
        },
        {en: 'mismo', tipo: 'sello', texto: '¡LO MISMO!', bien: true, capa: true},
      ],
    },
    '09': {
      fondo: 'aula',
      elenco: [profe([{en: 'impropias', pose: 'senala'}, {en: 'consejo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'comparar',
          titulo: '¿Cuál camino es mejor?',
          izq: {titulo: 'POR SEPARADO', icono: 'fluent-emoji:puzzle-piece', color: 'turquesa', items: [{texto: 'Números **pequeños**', desde: 'pequenos'}, {texto: 'Ideal con fracciones sencillas', desde: 'ideal'}]},
          der: {titulo: 'TODO EN FRACCIÓN', icono: 'fluent-emoji:snail', color: 'naranja', desde: 'impropias', items: [{texto: '**Siempre** funciona', desde: 'siempre'}, {texto: 'Sirve también para × y ÷', desde: 'multiplicar'}]},
        },
        {en: 'consejo', tipo: 'tarjeta', titulo: 'MI CONSEJO', texto: 'Aprende los dos y usa uno para **comprobar** el otro.', icono: 'fluent-emoji:light-bulb', color: 'violeta'},
      ],
    },
    '10': {
      fondo: 'claro',
      elenco: [profe([{en: 'minimo', pose: 'senala'}, {en: 'menor', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: '2 1/3 + 1 1/2',
          pasos: [
            {expr: '2 + 1 = 3', desde: 'enteros'},
            {expr: '1/3 + 1/2 = 2/6 + 3/6 = 5/6', desde: 'minimo', nota: 'm.c.m. = 6'},
            {expr: '2 1/3 + 1 1/2 = 3 5/6', desde: 'resultado'},
          ],
        },
        {en: 'menor', tipo: 'sello', texto: 'SIN LLEVAR', bien: true, capa: true},
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [profe([{en: 'pregunta', pose: 'senala'}]), {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'quieto', cambios: [{en: 'pregunta', pose: 'senala'}, {en: 'pausa', expresion: 'pensando', pose: 'piensa'}, {en: 'listo', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'tempo', texto: 'Pregunta: ¿cuánto da?', en: 'pregunta', hasta: 'pausa'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'BONUS:', color: 'blanco', tamano: 110}, {texto: 'RESTAR', tamano: 160}]},
        {en: 'tienes', tipo: 'operacion', pasos: [{expr: '3 3/4 − 1 1/4', desde: 'tienes'}, {expr: '= 2 2/4 = 2 1/2', desde: 'quedan', nota: 'tazas'}]},
        {en: 'pregunta', tipo: 'operacion', titulo: 'Pregunta de Tempo', pasos: [{expr: '2 1/2 + 1 1/2 = ?', desde: 'pregunta'}, {expr: '= 3 + 1 = 4', desde: 'listo', nota: '¡cuatro exactos!'}]},
      ],
    },
    '12': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · La final del Mundial', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'partido', pose: 'explica'}, {en: 'espana#2', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: 19 de julio de 2026.', en: 'tempo', hasta: 'final'}],
      bloques: [
        portal(3, 'La final del Mundial', '2026'),
        {en: 'final', tipo: 'foto', src: 'img:estadio-futbol', titulo: 'Final del Mundial · 19 jul 2026'},
        {
          en: 'partido',
          tipo: 'operacion',
          pasos: [
            {expr: '3/4 h + 3/4 h = 1 1/2 h', desde: 'cuarenta', nota: 'dos tiempos de 45 min'},
            {expr: '1 1/2 h + 1/2 h = 2 h', desde: 'entero', nota: '+ la prórroga'},
          ],
        },
        {en: 'espana#2', tipo: 'cifra', valor: 'España 1 – 0', texto: 'campeona en la prórroga', fuente: 'FIFA', icono: 'fluent-emoji:trophy'},
      ],
    },
    '13': {
      fondo: 'claro',
      elenco: [profe([{en: 'arbitro', pose: 'senala'}, {en: 'mixtos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'fracciones', titulo: 'Con el descanso', items: [{forma: 'circulo', partes: 4, figuras: 3, grupos: [{n: 8}, {n: 1, color: 'naranja', desde: 'quince'}], etiqueta: '2 h + 1/4 h = 2 1/4 h'}]},
        {en: 'arbitro', tipo: 'tarjeta', titulo: 'OJO', texto: 'Sin contar los minutos que **agrega el árbitro**.', icono: 'fluent-emoji:stopwatch', color: 'naranja'},
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'listo', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: no olvides llevar.', en: 0.2, hasta: 'primera'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {en: 'primera', tipo: 'operacion', pasos: [{expr: '3 1/4 + 2 1/2 = ?', desde: 'primera'}, {expr: '1 2/3 + 2 2/3 = ?', desde: 'segunda'}]},
        {en: 'listo', tipo: 'operacion', pasos: [{expr: '3 1/4 + 2 1/2 = 5 3/4', desde: 'listo'}, {expr: '1 2/3 + 2 2/3 = 3 4/3 = 4 1/3', desde: 'segunda#2'}]},
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [profe([{en: 'distancias', pose: 'senala'}, {en: 'costura', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:birthday-cake', texto: 'En las recetas', tamano: 280},
        {en: 'distancias', tipo: 'operacion', titulo: 'Ir y volver del colegio', pasos: [{expr: '1 1/2 km + 1 1/2 km = 3 km', desde: 'tres'}]},
        {en: 'costura', tipo: 'foto', src: 'img:cinta-metrica', titulo: 'Costura y carpintería'},
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: '1 1/2 + 2 1/4 = ?', opciones: ['3 3/4', '3 2/6'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: '3 5/4 se escribe mejor como…', opciones: ['4 1/4', '8/4'], correcta: 0, respuesta: 'cuartos#3+0.4', explica: '¡Hay que llevar!'},
      {en: 'pregunta#3', pregunta: '1 1/2 + 1/2 = ?', opciones: ['2', '1 2/4'], correcta: 0, respuesta: 'cuartos#4+0.4', explica: 'Como la final del Mundial'},
    ]),
    '17': resumen(['**Enteros** con enteros, **fracciones** con fracciones', 'Si la fracción pasa de 1, **lleva**', 'O todo en **fracciones impropias** para comprobar']),
    '18': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'fluent-emoji:birthday-cake', texto: '¡Torta perfecta!', tamano: 300},
      siguiente: 'Cómo convertir un decimal a fracción',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '12', desde: 'tempo', gancho: [{texto: '¿Cuánto duró'}, {texto: 'la final del Mundial?', color: 'blanco'}, {texto: '⚽ con fracciones', color: 'cian'}]},
    {id: 'short-2', escena: '07', gancho: [{texto: 'Sumar mixtos'}, {texto: 'y LLEVAR', color: 'blanco'}, {texto: 'como con monedas 🪙', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'SUMAR NÚMEROS', color: 'blanco', tamano: 90}, {texto: 'MIXTOS', tamano: 160}, {texto: '2 métodos fáciles', color: 'cian', tamano: 60}],
    personaje: 'sofi',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:birthday-cake'},
    insignia: 'PARA NIÑOS',
  },
};
