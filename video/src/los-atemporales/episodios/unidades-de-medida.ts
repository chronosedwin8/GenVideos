import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/unidades-de-medida/manifest.json';
import {cierre, elencoMision, portal, presentacion, profe, quiz, resumen} from './ayudas';

/* ¿Cuáles son las unidades de medida más usadas? · niños 3.º–5.º · serie «Medidas que mueven el mundo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'unidades-de-medida',
  id: 'Atemporales-UnidadesDeMedida',
  ninos: true,
  materia: 'Ciencias y matemáticas · 3.º a 5.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'correcta', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'explica', cambios: [{en: 'correcta', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'senala', cambios: [{en: 'correcta', expresion: 'pensando', pose: 'piensa'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Mide 5!', en: 'mateo#2', hasta: 'sofi#2'},
        {quien: 'sofi', texto: '¡No, 6!', en: 'sofi#2', hasta: 'tempo#2'},
        {quien: 'tempo', texto: 'Error: mide 9. Bip.', en: 'nueve', hasta: 'correcta'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:hand-with-fingers-splayed', texto: 'Medir con cuartas', tamano: 280},
        {en: 'mateo#2', tipo: 'operacion', titulo: 'El mismo pupitre', pasos: [{expr: 'Mateo: 5 cuartas', desde: 'cinco'}, {expr: 'Sofi: 6 cuartas', desde: 'seis'}, {expr: 'Tempo: 9 cuartas', desde: 'nueve'}]},
        {en: 'correcta', tipo: 'titulo', lineas: [{texto: '¿Cuál es la medida', color: 'blanco', tamano: 100}, {texto: 'CORRECTA?', tamano: 150}]},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'Las UNIDADES', tamano: 140}, {texto: 'DE MEDIDA más usadas', color: 'blanco', tamano: 90}]},
      ],
    },
    '02': presentacion({
      l1: 'Las UNIDADES',
      l2: 'DE MEDIDA',
      materia: 'Ciencias y matemáticas · 3.º a 5.º',
      extra: [
        {en: 'serie', tipo: 'titulo', lineas: [{texto: 'MEDIDAS', tamano: 150}, {texto: 'que mueven el mundo', color: 'blanco', tamano: 90}], sub: 'Serie nueva'},
        {
          en: 'metro',
          tipo: 'piezas',
          columnas: 4,
          items: [
            {icono: 'fluent-emoji:straight-ruler', texto: 'Metro', desde: 'metro'},
            {icono: 'fluent-emoji:balance-scale', texto: 'Kilogramo', desde: 'kilogramo'},
            {icono: 'fluent-emoji:coin', texto: 'Libra', desde: 'libra'},
            {icono: 'fluent-emoji:high-voltage', texto: 'Velocidad de la luz', desde: 'luz'},
          ],
        },
      ],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'lapiz', pose: 'senala'}, {en: 'patron', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'MEDIR =', tamano: 140}, {texto: 'comparar con una UNIDAD', color: 'blanco', tamano: 90}]},
        {en: 'lapiz', tipo: 'fracciones', items: [{forma: 'barra', partes: 4, grupos: [{n: 4, color: 'amarillo', desde: 'cuatro'}], etiqueta: 'El pupitre mide 4 lápices'}]},
        {en: 'largo', tipo: 'figura', icono: 'fluent-emoji:pencil', texto: '¿Y si tu lápiz es más largo?', tamano: 260},
        {en: 'patron', tipo: 'tarjeta', titulo: 'UNIDAD PATRÓN', texto: 'La unidad que **todos** aceptamos.', icono: 'fluent-emoji:globe-showing-americas', color: 'turquesa'},
      ],
    },
    '04': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 1 · Medidas del cuerpo', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'codo', pose: 'explica'}, {en: 'problema', expresion: 'pensando', pose: 'piensa'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'codo'}],
      bloques: [
        portal(1, 'Medidas del cuerpo'),
        {
          en: 'codo',
          tipo: 'piezas',
          titulo: 'MEDÍAN CON SU CUERPO',
          columnas: 4,
          items: [
            {icono: 'fluent-emoji:flexed-biceps', texto: 'Codo', desde: 'codo'},
            {icono: 'fluent-emoji:foot', texto: 'Pie', desde: 'pie'},
            {icono: 'fluent-emoji:thumbs-up', texto: 'Pulgada', desde: 'pulgada'},
            {icono: 'fluent-emoji:hand-with-fingers-splayed', texto: 'Palmo', desde: 'palmo'},
          ],
        },
        {en: 'problema', tipo: 'tarjeta', titulo: 'EL PROBLEMA', texto: 'Cada persona tiene un **cuerpo diferente** y cada pueblo, sus **propias medidas**.', icono: 'fluent-emoji:confused-face', color: 'rojo'},
        {en: 'comprar', tipo: 'titulo', lineas: [{texto: '¡Un', color: 'blanco', tamano: 110}, {texto: 'ENREDO!', tamano: 170}]},
      ],
    },
    '05': {
      fondo: 'pasado',
      elenco: [profe([{en: 'nacio', pose: 'senala'}, {en: 'novecientos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'FRANCIA · DÉCADA DE 1790', texto: 'Medidas que **no dependen del cuerpo** de nadie, iguales para todo el mundo.', icono: 'fluent-emoji:light-bulb', color: 'violeta'},
        {en: 'nacio', tipo: 'titulo', lineas: [{texto: 'SISTEMA MÉTRICO', tamano: 130}, {texto: 'decimal', color: 'blanco', tamano: 110}]},
        {
          en: 'mil',
          tipo: 'lista',
          titulo: 'LÍNEA DE TIEMPO',
          items: [
            {texto: '**1875**: Convención del Metro (17 países)', desde: 'ochocientos', icono: 'fluent-emoji:handshake'},
            {texto: '**1960**: Sistema Internacional de Unidades (SI)', desde: 'novecientos', icono: 'fluent-emoji:globe-showing-americas'},
          ],
        },
      ],
    },
    '06': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Las 5 de todos los días', en: 'mision'},
      elenco: elencoMision('sofi', [{en: 'metro', pose: 'explica'}, {en: 'celsius', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, 'Las 5 de todos los días'),
        {
          en: 'longitud',
          tipo: 'piezas',
          columnas: 5,
          items: [
            {icono: 'fluent-emoji:straight-ruler', texto: 'Metro (m)', sub: 'longitud', desde: 'metro'},
            {icono: 'fluent-emoji:balance-scale', texto: 'Kilogramo (kg)', sub: 'masa', desde: 'kilogramo'},
            {icono: 'fluent-emoji:stopwatch', texto: 'Segundo (s)', sub: 'tiempo', desde: 'segundo'},
            {icono: 'fluent-emoji:glass-of-milk', texto: 'Litro (L)', sub: 'capacidad', desde: 'litro'},
            {icono: 'fluent-emoji:thermometer', texto: 'Grado Celsius (°C)', sub: 'temperatura', desde: 'celsius'},
          ],
        },
      ],
    },
    '07': {
      fondo: 'claro',
      elenco: [profe([{en: 'primero', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          titulo: '¿CON QUÉ LO MIDO?',
          items: [
            {texto: 'Tu estatura → **metro**', desde: 'metro', icono: 'fluent-emoji:person-standing'},
            {texto: 'Bolsa de arroz → **kilogramo**', desde: 'kilogramo', icono: 'fluent-emoji:cooked-rice'},
            {texto: 'El recreo → **minutos**', desde: 'minutos', icono: 'fluent-emoji:stopwatch'},
            {texto: 'Botella de agua → **litros**', desde: 'litros', icono: 'fluent-emoji:droplet'},
            {texto: 'La fiebre → **grados Celsius**', desde: 'celsius', icono: 'fluent-emoji:thermometer'},
          ],
        },
        {en: 'primero', tipo: 'titulo', lineas: [{texto: 'Primero:', color: 'blanco', tamano: 100}, {texto: '¿QUÉ QUIERES MEDIR?', tamano: 110}]},
      ],
    },
    '08': {
      fondo: 'claro',
      elenco: [profe([{en: 'instrumento#2', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {
          en: 0,
          tipo: 'piezas',
          titulo: 'LOS INSTRUMENTOS',
          columnas: 5,
          items: [
            {icono: 'img:cinta-metrica', texto: 'Cinta métrica', sub: 'longitud', desde: 'regla'},
            {icono: 'img:balanza-cocina', texto: 'Balanza', sub: 'masa', desde: 'balanza'},
            {icono: 'img:reloj-pared', texto: 'Reloj', sub: 'tiempo', desde: 'reloj'},
            {icono: 'img:tazas-medidoras', texto: 'Jarra medidora', sub: 'capacidad', desde: 'jarra'},
            {icono: 'fluent-emoji:thermometer', texto: 'Termómetro', sub: 'temperatura', desde: 'termometro'},
          ],
        },
        {en: 'instrumento#2', tipo: 'tarjeta', titulo: 'DEBEN ESTAR BIEN HECHOS', texto: 'Si una balanza está mal, **todos los que compran pierden**.', icono: 'fluent-emoji:balance-scale', color: 'naranja'},
      ],
    },
    '09': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'pero', pose: 'senala'}, {en: 'clases', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'pero', expresion: 'sorpresa', pose: 'quieto'}, {en: 'responden', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Peso treinta kilómetros!', en: 'dijo', hasta: 'pero'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'img:balanza-cocina', texto: 'Mateo en la balanza', tamano: 280},
        {
          en: 'pero',
          tipo: 'tarjetas',
          items: [
            {titulo: 'KILÓMETRO (km)', texto: 'Mide **distancias**', icono: 'fluent-emoji:straight-ruler', color: 'turquesa', desde: 'pero'},
            {titulo: 'KILOGRAMO (kg)', texto: 'Mide **masa**', icono: 'fluent-emoji:balance-scale', color: 'naranja', desde: 'kilogramos'},
          ],
        },
        {
          en: 'clases',
          tipo: 'lista',
          titulo: '¿QUÉ QUIERES SABER?',
          items: [
            {texto: '¿Qué tan **largo**?', desde: 'largo', icono: 'fluent-emoji:straight-ruler'},
            {texto: '¿Qué tan **pesado**?', desde: 'pesado', icono: 'fluent-emoji:balance-scale'},
            {texto: '¿Cuánto **dura**?', desde: 'dura', icono: 'fluent-emoji:stopwatch'},
            {texto: '¿Cuánto **cabe**?', desde: 'cabe', icono: 'fluent-emoji:glass-of-milk'},
          ],
        },
      ],
    },
    '10': {
      fondo: 'claro',
      elenco: [profe([{en: 'otras', pose: 'senala'}, {en: 'arman', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '7', texto: 'unidades básicas del Sistema Internacional', icono: 'fluent-emoji:star', fuente: 'BIPM'},
        {
          en: 'conoces',
          tipo: 'piezas',
          titulo: 'LAS 7 BÁSICAS',
          columnas: 4,
          items: [
            {icono: 'fluent-emoji:straight-ruler', texto: 'Metro', desde: 'metro'},
            {icono: 'fluent-emoji:balance-scale', texto: 'Kilogramo', desde: 'kilogramo'},
            {icono: 'fluent-emoji:stopwatch', texto: 'Segundo', desde: 'segundo'},
            {icono: 'fluent-emoji:high-voltage', texto: 'Amperio', sub: 'corriente', desde: 'amperio'},
            {icono: 'fluent-emoji:thermometer', texto: 'Kelvin', sub: 'temperatura', desde: 'kelvin'},
            {icono: 'fluent-emoji:test-tube', texto: 'Mol', sub: 'sustancias', desde: 'mol'},
            {icono: 'fluent-emoji:candle', texto: 'Candela', sub: 'luz', desde: 'candela'},
          ],
        },
      ],
    },
    '11': {
      fondo: 'aula',
      elenco: [profe([{en: 'veinte', pose: 'senala'}, {en: 'practica', expresion: 'feliz', pose: 'celebra'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'cerca', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: 'Yo digo que mide unos dos metros.', en: 'sofi', hasta: 'luego'}],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'ESTIMAR', texto: 'Decir **más o menos** cuánto mide algo, antes de medir.', icono: 'fluent-emoji:thinking-face', color: 'violeta'},
        {en: 'sofi', tipo: 'operacion', titulo: 'La puerta', pasos: [{expr: 'Estimo: ≈ 2 m', desde: 'metros'}, {expr: 'Mido: 2 m y 5 cm', desde: 'mide#2', nota: '¡muy cerca!'}]},
        {en: 'veinte', tipo: 'sello', texto: '¿20 m? ¡ALGO SALIÓ MAL!'},
      ],
    },
    '12': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · La nave perdida', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'nave', pose: 'explica'}, {en: 'mismas', expresion: 'sorpresa', pose: 'senala'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: año 1999.', en: 'tempo', hasta: 'nave'}],
      bloques: [
        portal(3, 'La nave perdida', '1999'),
        {en: 'nave', tipo: 'figura', icono: 'fluent-emoji:satellite', texto: 'Mars Climate Orbiter', sub: 'NASA · 1999', tamano: 300},
        {
          en: 'equipo',
          tipo: 'comparar',
          izq: {titulo: 'EQUIPO 1', icono: 'fluent-emoji:coin', color: 'naranja', items: [{texto: 'Unidades **inglesas** (libras)', desde: 'inglesas'}]},
          der: {titulo: 'EQUIPO 2', icono: 'fluent-emoji:globe-showing-americas', color: 'turquesa', desde: 'otro', items: [{texto: '**Sistema Internacional**', desde: 'internacional'}]},
        },
        {en: 'mismas', tipo: 'titulo', lineas: [{texto: '¡Por no usar', color: 'blanco', tamano: 100}, {texto: 'LAS MISMAS UNIDADES!', tamano: 110}]},
      ],
    },
    '13': {
      fondo: 'claro',
      elenco: [profe([{en: 'casi', pose: 'senala'}, {en: 'estados', expresion: 'pensando', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:mercado-frutas', titulo: 'SIC · julio de 2026', pie: 'Compra en gramos y kilogramos'},
        {en: 'casi', tipo: 'tarjeta', titulo: 'CASI TODO EL MUNDO', texto: 'Usa el **Sistema Internacional**.', icono: 'fluent-emoji:globe-showing-americas', color: 'verde'},
        {en: 'estados', tipo: 'tarjeta', titulo: 'LA EXCEPCIÓN', texto: 'Estados Unidos: **pies, libras y millas** en la vida diaria.', icono: 'fluent-emoji:foot', color: 'naranja'},
      ],
    },
    '14': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'escribe', pose: 'senala'}, {en: 'tu', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Los SÍMBOLOS', tamano: 140}, {texto: 'sin punto ni plural', color: 'blanco', tamano: 100}]},
        {
          en: 'escribe',
          tipo: 'operacion',
          pasos: [
            {expr: '5 kg ✓ · 5 Kgs. ✗', desde: 'cinco'},
            {expr: '3 m ✓ · 3 mts ✗', desde: 'tres'},
            {expr: '10 s ✓ · 10 seg. ✗', desde: 'diez'},
          ],
        },
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'adulto', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'feliz', pose: 'explica'},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: mide tu casa.', en: 0.2, hasta: 'busca'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}, {texto: 'Mide tu casa', color: 'blanco', tamano: 100}]},
        {
          en: 'busca',
          tipo: 'piezas',
          columnas: 5,
          items: [
            {icono: 'fluent-emoji:door', texto: 'La puerta', desde: 'puerta'},
            {icono: 'fluent-emoji:honey-pot', texto: 'El azúcar', desde: 'azucar'},
            {icono: 'fluent-emoji:beverage-box', texto: 'El jugo', desde: 'jugo'},
            {icono: 'fluent-emoji:shower', texto: 'Tu baño', desde: 'banarte'},
            {icono: 'fluent-emoji:thermometer', texto: 'La temperatura', desde: 'temperatura'},
          ],
        },
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: 'Para medir longitud uso el…', opciones: ['Metro', 'Litro'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: 'La capacidad de una botella se mide en…', opciones: ['Kilogramos', 'Litros'], correcta: 1, respuesta: 'litros+0.4'},
      {en: 'pregunta#3', pregunta: 'Cinco kilogramos se escribe…', opciones: ['5 kg', '5 Kgs.'], correcta: 0, respuesta: 'punto+0.4'},
    ]),
    '17': resumen(['Medir = comparar con una **unidad** igual para todos', '**Metro, kilogramo, segundo, litro** y **grado Celsius**', 'Símbolos **sin punto** y **sin plural**']),
    '18': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'img:cinta-metrica', texto: '¡60 cm para los tres!', tamano: 300},
      siguiente: '¿Qué es el metro?',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '12', desde: 'tempo', gancho: [{texto: 'La nave de la NASA'}, {texto: 'que se perdió', color: 'blanco'}, {texto: 'por las UNIDADES 🚀', color: 'cian'}]},
    {id: 'short-2', escena: '14', gancho: [{texto: '¿5 Kgs.?'}, {texto: 'Así se escriben', color: 'blanco'}, {texto: 'las unidades ✍️', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'UNIDADES', tamano: 140}, {texto: 'DE MEDIDA', color: 'blanco', tamano: 120}, {texto: 'las más usadas', color: 'cian', tamano: 64}],
    personaje: 'sofi',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:straight-ruler'},
    insignia: 'PARA NIÑOS',
  },
};
