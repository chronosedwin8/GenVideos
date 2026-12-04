import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/multiplicar-fracciones/manifest.json';
import {cierre, elencoMision, fr, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* Cómo multiplicar fracciones · niños 5.º–6.º · serie «Fracciones sin miedo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'multiplicar-fracciones',
  id: 'Atemporales-MultiplicarFracciones',
  ninos: true,
  materia: 'Matemáticas · 5.º y 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'adelanto', expresion: 'feliz', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'adelanto', expresion: 'feliz', pose: 'explica'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¿La mitad de 3/4 es…?', en: 'preguntan', hasta: 'medio'},
        {quien: 'sofi', texto: '¿1/2? ¿3/8?', en: 'medio', hasta: 'saberlo'},
      ],
      bloques: [
        {en: 0, tipo: 'fracciones', titulo: 'En la nevera quedan…', items: [fr('circulo', 4, 3, '3/4 de torta')]},
        {en: 'nota', tipo: 'tarjeta', titulo: 'LA NOTA', texto: '«Pueden comerse la **mitad** de lo que queda»', icono: 'fluent-emoji:memo', color: 'amarillo'},
        {en: 'saberlo', tipo: 'titulo', lineas: [{texto: 'MULTIPLICAR', tamano: 150}, {texto: 'fracciones', color: 'blanco', tamano: 110}], sub: '¡La más fácil!'},
      ],
    },
    '02': presentacion({
      l1: 'Cómo MULTIPLICAR',
      l2: 'FRACCIONES',
      materia: 'Matemáticas · 5.º y 6.º',
      extra: [{en: 'hoy', tipo: 'titulo', lineas: [{texto: '¿Qué significa', color: 'blanco', tamano: 90}, {texto: 'multiplicar por una fracción?', tamano: 80}]}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'diez', pose: 'senala'}, {en: 'sencillas', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Una idea que', color: 'blanco', tamano: 100}, {texto: 'LO CAMBIA TODO', tamano: 130}]},
        {
          en: 'diez',
          tipo: 'operacion',
          pasos: [
            {expr: 'la mitad de 10 = 1/2 × 10 = 5', desde: 'diez'},
            {expr: 'la mitad de 3/4 = 1/2 × 3/4', desde: 'entonces'},
          ],
        },
        {en: 'sencillas', tipo: 'titulo', lineas: [{texto: '«de» = ×', tamano: 170}], sub: 'Multiplicar = tomar una parte'},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · El rectángulo mágico', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'dibujo', pose: 'explica'}, {en: 'entonces', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'dibujo'}],
      bloques: [
        portal(1, 'El rectángulo mágico'),
        {
          en: 'dibujo',
          tipo: 'fracciones',
          titulo: 'La mitad de 3/4',
          items: [{forma: 'rect', partes: 4, filas: 2, grupos: [{n: 3, desde: 'pinto'}], pintaFila: {n: 1, desde: 'rayo'}, etiqueta: '1/2 × 3/4'}],
          nota: {texto: '3 cuadritos de 8 en el cruce', desde: 'ocho'},
        },
        {en: 'entonces', tipo: 'operacion', pasos: [{expr: '1/2 × 3/4 = 3/8', desde: 'entonces', nota: 'de la torta'}]},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe([{en: 'regla', pose: 'senala'}, {en: 'buscar', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: '¿Qué pasó con los números?',
          pasos: [
            {expr: '1 × 3 = 3', desde: 'arriba', nota: 'arriba'},
            {expr: '2 × 4 = 8', desde: 'abajo', nota: 'abajo'},
            {expr: '1/2 × 3/4 = 3/8', desde: 'octavos'},
          ],
        },
        {en: 'regla', tipo: 'tarjeta', titulo: 'LA REGLA', texto: 'Numerador × numerador · denominador × denominador. **Derecho, sin cruzar.**', icono: 'fluent-emoji:check-mark-button', color: 'verde'},
        {en: 'buscar', tipo: 'titulo', lineas: [{texto: 'Sin mínimo común múltiplo', color: 'blanco', tamano: 80}, {texto: '¡LA MÁS FÁCIL!', tamano: 130}]},
      ],
    },
    '06': {
      fondo: 'claro',
      elenco: [profe([{en: 'dibujas', pose: 'senala'}, {en: 'otro', pose: 'explica'}, {en: 'arriba#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Practiquemos', pasos: [{expr: '2/3 × 4/5 = 8/15', desde: 'quinceavos'}]},
        {en: 'dibujas', tipo: 'fracciones', items: [{forma: 'rect', partes: 5, filas: 3, grupos: [{n: 4}], pintaFila: {n: 2, desde: 'cruce'}, etiqueta: '8/15'}], nota: {texto: '15 cuadritos · 8 en el cruce', desde: 'cruce'}},
        {en: 'otro', tipo: 'operacion', pasos: [{expr: '5/6 × 1/3 = 5/18', desde: 'dieciochoavos'}]},
        {en: 'arriba#2', tipo: 'titulo', lineas: [{texto: 'ARRIBA con arriba,', tamano: 110}, {texto: 'ABAJO con abajo', color: 'blanco', tamano: 110}]},
      ],
    },
    '07': preguntaTempo({
      texto: 'Pregunta: ¿cuánto da?',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '3/4 × 2/3 = ?'}]}],
      pasos: [
        {expr: '3/4 × 2/3 = 6/12', desde: 'listo'},
        {expr: '6/12 = 1/2', desde: 'simplificas', nota: '÷ 6'},
      ],
      despues: [{en: 'mira', tipo: 'fracciones', items: [{forma: 'rect', partes: 4, filas: 3, grupos: [{n: 3}], pintaFila: {n: 2}, etiqueta: '6/12 = 1/2'}], nota: {texto: '¡Exactamente la mitad!', desde: 'exactamente'}}],
    }),
    '08': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'fracciones', pose: 'senala'}, {en: 'clases', expresion: 'feliz', pose: 'explica'}, {en: 'repartir', pose: 'celebra'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'preocupado', pose: 'explica', cambios: [{en: 'menor', expresion: 'sorpresa', pose: 'quieto'}, {en: 'repartir', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Multiplicar siempre agranda!', en: 'multiplicar', hasta: 'fracciones'}],
      bloques: [
        {
          en: 0,
          tipo: 'tarjetas',
          items: [
            {titulo: '3 × 4 = 12', texto: '**Crece**', icono: 'fluent-emoji:chart-increasing', color: 'verde', desde: 'tres'},
            {titulo: '1/2 × 3/4 = 3/8', texto: '**Se achica**', icono: 'fluent-emoji:chart-decreasing', color: 'rojo', desde: 'fracciones'},
          ],
        },
        {en: 'menor', tipo: 'titulo', lineas: [{texto: 'Por MENOS de 1,', tamano: 120}, {texto: 'el resultado se achica', color: 'blanco', tamano: 90}]},
        {
          en: 'clases',
          tipo: 'tarjetas',
          titulo: 'EN MIS CLASES: CON EL DINERO',
          items: [
            {titulo: '3 × $10.000', texto: '= $30.000 · **más**', icono: 'fluent-emoji:dollar-banknote', color: 'verde', desde: 'veces'},
            {titulo: '1/2 × $10.000', texto: '= $5.000 · **menos**', icono: 'fluent-emoji:coin', color: 'naranja', desde: 'mitad#2'},
          ],
        },
        {en: 'repartir', tipo: 'titulo', lineas: [{texto: 'Es como', color: 'blanco', tamano: 100}, {texto: 'REPARTIR', tamano: 160}]},
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Fracción de un número', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'sobre', pose: 'explica'}, {en: 'quince', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, 'Fracción de un número'),
        {en: 'tres', tipo: 'operacion', titulo: '3 × 2/5', pasos: [{expr: '3 × 2/5 = 3/1 × 2/5', desde: 'sobre'}, {expr: '= 6/5 = 1 1/5', desde: 'entero#2'}]},
        {en: 'pidan', tipo: 'figura', icono: 'fluent-emoji:candy', texto: '3/4 de 20 caramelos', tamano: 280},
        {
          en: 'divide',
          tipo: 'operacion',
          pasos: [
            {expr: '20 ÷ 4 = 5', desde: 'divide', nota: 'caramelos en cada grupo'},
            {expr: '3 × 5 = 15', desde: 'toma', nota: 'tomo 3 grupos'},
          ],
        },
      ],
    },
    '10': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · El Mundial de 48', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'despues', pose: 'explica'}, {en: 'exacto', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: Mundial 2026.', en: 'tempo', hasta: 'mundial'}],
      bloques: [
        portal(3, 'El Mundial de 48', '2026'),
        {en: 'mundial', tipo: 'foto', src: 'img:balon-futbol', titulo: 'Mundial 2026: 48 selecciones'},
        {en: 'despues', tipo: 'fracciones', titulo: 'Siguieron 32 de 48', items: [{forma: 'barra', partes: 3, grupos: [{n: 2, color: 'verde', desde: 'tercios'}], etiqueta: '32 de 48 = 2/3'}]},
        {
          en: 'cuarenta#3',
          tipo: 'operacion',
          pasos: [
            {expr: '48 ÷ 3 = 16', desde: 'cuarenta#3'},
            {expr: '16 × 2 = 32', desde: 'exacto', nota: '✓'},
            {expr: '1/2 × 32 = 16', desde: 'siguiente', nota: 'la siguiente ronda'},
          ],
        },
        {en: 'campeona', tipo: 'cifra', valor: 'España', texto: 'campeona del Mundial 2026', fuente: 'FIFA', icono: 'fluent-emoji:trophy'},
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [profe([{en: 'cuatro#2', pose: 'senala'}, {en: 'mismo', expresion: 'feliz', pose: 'celebra'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'mismo', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: '¡Números más pequeños!', en: 'mismo', hasta: 'pequenos'}],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'Truco: simplificar ANTES',
          pasos: [
            {expr: '4/9 × 3/8 = 12/72 = 1/6', desde: 'directo', nota: 'sin truco'},
            {expr: '4 y 8 → 1 y 2', desde: 'cuatro#2', nota: '÷ 4'},
            {expr: '3 y 9 → 1 y 3', desde: 'nueve', nota: '÷ 3'},
            {expr: '1/3 × 1/2 = 1/6', desde: 'ahora'},
          ],
        },
      ],
    },
    '12': {
      fondo: 'aula',
      elenco: [profe([{en: 'entonces', pose: 'senala'}, {en: 'entero', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'PRIMERO CONVIERTE EL MIXTO', texto: '1 1/2 = **3/2**', icono: 'fluent-emoji:snail', color: 'naranja'},
        {en: 'entonces', tipo: 'operacion', pasos: [{expr: '1 1/2 × 2/3 = 3/2 × 2/3', desde: 'entonces'}, {expr: '= 6/6 = 1', desde: 'sextos'}]},
      ],
    },
    '13': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'mira', pose: 'senala'}, {en: 'fabrican', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Un descubrimiento', pasos: [{expr: '3/5 × 4/4 = 12/20', desde: 'veinteavos'}]},
        {en: 'mira', tipo: 'fracciones', items: [fr('barra', 5, 3, '3/5'), fr('barra', 20, 12, '12/20', {op: '='})]},
        {en: 'porque', tipo: 'tarjeta', titulo: '4/4 = 1', texto: 'Multiplicar por 1 **no cambia** el valor → fracciones **equivalentes**.', icono: 'fluent-emoji:balance-scale', color: 'turquesa'},
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [profe([{en: 'tiendas', pose: 'senala'}, {en: 'siempre', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:tazas-medidoras', titulo: 'Media receta', pie: '1/2 × 3/4 = 3/8 de taza'},
        {en: 'tiendas', tipo: 'figura', icono: 'fluent-emoji:label', texto: '1/3 de descuento', tamano: 280},
        {en: 'mapas', tipo: 'figura', icono: 'fluent-emoji:world-map', texto: 'Una parte del recorrido', tamano: 280},
        {en: 'siempre', tipo: 'titulo', lineas: [{texto: '«de» junto a una fracción', color: 'blanco', tamano: 80}, {texto: '= MULTIPLICAR', tamano: 130}]},
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'listo', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: arriba con arriba.', en: 0.2, hasta: 'primera'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {en: 'primera', tipo: 'operacion', pasos: [{expr: '3/5 × 2/7 = ?', desde: 'primera'}, {expr: '3/4 de 12 = ?', desde: 'segunda'}]},
        {en: 'listo', tipo: 'operacion', pasos: [{expr: '3/5 × 2/7 = 6/35', desde: 'listo'}, {expr: '12 ÷ 4 × 3 = 9', desde: 'segunda#2'}]},
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: '1/2 × 3/4 = ?', opciones: ['3/8', '4/6'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: 'En «2/3 de 48», la palabra «de» significa…', opciones: ['Multiplicar', 'Sumar'], correcta: 0, respuesta: 'sumar+0.4'},
      {en: 'pregunta#3', pregunta: '2/3 × 4/5 = ?', opciones: ['8/15', '6/8'], correcta: 0, respuesta: 'octavos#2+0.4'},
    ]),
    '17': resumen(['**Arriba × arriba**, abajo × abajo', '«**de**» junto a una fracción = ×', 'Por menos de 1, el resultado **se achica**']),
    '18': cierre({
      inicio: {en: 0, tipo: 'fracciones', titulo: 'Ni un pedacito más', items: [{forma: 'rect', partes: 4, filas: 2, grupos: [{n: 3}], pintaFila: {n: 1}, etiqueta: '3/8 de la torta'}]},
      siguiente: 'Cómo dividir fracciones',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '04', desde: 'dibujo', gancho: [{texto: 'La mitad de 3/4'}, {texto: 'de torta es…', color: 'blanco'}, {texto: '🎂 ¡míralo!', color: 'cian'}]},
    {id: 'short-2', escena: '08', gancho: [{texto: '¿Por qué multiplicar'}, {texto: 'a veces ACHICA?', color: 'blanco'}, {texto: '🤯', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'MULTIPLICAR', tamano: 120}, {texto: 'FRACCIONES', color: 'blanco', tamano: 120}, {texto: 'explicado fácil', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:birthday-cake'},
    insignia: 'PARA NIÑOS',
  },
};
