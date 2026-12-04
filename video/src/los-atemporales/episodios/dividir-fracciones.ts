import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/dividir-fracciones/manifest.json';
import {cierre, elencoMision, portal, presentacion, profe, quiz, resumen} from './ayudas';

/* Cómo dividir fracciones · niños 5.º–6.º · serie «Fracciones sin miedo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'dividir-fracciones',
  id: 'Atemporales-DividirFracciones',
  ninos: true,
  materia: 'Matemáticas · 5.º y 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'sofi', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'mira', pose: 'senala'}, {en: 'doce', pose: 'celebra'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'senala', cambios: [{en: 'doce', expresion: 'sorpresa', pose: 'quieto'}]},
      ],
      globos: [
        {quien: 'mateo', texto: 'Dividir achica, ¡te salen menos!', en: 'apuesta', hasta: 'mira'},
        {quien: 'sofi', texto: '¿Ah, sí? Cuenta.', en: 'mira', hasta: 'posible'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:ribbon', texto: 'Cinta de 3 metros', sub: 'Pedazos de 1/4 de metro', tamano: 280},
        {en: 'mira', tipo: 'cifra', valor: '12', texto: 'pulseras', icono: 'fluent-emoji:ribbon'},
        {en: 'posible', tipo: 'operacion', titulo: '¿Cómo es posible?', pasos: [{expr: '3 ÷ 1/4 = 12', desde: 'posible'}]},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'DIVIDIR', tamano: 160}, {texto: 'fracciones', color: 'blanco', tamano: 110}]},
      ],
    },
    '02': presentacion({
      l1: 'Cómo DIVIDIR',
      l2: 'FRACCIONES',
      materia: 'Matemáticas · 5.º y 6.º',
      extra: [
        {en: 'misteriosa', tipo: 'figura', icono: 'fluent-emoji:detective', texto: 'La más misteriosa', tamano: 260},
        {en: 'prometo', tipo: 'titulo', lineas: [{texto: '¿Eso era', color: 'blanco', tamano: 110}, {texto: 'TODO?', tamano: 170}]},
      ],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'doce', pose: 'senala'}, {en: 'pedacitos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'DIVIDIR =', tamano: 130}, {texto: '¿cuántas veces CABE?', color: 'blanco', tamano: 90}]},
        {
          en: 'doce',
          tipo: 'operacion',
          pasos: [
            {expr: '12 ÷ 3 = 4', desde: 'cuatro', nota: 'grupos de 3 en 12'},
            {expr: '3 ÷ 1/4 = ?', desde: 'entonces', nota: '¿cuántos cuartos caben en 3?'},
          ],
        },
        {en: 'pedacitos', tipo: 'titulo', lineas: [{texto: 'Pedacitos pequeños', color: 'blanco', tamano: 90}, {texto: '¡caben MUCHOS!', tamano: 130}]},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · ¿Cuántos caben?', en: 'mision'},
      elenco: elencoMision('sofi', [{en: 'dibujo', pose: 'explica'}, {en: 'fijate', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'dibujo'}],
      bloques: [
        portal(1, '¿Cuántos caben?'),
        {
          en: 'dibujo',
          tipo: 'fracciones',
          items: [{forma: 'barra', partes: 4, figuras: 3, grupos: [{n: 4, desde: 'primer'}, {n: 4, color: 'turquesa', desde: 'segundo'}, {n: 4, color: 'naranja', desde: 'tercero'}], etiqueta: '3 ÷ 1/4 = 12'}],
          nota: {texto: '4, 8, ¡12 cuartos!', desde: 'doce'},
        },
        {en: 'fijate', tipo: 'operacion', pasos: [{expr: '3 ÷ 1/4 = 3 × 4 = 12', desde: 'fijate'}]},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe([{en: 'regla', pose: 'senala'}, {en: 'despues', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'El gran secreto', pasos: [{expr: '÷ 1/4 = × 4', desde: 'multiplicar'}, {expr: '1/4 → 4/1', desde: 'volteado', nota: 'la INVERSA'}]},
        {
          en: 'regla',
          tipo: 'lista',
          titulo: 'LA REGLA',
          numerada: true,
          items: [
            {texto: '**Deja** la primera igual', desde: 'dejas'},
            {texto: '**Cambia** ÷ por ×', desde: 'cambias'},
            {texto: '**Voltea** la segunda', desde: 'volteas'},
            {texto: '**Multiplica** derecho', desde: 'despues'},
          ],
        },
      ],
    },
    '06': {
      fondo: 'claro',
      elenco: [profe([{en: 'dibujo', pose: 'senala'}, {en: 'exacto', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: '3/4 ÷ 1/8',
          pasos: [
            {expr: '3/4', desde: 'dejo', nota: '1. deja la primera'},
            {expr: '÷ → ×', desde: 'cambio', nota: '2. cambia'},
            {expr: '1/8 → 8/1', desde: 'volteo', nota: '3. voltea la segunda'},
            {expr: '3/4 × 8/1 = 24/4 = 6', desde: 'multiplico', nota: '4. multiplica'},
          ],
        },
        {en: 'dibujo', tipo: 'fracciones', items: [{forma: 'barra', partes: 8, grupos: [{n: 6, color: 'turquesa'}], etiqueta: '3/4 = 6/8'}], nota: {texto: '¡Caben 6 octavos!', desde: 'exacto'}},
      ],
    },
    '07': {
      fondo: 'claro',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'pausa', expresion: 'pensando', pose: 'piensa'}, {en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Pregunta: ¿cuántos cuartos caben?', en: 0.1, hasta: 'pausa'}],
      bloques: [
        {en: 0, tipo: 'operacion', pasos: [{expr: '1/2 ÷ 1/4 = ?'}]},
        {en: 'pausa', tipo: 'figura', icono: 'fluent-emoji:hourglass-not-done', texto: '¡Piénsalo con un dibujo!', tamano: 260},
        {en: 'mira', tipo: 'fracciones', items: [{forma: 'barra', partes: 4, grupos: [{n: 1, color: 'amarillo'}, {n: 1, color: 'turquesa'}], etiqueta: '1/2 = 2/4'}], nota: {texto: '¡Caben 2 cuartos!', desde: 'dos'}},
        {en: 'regla', tipo: 'operacion', titulo: 'Con la regla', pasos: [{expr: '1/2 ÷ 1/4 = 1/2 × 4/1', desde: 'regla'}, {expr: '= 4/2 = 2', desde: 'medios', nota: '¡lo mismo!'}]},
      ],
    },
    '08': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'siempre', pose: 'senala'}, {en: 'clases', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'mal', expresion: 'preocupado', pose: 'quieto'}, {en: 'visita', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¿Cuál era la que se volteaba?', en: 'mal', hasta: 'siempre'}],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'Mateo: 2/3 ÷ 4/5',
          pasos: [
            {expr: '3/2 × 4/5 = 12/10', desde: 'voltea', color: 'rojo', nota: '✗ volteó la primera'},
            {expr: '2/3 × 5/4 = 10/12 = 5/6', desde: 'cuartos', nota: '✓ voltea la segunda'},
          ],
        },
        {
          en: 'clases',
          tipo: 'tarjetas',
          titulo: 'EN MIS CLASES',
          items: [
            {titulo: 'LA PRIMERA', texto: 'Es la **dueña de la casa**: se queda quieta', icono: 'fluent-emoji:house', color: 'turquesa', desde: 'primera#2'},
            {titulo: 'LA SEGUNDA', texto: 'Es la **visita**: ¡da la vuelta!', icono: 'fluent-emoji:person-cartwheeling', color: 'naranja', desde: 'visita'},
          ],
        },
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Productos cruzados', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'tercios', pose: 'explica'}, {en: 'igual', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, 'Productos cruzados'),
        {
          en: 'tercios',
          tipo: 'operacion',
          titulo: '2/3 ÷ 4/5',
          pasos: [
            {expr: '2 × 5 = 10', desde: 'diez', nota: 'arriba'},
            {expr: '3 × 4 = 12', desde: 'doce', nota: 'abajo'},
            {expr: '10/12 = 5/6', desde: 'sextos'},
          ],
        },
        {en: 'igual', tipo: 'titulo', lineas: [{texto: 'Los dos caminos', color: 'blanco', tamano: 100}, {texto: 'son LO MISMO', tamano: 140}]},
      ],
    },
    '10': {
      fondo: 'aula',
      elenco: [profe([{en: 'media', pose: 'senala'}, {en: 'mayor#2', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Dividir', color: 'blanco', tamano: 110}, {texto: 'NUNCA achica?', tamano: 140}]},
        {en: 'media', tipo: 'foto', src: 'img:pizza-entera', titulo: 'Media pizza para 3 amigos'},
        {en: 'medio', tipo: 'operacion', pasos: [{expr: '1/2 ÷ 3 = 1/2 × 1/3 = 1/6', desde: 'medio', nota: 'para cada uno'}]},
        {
          en: 'mayor#2',
          tipo: 'comparar',
          izq: {titulo: 'ENTRE MÁS DE 1', icono: 'fluent-emoji:chart-decreasing', color: 'rojo', items: [{texto: 'El resultado **achica**', desde: 'mayor#2'}]},
          der: {titulo: 'ENTRE MENOS DE 1', icono: 'fluent-emoji:chart-increasing', color: 'verde', desde: 'menor', items: [{texto: 'El resultado **agranda**', desde: 'agranda'}]},
        },
      ],
    },
    '11': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'notas', pose: 'senala'}, {en: 'voltear#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'fracciones',
          titulo: '¿Por qué funciona voltear?',
          items: [
            {forma: 'circulo', partes: 2, grupos: [{n: 2}], etiqueta: '1 ÷ 1/2 = 2', desde: 'mitades'},
            {forma: 'circulo', partes: 3, grupos: [{n: 3, color: 'turquesa'}], etiqueta: '1 ÷ 1/3 = 3', desde: 'tercios'},
            {forma: 'barra', partes: 3, grupos: [{n: 2, color: 'naranja'}, {n: 1, color: 'violeta'}], etiqueta: '1 ÷ 2/3 = 3/2', desde: 'dos#2'},
          ],
        },
        {en: 'notas', tipo: 'tarjeta', titulo: 'LA FRACCIÓN VOLTEADA', texto: 'Dice **cuántas veces cabe** en un entero: 2/1, 3/1, 3/2.', icono: 'fluent-emoji:counterclockwise-arrows-button', color: 'violeta'},
      ],
    },
    '12': {
      fondo: 'claro',
      elenco: [profe([{en: 'ahora', pose: 'senala'}, {en: 'cuentas', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'PRIMERO CONVIERTE EL MIXTO', texto: '2 1/2 = **5/2**', icono: 'fluent-emoji:snail', color: 'naranja'},
        {en: 'ahora', tipo: 'operacion', titulo: '2 1/2 ÷ 1/2', pasos: [{expr: '5/2 ÷ 1/2 = 5/2 × 2/1', desde: 'ahora'}, {expr: '= 10/2 = 5', desde: 'diez#2'}]},
        {en: 'cuentas', tipo: 'fracciones', items: [{forma: 'circulo', partes: 2, figuras: 3, grupos: [{n: 5}], etiqueta: '5 medias pizzas'}]},
      ],
    },
    '13': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · El álbum del Mundial', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'novecientos', pose: 'explica'}, {en: 'paciencia', expresion: 'sorpresa', pose: 'celebra'}], [{en: 'album', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: álbum 2026.', en: 0.3, hasta: 'album'}],
      bloques: [
        portal(3, 'El álbum del Mundial', '2026'),
        {en: 'album', tipo: 'foto', src: 'img:estadio-futbol', titulo: '980 láminas · sobres de 7'},
        {en: 'novecientos', tipo: 'operacion', pasos: [{expr: '980 ÷ 7 = 140', desde: 'novecientos', nota: 'sobres, sin repetidas'}]},
        {en: 'misma', tipo: 'cifra', valor: '140 a 150', texto: 'sobres, cambiando las repetidas', fuente: 'Panini, 2026', icono: 'fluent-emoji:package'},
        {
          en: 'faltan',
          tipo: 'operacion',
          titulo: 'A Mateo le faltan 3/4',
          pasos: [
            {expr: '3/4 × 980 = 735', desde: 'faltan', nota: 'láminas'},
            {expr: '735 ÷ 7 = 105', desde: 'ciento#4', nota: 'sobres como mínimo'},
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
      globos: [{quien: 'tempo', texto: 'Reto: la visita da la vuelta.', en: 0.2, hasta: 'primera'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {en: 'primera', tipo: 'operacion', pasos: [{expr: '5/6 ÷ 1/3 = ?', desde: 'primera'}, {expr: '4 ÷ 2/3 = ?', desde: 'segunda'}]},
        {en: 'listo', tipo: 'operacion', pasos: [{expr: '5/6 × 3 = 15/6 = 5/2 = 2 1/2', desde: 'listo'}, {expr: '4 × 3/2 = 12/2 = 6', desde: 'segunda#2'}]},
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [profe([{en: 'tela', pose: 'senala'}, {en: 'cada', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:jarra-jugo', titulo: '2 litros en vasos de 1/4', pie: '2 ÷ 1/4 = 8 vasos'},
        {en: 'tela', tipo: 'figura', icono: 'fluent-emoji:sewing-needle', texto: 'Pedazos de 1/2 metro', tamano: 280},
        {en: 'receta', tipo: 'figura', icono: 'fluent-emoji:cooking', texto: 'Porciones iguales', tamano: 280},
        {en: 'cada', tipo: 'titulo', lineas: [{texto: '¿Cuántas veces CABE?', tamano: 110}, {texto: '= DIVIDIR', color: 'blanco', tamano: 120}]},
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: '3 ÷ 1/4 = ?', opciones: ['12', '3/4'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: 'Para dividir fracciones, volteo…', opciones: ['La segunda', 'La primera'], correcta: 0, respuesta: 'primera+0.4', explica: '¡La visita!'},
      {en: 'pregunta#3', pregunta: '1/2 ÷ 3 = ?', opciones: ['1/6', '3/2'], correcta: 0, respuesta: 'medios+0.4'},
    ]),
    '17': resumen(['Dividir = **¿cuántas veces cabe?**', 'Deja, cambia y **voltea la segunda** (o productos cruzados)', 'Entre menos de 1, el resultado **crece**']),
    '18': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'fluent-emoji:ribbon', texto: '¡12 pulseras!', tamano: 300},
      siguiente: 'Número mixto a fracción y a decimal',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '04', gancho: [{texto: '3 ÷ 1/4 = 12'}, {texto: '¿Cómo es posible?', color: 'blanco'}, {texto: '😳', color: 'cian'}]},
    {id: 'short-2', escena: '13', gancho: [{texto: '¿Cuántos sobres'}, {texto: 'para llenar', color: 'blanco'}, {texto: 'el álbum del Mundial? ⚽', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '¿CÓMO DIVIDIR', color: 'blanco', tamano: 100}, {texto: 'FRACCIONES?', tamano: 140}, {texto: 'el truco que no se olvida', color: 'cian', tamano: 56}],
    personaje: 'sofi',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:ribbon'},
    insignia: 'PARA NIÑOS',
  },
};
