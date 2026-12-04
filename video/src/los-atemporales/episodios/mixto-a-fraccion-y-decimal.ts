import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/mixto-a-fraccion-y-decimal/manifest.json';
import {cierre, elencoMision, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* Número mixto a fracción y a decimal · niños 4.º–5.º · serie «Fracciones sin miedo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'mixto-a-fraccion-y-decimal',
  id: 'Atemporales-MixtoFraccionDecimal',
  ninos: true,
  materia: 'Matemáticas · 4.º y 5.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'diez', expresion: 'sorpresa', pose: 'quieto'}, {en: 'hoy', expresion: 'feliz', pose: 'explica'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'feliz', pose: 'quieto', cambios: [{en: 'casi', expresion: 'preocupado', pose: 'senala'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¿¡Diez libras y media!?', en: 'diez', hasta: 'casi'},
        {quien: 'sofi', texto: 'Eso no es lo que dice la lista…', en: 'casi', hasta: 'hoy'},
      ],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LISTA DEL MERCADO', texto: '**2 1/2** libras de arroz', icono: 'fluent-emoji:shopping-cart', color: 'amarillo'},
        {en: 'escribe', tipo: 'operacion', titulo: 'En la calculadora', pasos: [{expr: '21/2 = 10,5', desde: 'diez', color: 'rojo', nota: '✗'}]},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'NÚMERO MIXTO', tamano: 130}, {texto: '→ fracción y decimal', color: 'blanco', tamano: 90}]},
      ],
    },
    '02': presentacion({
      l1: 'Número MIXTO',
      l2: 'a FRACCIÓN y a DECIMAL',
      tamano2: 100,
      materia: 'Matemáticas · 4.º y 5.º',
      extra: [{en: 'protagonistas', tipo: 'operacion', titulo: 'Los protagonistas', pasos: [{expr: '2 1/2 · 3 2/5 · 1 3/4', desde: 'protagonistas'}]}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'mira', pose: 'senala'}, {en: 'suma', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'NÚMERO MIXTO =', tamano: 120}, {texto: 'entero + fracción', color: 'blanco', tamano: 100}]},
        {en: 'mira', tipo: 'fracciones', titulo: 'Dos pizzas y media', items: [{forma: 'circulo', partes: 2, figuras: 3, grupos: [{n: 5}], etiqueta: '2 1/2'}]},
        {en: 'quiere', tipo: 'operacion', pasos: [{expr: '2 1/2 = 2 + 1/2', desde: 'quiere', nota: 'dos Y medio'}]},
        {en: 'suma', tipo: 'titulo', lineas: [{texto: 'Una SUMA', tamano: 150}, {texto: 'escondida', color: 'blanco', tamano: 120}]},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Todo en medios', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'tenemos', pose: 'explica'}, {en: 'entonces', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'tenemos'}],
      bloques: [
        portal(1, 'Todo en medios'),
        {
          en: 'tenemos',
          tipo: 'fracciones',
          items: [{forma: 'circulo', partes: 2, figuras: 3, grupos: [{n: 2, desde: 'primera'}, {n: 2, color: 'turquesa', desde: 'segunda'}, {n: 1, color: 'naranja', desde: 'media#2'}], etiqueta: '2 1/2'}],
          nota: {texto: '2, 4, ¡5 medios!', desde: 'contemos'},
        },
        {en: 'entonces', tipo: 'operacion', pasos: [{expr: '2 1/2 = 5/2', desde: 'entonces'}]},
        {en: 'impropia', tipo: 'tarjeta', titulo: 'FRACCIÓN IMPROPIA', texto: 'El numerador es **más grande** que el denominador.', icono: 'fluent-emoji:up-arrow', color: 'violeta'},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe([{en: 'tomemos', pose: 'senala'}, {en: 'multiplico#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:snail', texto: 'La regla del CARACOL', tamano: 300},
        {
          en: 'tomemos',
          tipo: 'operacion',
          titulo: '3 2/5 → fracción',
          pasos: [
            {expr: '5 × 3 = 15', desde: 'quince', nota: 'denominador × entero'},
            {expr: '15 + 2 = 17', desde: 'diecisiete', nota: '+ numerador'},
            {expr: '3 2/5 = 17/5', desde: 'diecisiete#2', nota: 'el 5 se queda'},
          ],
        },
        {en: 'multiplico#2', tipo: 'titulo', lineas: [{texto: 'Multiplico, sumo,', tamano: 110}, {texto: 'el de abajo NO CAMBIA', color: 'blanco', tamano: 90}]},
      ],
    },
    '06': {
      fondo: 'claro',
      elenco: [profe([{en: 'dibujo', pose: 'senala'}, {en: 'ves', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Practiquemos', pasos: [{expr: '1 3/4 = 7/4', desde: 'siete#2', nota: '4 × 1 + 3 = 7'}]},
        {en: 'dibujo', tipo: 'fracciones', items: [{forma: 'barra', partes: 4, figuras: 2, grupos: [{n: 4}, {n: 3, color: 'turquesa'}], etiqueta: '1 3/4 = 7/4'}]},
        {en: 'otro', tipo: 'operacion', pasos: [{expr: '4 1/3 = 13/3', desde: 'trece#2', nota: '3 × 4 + 1 = 13'}]},
        {en: 'ves', tipo: 'titulo', lineas: [{texto: 'Con el caracol,', color: 'blanco', tamano: 100}, {texto: '¡en un segundo!', tamano: 130}]},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe([{en: 'siete', pose: 'senala'}, {en: 'parte', expresion: 'feliz', pose: 'explica'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'entonces', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: '¡Entre el 1 y el 2!', en: 'entonces', hasta: 'parte'}],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'En la recta numérica',
          pasos: [
            {expr: '2 < 2 1/2 < 3', desde: 'dos', nota: 'justo en la mitad'},
            {expr: '7/4 = 1 3/4', desde: 'pasamos'},
            {expr: '1 < 1 3/4 < 2', desde: 'entonces', nota: 'más cerca del 2'},
          ],
        },
        {en: 'parte', tipo: 'tarjeta', titulo: 'LA RECTA NUMÉRICA', texto: 'La parte **entera** dice entre qué números está; la **fracción**, qué tan lejos avanzaste.', icono: 'fluent-emoji:straight-ruler', color: 'turquesa'},
        {en: 'raro', tipo: 'titulo', lineas: [{texto: '¿TIENE SENTIDO?', tamano: 140}]},
      ],
    },
    '08': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'pizza', pose: 'senala'}, {en: 'salon', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'preocupado', pose: 'explica', cambios: [{en: 'pizza', expresion: 'sorpresa', pose: 'quieto'}, {en: 'salon', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¿No era dos por un medio?', en: 'penso', hasta: 'pizza'}],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'Dos errores famosos',
          pasos: [
            {expr: '2 1/2 ≠ 21/2', desde: 'veintiuno', color: 'rojo', nota: '✗ pegó los números'},
            {expr: '2 1/2 ≠ 2 × 1/2', desde: 'penso', color: 'rojo', nota: '✗ multiplicó'},
          ],
        },
        {en: 'pizza', tipo: 'fracciones', items: [{forma: 'circulo', partes: 2, figuras: 3, grupos: [{n: 5}], etiqueta: '2 1/2 = dos pizzas y media'}]},
        {en: 'salon', tipo: 'titulo', lineas: [{texto: '«dos Y medio»', tamano: 140}], sub: 'La y es una suma escondida'},
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Al decimal', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'facil', pose: 'explica'}, {en: 'conviene', expresion: 'feliz', pose: 'senala'}]),
      bloques: [
        portal(2, 'Al decimal'),
        {en: 'facil', tipo: 'operacion', pasos: [{expr: '1/2 = 0,5', desde: 'medio'}, {expr: '2 1/2 = 2 + 0,5 = 2,5', desde: 'entonces'}]},
        {en: 'esto', tipo: 'figura', icono: 'fluent-emoji:mobile-phone', texto: 'En la calculadora: 2,5 ✓', tamano: 280},
        {
          en: 'conviene',
          tipo: 'operacion',
          titulo: 'Fracciones amigas',
          pasos: [
            {expr: '1/2 = 0,5', desde: 'medio#3'},
            {expr: '1/4 = 0,25', desde: 'cuarto'},
            {expr: '3/4 = 0,75', desde: 'tres'},
            {expr: '1/5 = 0,2', desde: 'quinto'},
          ],
        },
      ],
    },
    '10': {
      fondo: 'claro',
      elenco: [profe([{en: 'tres', pose: 'senala'}, {en: 'mismo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'NUMERADOR ÷ DENOMINADOR', texto: 'Si no te la sabes, **divide**.', icono: 'fluent-emoji:abacus', color: 'turquesa'},
        {
          en: 'tres',
          tipo: 'operacion',
          pasos: [
            {expr: '2 ÷ 5 = 0,4', desde: 'dividido'},
            {expr: '3 2/5 = 3,4', desde: 'entonces'},
            {expr: '17 ÷ 5 = 3,4', desde: 'diecisiete', nota: '¡igual!'},
            {expr: '1 3/4 = 1,75', desde: 'uno'},
          ],
        },
      ],
    },
    '11': {
      fondo: 'aula',
      elenco: [profe([{en: 'periodico', pose: 'senala'}, {en: 'mejor', expresion: 'feliz', pose: 'explica'}]), {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'tempo', expresion: 'sorpresa', pose: 'piensa'}]}],
      globos: [{quien: 'tempo', texto: 'Tres, tres, tres… ¡sobrecarga!', en: 'tempo', hasta: 'siempre#2'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Algo curioso', pasos: [{expr: '1 1/3 = 1,333…', desde: 'acaba', nota: '¡nunca se acaba!'}]},
        {en: 'periodico', tipo: 'tarjeta', titulo: 'DECIMAL PERIÓDICO', texto: 'Un número que se **repite para siempre**.', icono: 'fluent-emoji:repeat-button', color: 'violeta'},
        {en: 'mejor', tipo: 'titulo', lineas: [{texto: '1/3 es EXACTO', tamano: 140}], sub: '0,333… nunca termina'},
      ],
    },
    '12': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'entero', pose: 'senala'}, {en: 'volvimos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: '17/5 → número mixto',
          pasos: [
            {expr: '17 ÷ 5 = 3 , sobran 2', desde: 'cabe'},
            {expr: '17/5 = 3 2/5', desde: 'volvimos', nota: '¡volvimos al principio!'},
          ],
        },
      ],
    },
    '13': preguntaTempo({
      texto: 'Pregunta: nueve cuartos.',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '9/4 → mixto → decimal'}]}],
      pasos: [
        {expr: '9 ÷ 4 = 2 , sobra 1', desde: 'listo'},
        {expr: '9/4 = 2 1/4', desde: 'sobra+1'},
        {expr: '2 1/4 = 2,25', desde: 'amigas'},
      ],
    }),
    '14': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · La libra y el kilo', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'colombia#2', pose: 'explica'}, {en: 'saber', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: julio de 2026.', en: 'tempo', hasta: 'superintendencia'}],
      bloques: [
        portal(3, 'La libra y el kilo', '2026'),
        {en: 'superintendencia', tipo: 'foto', src: 'img:balanza-cocina', titulo: 'SIC · julio de 2026', pie: 'Compra en gramos y kilos'},
        {en: 'colombia#2', tipo: 'tarjeta', titulo: 'EN COLOMBIA', texto: '1 libra = **500 g** = **1/2 kg**', icono: 'fluent-emoji:balance-scale', color: 'turquesa'},
        {
          en: 'entonces',
          tipo: 'operacion',
          pasos: [
            {expr: '2 1/2 lb = 2,5 lb', desde: 'entonces'},
            {expr: '2,5 × 1/2 = 1,25 kg', desde: 'veinticinco'},
            {expr: '1,25 kg = 1 1/4 kg', desde: 'cuarto'},
          ],
        },
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'listo', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: caracol y coma.', en: 0.2, hasta: 'primero'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {en: 'primero', tipo: 'operacion', pasos: [{expr: '4 3/4 = ?', desde: 'primero'}, {expr: '1 1/5 = ?', desde: 'segundo'}]},
        {en: 'listo', tipo: 'operacion', pasos: [{expr: '4 3/4 = 19/4 = 4,75', desde: 'listo'}, {expr: '1 1/5 = 6/5 = 1,2', desde: 'seis'}]},
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: '2 1/2 como fracción es…', opciones: ['5/2', '3/2'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: '1 3/4 en decimal es…', opciones: ['1,34', '1,75'], correcta: 1, respuesta: 'cinco#3+0.4', explica: 'Cuidado con pegar los números'},
      {en: 'pregunta#3', pregunta: '17/5 como número mixto es…', opciones: ['3 2/5', '2 3/5'], correcta: 0, respuesta: 'quintos#3+0.4'},
    ]),
    '17': resumen(['Mixto = entero + fracción (la «**y**» es una suma)', '**Caracol**: entero × denominador + numerador', '**Decimal**: numerador ÷ denominador']),
    '18': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'fluent-emoji:mobile-phone', texto: '2,5 en la calculadora ✓', tamano: 300},
      siguiente: 'Cómo sumar números mixtos',
      nino: 'mateo',
    }),
  },
  shorts: [
    {id: 'short-1', escena: '08', gancho: [{texto: '¿Diez libras y media'}, {texto: 'de arroz?', color: 'blanco'}, {texto: 'El error del mixto 😅', color: 'cian'}]},
    {id: 'short-2', escena: '05', gancho: [{texto: 'El CARACOL'}, {texto: 'para convertir', color: 'blanco'}, {texto: 'números mixtos 🐌', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'NÚMERO MIXTO', tamano: 104}, {texto: 'a FRACCIÓN', color: 'blanco', tamano: 110}, {texto: 'y a decimal', color: 'cian', tamano: 64}],
    personaje: 'mateo',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:snail'},
    insignia: 'PARA NIÑOS',
  },
};
