import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/decimal-a-fraccion/manifest.json';
import {cierre, elencoMision, fr, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* Cómo convertir un decimal a fracción · niños 5.º–6.º · serie «Fracciones sin miedo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'decimal-a-fraccion',
  id: 'Atemporales-DecimalAFraccion',
  ninos: true,
  materia: 'Matemáticas · 5.º y 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'sofi', expresion: 'pensando', pose: 'quieto'}]},
        {quien: 'mateo', lugar: 'der2', expresion: 'sorpresa', pose: 'senala', cambios: [{en: 'razon', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'sofi', lugar: 'der', en: 'sofi', expresion: 'feliz', pose: 'explica'},
      ],
      globos: [
        {quien: 'mateo', texto: '¿Tempo tiene 75 baterías?', en: 'mateo', hasta: 'sofi'},
        {quien: 'tempo', texto: 'Negativo. Bip.', en: 'sofi', hasta: 'razon'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:battery', texto: 'BATERÍA: 0,75', tamano: 300},
        {en: 'sofi', tipo: 'fracciones', titulo: 'La pila de Sofi', items: [{forma: 'barra', partes: 4, grupos: [{n: 3, desde: 'pinta'}], etiqueta: '¿3/4?'}]},
        {en: 'razon', tipo: 'titulo', lineas: [{texto: '¿Quién tiene', color: 'blanco', tamano: 110}, {texto: 'LA RAZÓN?', tamano: 150}]},
        {en: 'disfrazadas', tipo: 'titulo', lineas: [{texto: 'Los decimales son', color: 'blanco', tamano: 90}, {texto: 'FRACCIONES DISFRAZADAS', tamano: 100}]},
      ],
    },
    '02': presentacion({
      l1: 'De DECIMAL',
      l2: 'a FRACCIÓN',
      materia: 'Matemáticas · 5.º y 6.º',
      extra: [{en: 'mixtos', tipo: 'operacion', titulo: 'El viaje de regreso', pasos: [{expr: '3/4 → 0,75', desde: 'mixtos', nota: 'ya lo hicimos'}, {expr: '0,75 → 3/4', desde: 'regreso', nota: '¡hoy!'}]}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'entonces', pose: 'senala'}, {en: 'sencillas', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          titulo: 'DESPUÉS DE LA COMA',
          numerada: true,
          items: [
            {texto: '**Décimos**', desde: 'decimos'},
            {texto: '**Centésimos**', desde: 'centesimos'},
            {texto: '**Milésimos**', desde: 'milesimos'},
          ],
        },
        {
          en: 'entonces',
          tipo: 'operacion',
          pasos: [
            {expr: '0,7 = 7/10', desde: 'siete#2', nota: 'siete décimos'},
            {expr: '0,25 = 25/100', desde: 'veinticinco#2', nota: 'veinticinco centésimos'},
          ],
        },
        {en: 'sencillas', tipo: 'titulo', lineas: [{texto: 'Si lees bien el decimal,', color: 'blanco', tamano: 90}, {texto: '¡YA TIENES LA FRACCIÓN!', tamano: 100}]},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · La regla de los ceros', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'paso', pose: 'explica'}, {en: 'setenta#4', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'paso'}],
      bloques: [
        portal(1, 'La regla de los ceros'),
        {
          en: 'paso',
          tipo: 'operacion',
          titulo: '0,75 → fracción',
          pasos: [
            {expr: '75', desde: 'setenta#2', nota: '1. sin la coma → numerador'},
            {expr: '2 cifras', desde: 'hay', nota: '2. cuento las cifras después de la coma'},
            {expr: '100', desde: 'cien', nota: '3. un 1 y dos ceros → denominador'},
            {expr: '0,75 = 75/100', desde: 'setenta#4'},
          ],
        },
      ],
    },
    '05': {
      fondo: 'aula',
      elenco: [profe([{en: 'mira', pose: 'senala'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'razon', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: '¡Tres cuartos de batería!', en: 'razon', hasta: 'baterias'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Simplificar', pasos: [{expr: '75/100 = 15/20', desde: 'quince', nota: '÷ 5'}, {expr: '15/20 = 3/4', desde: 'tres', nota: '÷ 5'}]},
        {en: 'mira', tipo: 'fracciones', items: [fr('barra', 4, 3, '0,75 = 3/4')]},
        {en: 'razon', tipo: 'sello', texto: '¡SOFI TENÍA RAZÓN!', bien: true, capa: true},
      ],
    },
    '06': {
      fondo: 'claro',
      elenco: [profe([{en: 'dificil', pose: 'senala'}, {en: 'octavo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'Hagamos más',
          pasos: [
            {expr: '0,5 = 5/10 = 1/2', desde: 'medio'},
            {expr: '0,4 = 4/10 = 2/5', desde: 'quintos'},
            {expr: '0,125 = 125/1000 = 1/8', desde: 'octavo', nota: '÷ 125'},
          ],
        },
      ],
    },
    '07': preguntaTempo({
      texto: 'Pregunta: convierte y simplifica.',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '0,2 = ?'}, {expr: '0,8 = ?'}]}],
      pasos: [
        {expr: '0,2 = 2/10 = 1/5', desde: 'listo'},
        {expr: '0,8 = 8/10 = 4/5', desde: 'ocho#2'},
      ],
      despues: [{en: 'mira', tipo: 'fracciones', items: [{forma: 'barra', partes: 5, grupos: [{n: 1}, {n: 4, color: 'turquesa'}], etiqueta: '1/5 + 4/5 = 1'}], nota: {texto: '¡Juntos forman el entero!', desde: 'juntos'}}],
    }),
    '08': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'pero', pose: 'senala'}, {en: 'clase', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'pero', expresion: 'sorpresa', pose: 'quieto'}, {en: 'desaparece', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: 'Cero coma cinco… ¿un quinto?', en: 'escribio', hasta: 'comunes'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'El error de Mateo', pasos: [{expr: '0,5 = 1/5', color: 'rojo', nota: '✗'}]},
        {en: 'pero', tipo: 'fracciones', items: [fr('barra', 2, 1, '0,5 = 1/2'), fr('barra', 5, 1, '1/5 = 0,2', {op: '≠'})]},
        {en: 'clase', tipo: 'titulo', lineas: [{texto: 'Léelo con su', color: 'blanco', tamano: 100}, {texto: 'APELLIDO', tamano: 160}], sub: 'cinco DÉCIMOS · veinticinco CENTÉSIMOS'},
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Con enteros', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'coma', pose: 'explica'}, {en: 'cuartos', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, 'Decimales con enteros'),
        {
          en: 'coma',
          tipo: 'operacion',
          pasos: [
            {expr: '2,5 = 25/10 = 5/2', desde: 'medios'},
            {expr: '2,5 = 2 1/2', desde: 'mixto', nota: 'número mixto'},
            {expr: '1,25 = 125/100 = 5/4 = 1 1/4', desde: 'cuartos'},
          ],
        },
      ],
    },
    '10': {
      fondo: 'aula',
      elenco: [profe([{en: 'entonces', pose: 'senala'}, {en: 'tuvieras', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'Los ceros que engañan',
          pasos: [
            {expr: '0,05 ≠ 0,5', desde: 'mismo'},
            {expr: '0,05 = 5/100 = 1/20', desde: 'entonces'},
            {expr: '0,5 = 5/10 = 1/2', desde: 'diez', nota: '¡10 veces más!'},
          ],
        },
        {
          en: 'tuvieras',
          tipo: 'tarjetas',
          items: [
            {titulo: '0,5 de $1.000', texto: '= **$500**', icono: 'fluent-emoji:dollar-banknote', color: 'verde', desde: 'quinientos'},
            {titulo: '0,05 de $1.000', texto: '= **$50**', icono: 'fluent-emoji:coin', color: 'naranja', desde: 'cincuenta'},
          ],
        },
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [profe([{en: 'tres', pose: 'senala'}, {en: 'comprobar', expresion: 'feliz', pose: 'celebra'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'correcto#2', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: '¡Comprobado!', en: 'correcto#2', hasta: 'comprobar'}],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'EL VIAJE DE REGRESO', texto: 'Numerador ÷ denominador = **el decimal**', icono: 'fluent-emoji:counterclockwise-arrows-button', color: 'turquesa'},
        {en: 'tres', tipo: 'operacion', pasos: [{expr: '3 ÷ 4 = 0,75', desde: 'dividido', nota: '✓'}, {expr: '1 ÷ 8 = 0,125', desde: 'dividido#2', nota: '✓'}]},
        {en: 'comprobar', tipo: 'titulo', lineas: [{texto: 'COMPROBAR', tamano: 150}, {texto: 'es de buenos matemáticos', color: 'blanco', tamano: 80}]},
      ],
    },
    '12': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · Un mensaje desde la Luna', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'artemis', pose: 'explica'}, {en: 'trece', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: Artemis II, abril de 2026.', en: 'tempo', hasta: 'artemis'}],
      bloques: [
        portal(3, 'Un mensaje desde la Luna', '2026'),
        {en: 'artemis', tipo: 'foto', src: 'img:luna-llena', titulo: 'Artemis II · abril de 2026', pie: 'Ondas de radio a la velocidad de la luz'},
        {en: 'tardaba', tipo: 'cifra', valor: '≈ 1,3 s', texto: 'tardaba cada mensaje de la Luna a la Tierra', fuente: 'NASA', icono: 'fluent-emoji:satellite-antenna'},
        {en: 'fraccion', tipo: 'operacion', pasos: [{expr: '1,3 = 13/10 = 1 3/10', desde: 'trece', nota: 'de segundo'}]},
      ],
    },
    '13': {
      fondo: 'aula',
      elenco: [profe([{en: 'recuerda', pose: 'senala'}, {en: 'bachillerato', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Decimales que', color: 'blanco', tamano: 100}, {texto: 'NUNCA TERMINAN', tamano: 130}]},
        {en: 'periodicos', tipo: 'tarjeta', titulo: 'DECIMALES PERIÓDICOS', texto: 'Aquí la regla de los ceros **no sirve**.', icono: 'fluent-emoji:infinity', color: 'violeta'},
        {en: 'recuerda', tipo: 'operacion', titulo: 'Los más famosos', pasos: [{expr: '0,333… = 1/3', desde: 'tercio'}, {expr: '0,666… = 2/3', desde: 'tercios'}]},
        {en: 'bachillerato', tipo: 'figura', icono: 'fluent-emoji:graduation-cap', texto: 'El método completo: en bachillerato', tamano: 260},
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'listo', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: sin coma, cuenta, simplifica.', en: 0.2, hasta: 'convierte'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {en: 'convierte', tipo: 'operacion', pasos: [{expr: '0,6 = ?', desde: 'convierte'}, {expr: '0,35 = ?', desde: 'treinta'}, {expr: '3,2 = ?', desde: 'tres'}]},
        {
          en: 'listo',
          tipo: 'operacion',
          pasos: [
            {expr: '0,6 = 6/10 = 3/5', desde: 'listo'},
            {expr: '0,35 = 35/100 = 7/20', desde: 'treinta#2'},
            {expr: '3,2 = 32/10 = 16/5 = 3 1/5', desde: 'tres#3'},
          ],
        },
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [profe([{en: 'tienda', pose: 'senala'}, {en: 'pasar', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:memo', texto: 'Nota 4,5 = 4 y medio', tamano: 260},
        {en: 'tienda', tipo: 'foto', src: 'img:balanza-cocina', titulo: '0,5 kg = 1/2 kg'},
        {en: 'distancias', tipo: 'figura', icono: 'fluent-emoji:bicycle', texto: '12,5 km = 12 y medio', tamano: 260},
        {en: 'pasar', tipo: 'titulo', lineas: [{texto: 'Imagina mejor', tamano: 120}, {texto: 'las cantidades', color: 'blanco', tamano: 100}]},
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: '0,7 es…', opciones: ['7/10', '7/100'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4', explica: 'Una cifra, un cero'},
      {en: 'pregunta#2', pregunta: '0,25 simplificado es…', opciones: ['1/4', '2/5'], correcta: 0, respuesta: 'quintos+0.4'},
      {en: 'pregunta#3', pregunta: '0,5 es…', opciones: ['1/5', '1/2'], correcta: 1, respuesta: 'medio+0.4', explica: '¡Mateo no cayó en la trampa!'},
    ]),
    '17': resumen(['Léelo con su **apellido**: décimos, centésimos…', 'Sin coma **arriba**; un 1 y tantos **ceros** como cifras abajo', 'Al final, **simplifica**']),
    '18': cierre({
      inicio: {en: 0, tipo: 'fracciones', titulo: '¡Batería llena!', items: [fr('barra', 4, 4, '4/4')]},
      siguiente: 'Las fracciones en la vida real',
      nino: 'mateo',
    }),
  },
  shorts: [
    {id: 'short-1', escena: '08', gancho: [{texto: '¿0,5 es 1/5?'}, {texto: 'El error de', color: 'blanco'}, {texto: 'los decimales 🚫', color: 'cian'}]},
    {id: 'short-2', escena: '12', desde: 'tempo', gancho: [{texto: 'Un mensaje'}, {texto: 'desde la Luna', color: 'blanco'}, {texto: 'tarda 1,3 s 🌕', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'DE DECIMAL', color: 'blanco', tamano: 110}, {texto: 'A FRACCIÓN', tamano: 130}, {texto: '¡fácil para niños!', color: 'cian', tamano: 60}],
    personaje: 'tempo',
    expresion: 'feliz',
    pose: 'explica',
    figura: {icono: 'fluent-emoji:battery'},
    insignia: 'PARA NIÑOS',
  },
};
