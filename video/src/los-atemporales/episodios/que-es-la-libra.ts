import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/que-es-la-libra/manifest.json';
import {cierre, elencoMision, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* ¿Qué es la libra? · niños 3.º–5.º · serie «Medidas que mueven el mundo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'que-es-la-libra',
  id: 'Atemporales-QueEsLaLibra',
  ninos: true,
  materia: 'Ciencias y matemáticas · 3.º a 5.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'sofi', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'diferentes', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'mateo', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'alerta', expresion: 'sorpresa', pose: 'quieto'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'quieto', cambios: [{en: 'alerta', expresion: 'sorpresa', pose: 'senala'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Una libra son 500 gramos!', en: 'dice', hasta: 'tempo'},
        {quien: 'tempo', texto: 'Alerta: libra de otro país. Bip.', en: 'alerta', hasta: 'hoy'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:cookie', texto: 'Receta de galletas', sub: '1 libra de mantequilla', tamano: 280},
        {en: 'mateo', tipo: 'figura', icono: 'fluent-emoji:butter', texto: 'Paquete de 500 g', tamano: 280},
        {en: 'diferentes', tipo: 'titulo', lineas: [{texto: '¿Hay libras', color: 'blanco', tamano: 110}, {texto: 'DIFERENTES?', tamano: 150}]},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: '¿Qué es', color: 'blanco', tamano: 110}, {texto: 'LA LIBRA?', tamano: 170}]},
      ],
    },
    '02': presentacion({
      l1: '¿Qué es',
      l2: 'la LIBRA?',
      tamano2: 170,
      materia: 'Ciencias y matemáticas · 3.º a 5.º',
      extra: [{en: 'tiendas', tipo: 'foto', src: 'img:mercado-frutas', titulo: 'En las tiendas de nuestros barrios'}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'colombia', pose: 'senala'}, {en: 'cambio', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LA LIBRA', texto: 'Unidad de masa **antigua**. No hace parte del Sistema Internacional.', icono: 'fluent-emoji:scroll', color: 'violeta'},
        {
          en: 'colombia',
          tipo: 'tarjetas',
          items: [
            {titulo: 'COLOMBIA (comercio)', texto: '1 libra = **500 g** = 1/2 kg', icono: 'fluent-emoji:shopping-cart', color: 'amarillo', desde: 'quinientos'},
            {titulo: 'INTERNACIONAL (EE. UU.)', texto: '1 lb ≈ **454 g**', icono: 'fluent-emoji:globe-showing-americas', color: 'turquesa', desde: 'cuatrocientos'},
          ],
        },
      ],
    },
    '04': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 1 · La antigua Roma', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'latin', pose: 'explica'}, {en: 'palabra#2', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'latin'}],
      bloques: [
        portal(1, 'La antigua Roma'),
        {en: 'latin', tipo: 'figura', dibujo: 'balanza', texto: 'libra = balanza', sub: 'en latín', tamano: 320},
        {en: 'romanos', tipo: 'cifra', valor: '≈ 327 g', texto: 'pesaba la libra romana', icono: 'fluent-emoji:classical-building'},
        {en: 'palabra#2', tipo: 'titulo', lineas: [{texto: 'Casi todas las libras', color: 'blanco', tamano: 90}, {texto: 'vienen de ROMA', tamano: 140}]},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe([{en: 'moneda', pose: 'senala'}, {en: 'pelicula', expresion: 'feliz', pose: 'explica'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'latina', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: '¡Ahora entiendo el lb!', en: 'latina', hasta: 'curioso'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '«lb»', tamano: 200}], sub: '¿De dónde viene?'},
        {en: 'latina', tipo: 'titulo', lineas: [{texto: 'L-I-B-R-A', tamano: 140}, {texto: '→ lb', color: 'blanco', tamano: 130}]},
        {en: 'moneda', tipo: 'figura', icono: 'fluent-emoji:pound-banknote', texto: 'Libra esterlina: £', tamano: 280},
        {en: 'pelicula', tipo: 'tarjeta', titulo: 'OJO AL CONTEXTO', texto: 'A veces «libras» es **dinero**, no peso.', icono: 'fluent-emoji:clapper-board', color: 'naranja'},
      ],
    },
    '06': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 2 · Muchas libras', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'espana', pose: 'explica'}, {en: 'finalmente', expresion: 'feliz', pose: 'celebra'}], [{en: 'enredo', expresion: 'pensando', pose: 'piensa'}, {en: 'finalmente', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, 'Muchas libras'),
        {en: 'espana', tipo: 'operacion', titulo: 'Cada reino, su libra', pasos: [{expr: 'Libra castellana ≈ 460 g', desde: 'castellana', nota: 'llegó a América'}, {expr: 'Libra inglesa: otra', desde: 'inglaterra'}]},
        {en: 'finalmente', tipo: 'cifra', valor: '1959', texto: 'libra internacional = 0,45359237 kg exactos (≈ 454 g)', icono: 'fluent-emoji:handshake'},
      ],
    },
    '07': {
      fondo: 'claro',
      elenco: [profe([{en: 'dos', pose: 'senala'}, {en: 'comoda', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:balanza-cocina', titulo: 'En Colombia: 1 libra = 500 g'},
        {
          en: 'dos',
          tipo: 'operacion',
          pasos: [
            {expr: '2 libras = 1 kg', desde: 'dos'},
            {expr: '1/2 libra = 250 g', desde: 'doscientos'},
            {expr: '1 1/2 libras = 750 g', desde: 'setecientos'},
          ],
        },
        {en: 'comoda', tipo: 'titulo', lineas: [{texto: 'Una libra', color: 'blanco', tamano: 110}, {texto: 'MUY CÓMODA', tamano: 150}]},
      ],
    },
    '08': {
      fondo: 'claro',
      elenco: [profe([{en: 'ocho', pose: 'senala'}, {en: 'fracciones', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'fracciones', titulo: 'La onza', items: [{forma: 'barra', partes: 16, grupos: [{n: 16, color: 'turquesa'}], etiqueta: '1 lb = 16 oz'}]},
        {en: 'cada', tipo: 'cifra', valor: '≈ 28 g', texto: 'tiene cada onza (oz)', icono: 'fluent-emoji:balance-scale'},
        {en: 'ocho', tipo: 'fracciones', items: [{forma: 'barra', partes: 16, grupos: [{n: 8, color: 'naranja'}], etiqueta: '8 oz = 1/2 lb'}], nota: {texto: '¡Otra vez las fracciones!', desde: 'fracciones'}},
      ],
    },
    '09': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'error', pose: 'senala'}, {en: 'tienda', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'pero', expresion: 'sorpresa', pose: 'quieto'}, {en: 'clase', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Una libra es una libra!', en: 'insiste', hasta: 'pero'}],
      bloques: [
        {
          en: 0,
          tipo: 'tarjetas',
          titulo: 'Depende del país',
          items: [
            {titulo: 'COLOMBIA', texto: '**500 g**', icono: 'fluent-emoji:shopping-cart', color: 'amarillo', desde: 'pais'},
            {titulo: 'INTERNACIONAL', texto: '**≈ 454 g**', icono: 'fluent-emoji:globe-showing-americas', color: 'turquesa', desde: 'costumbre'},
          ],
        },
        {en: 'error', tipo: 'operacion', titulo: 'Otro error común', pasos: [{expr: '1 libra ≠ 1 kilo', desde: 'kilo', color: 'rojo'}, {expr: '2 libras = 1 kilo', desde: 'necesitas', nota: '✓'}]},
        {
          en: 'tienda',
          tipo: 'lista',
          titulo: 'EN MI BARRIO',
          items: [
            {texto: 'La libra de **arroz**', desde: 'arroz', icono: 'fluent-emoji:cooked-rice'},
            {texto: 'La libra de **carne**', desde: 'carne', icono: 'fluent-emoji:cut-of-meat'},
            {texto: 'La media libra de **queso**', desde: 'queso', icono: 'fluent-emoji:cheese-wedge'},
          ],
        },
        {en: 'clase', tipo: 'tarjeta', titulo: 'TAREA EN CLASE', texto: 'Traducir la **lista del mercado** a gramos y kilos.', icono: 'fluent-emoji:memo', color: 'verde'},
      ],
    },
    '10': {
      fondo: 'cuarto',
      elenco: [profe([{en: 'sobran', pose: 'senala'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'quita', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:cookie', texto: 'La receta de Sofi', sub: 'de Estados Unidos', tamano: 280},
        {en: 'internacional', tipo: 'operacion', pasos: [{expr: '1 lb ≈ 454 g', desde: 'cuatrocientos'}, {expr: '500 g − 454 g = 46 g', desde: 'sobran', nota: 'sobran'}]},
        {en: 'quita', tipo: 'figura', icono: 'fluent-emoji:butter', texto: '¡Ahora sí!', sub: 'con ayuda de un adulto', tamano: 280},
      ],
    },
    '11': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · La recomendación de 2026', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'porque', pose: 'explica'}, {en: 'misma', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: julio de 2026.', en: 'tempo', hasta: 'superintendencia'}],
      bloques: [
        portal(3, 'La recomendación de 2026', '2026'),
        {en: 'superintendencia', tipo: 'foto', src: 'img:carniceria', titulo: 'SIC · julio de 2026', pie: 'Compra en gramos y kilogramos'},
        {
          en: 'porque',
          tipo: 'comparar',
          izq: {titulo: 'PRECIO POR LIBRA', icono: 'fluent-emoji:label', color: 'naranja', items: [{texto: '¿Cuál es más barato?', desde: 'precio'}]},
          der: {titulo: 'PRECIO POR KILO', icono: 'fluent-emoji:label', color: 'turquesa', desde: 'kilo', items: [{texto: '¡Difícil de comparar!', desde: 'dificil'}]},
        },
        {en: 'misma', tipo: 'titulo', lineas: [{texto: 'Con la MISMA UNIDAD,', tamano: 110}, {texto: 'comparar es fácil', color: 'blanco', tamano: 100}]},
      ],
    },
    '12': {
      fondo: 'claro',
      elenco: [profe([{en: 'boxeo', pose: 'senala'}, {en: 'preguntate', expresion: 'pensando', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:medidor-llanta', titulo: '«Treinta libras a las llantas»', pie: 'Presión del aire: libras por pulgada cuadrada'},
        {
          en: 'boxeo',
          tipo: 'piezas',
          columnas: 3,
          items: [
            {icono: 'fluent-emoji:boxing-glove', texto: 'Boxeo', desde: 'boxeo'},
            {icono: 'fluent-emoji:bowling', texto: 'Bolos', desde: 'bolos'},
            {icono: 'fluent-emoji:person-standing', texto: 'Peso de las personas (EE. UU.)', desde: 'personas'},
          ],
        },
        {en: 'preguntate', tipo: 'titulo', lineas: [{texto: '¿De qué país?', tamano: 120}, {texto: '¿Qué está midiendo?', color: 'blanco', tamano: 100}]},
      ],
    },
    '13': preguntaTempo({
      texto: 'Pregunta: ¿cuántos kilos son?',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '100 lb = ? kg'}]}],
      pasos: [
        {expr: '100 × 0,454 ≈ 45 kg', desde: 'cien#2', nota: 'libra internacional'},
        {expr: '100 libras colombianas = 50 kg', desde: 'cincuenta'},
        {expr: '¡5 kg de diferencia!', desde: 'diferencia'},
      ],
    }),
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'listo', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: traduce la lista.', en: 0.2, hasta: 'tres'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {
          en: 'tres',
          tipo: 'lista',
          titulo: 'LISTA DEL MERCADO',
          items: [
            {texto: '3 libras de **papa**', desde: 'papa', icono: 'fluent-emoji:potato'},
            {texto: '1/2 libra de **queso**', desde: 'queso', icono: 'fluent-emoji:cheese-wedge'},
            {texto: '1 1/2 libras de **carne**', desde: 'carne', icono: 'fluent-emoji:cut-of-meat'},
          ],
        },
        {en: 'listo', tipo: 'operacion', pasos: [{expr: '3 lb = 1500 g', desde: 'listo'}, {expr: '1/2 lb = 250 g', desde: 'doscientos'}, {expr: '1 1/2 lb = 750 g', desde: 'setecientos'}]},
      ],
    },
    '15': quiz([
      {en: 'pregunta', pregunta: 'En el comercio colombiano, 1 libra son…', opciones: ['500 g', '1000 g'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: 'El símbolo «lb» viene de…', opciones: ['La palabra latina «libra»', 'Una palabra inglesa'], correcta: 0, respuesta: 'inglesa+0.4'},
      {en: 'pregunta#3', pregunta: '1 kilogramo son…', opciones: ['2 libras colombianas', '1 libra colombiana'], correcta: 0, respuesta: 'colombiana#2+0.4'},
    ]),
    '16': resumen(['Libra: unidad **antigua**, de Roma (no es del SI)', 'Colombia **500 g** · internacional **≈ 454 g**', 'Para comparar precios: **gramos y kilos**']),
    '17': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'fluent-emoji:cookie', texto: '¡Galletas perfectas!', tamano: 300},
      siguiente: '¿Cuál es la velocidad de la luz?',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '09', gancho: [{texto: 'La libra de Colombia'}, {texto: 'NO es la de', color: 'blanco'}, {texto: 'Estados Unidos ⚖️', color: 'cian'}]},
    {id: 'short-2', escena: '05', gancho: [{texto: '¿Por qué la libra'}, {texto: 'se escribe «lb»?', color: 'blanco'}, {texto: '🏛️', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '¿QUÉ ES', color: 'blanco', tamano: 110}, {texto: 'LA LIBRA?', tamano: 160}, {texto: '¿cuántos gramos tiene?', color: 'cian', tamano: 60}],
    personaje: 'sofi',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {dibujo: 'balanza'},
    insignia: 'PARA NIÑOS',
  },
};
