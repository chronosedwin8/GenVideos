import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/multiplos-submultiplos-metro/manifest.json';
import {cierre, elencoMision, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* Múltiplos y submúltiplos del metro · niños 4.º–5.º · serie «Medidas que mueven el mundo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'multiplos-submultiplos-metro',
  id: 'Atemporales-MultiplosMetro',
  ninos: true,
  materia: 'Matemáticas · 4.º y 5.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'iguales', expresion: 'sorpresa', pose: 'quieto'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'explica', cambios: [{en: 'iguales', pose: 'celebra'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'iguales', expresion: 'feliz', pose: 'senala'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡2000 es más que 2!', en: 'rie', hasta: 'tempo'},
        {quien: 'tempo', texto: 'Resultado: empate. Bip.', en: 'iguales', hasta: 'posible'},
      ],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: '¿Quién tiene razón?', pasos: [{expr: 'Mateo: 2000 m', desde: 'mil'}, {expr: 'Sofi: 2 km', desde: 'kilometros'}]},
        {en: 'iguales', tipo: 'sello', texto: '¡SON IGUALES!', bien: true, capa: true, hasta: 'familia'},
        {en: 'familia', tipo: 'titulo', lineas: [{texto: 'La FAMILIA', tamano: 150}, {texto: 'del metro', color: 'blanco', tamano: 110}]},
      ],
    },
    '02': presentacion({
      l1: 'MÚLTIPLOS y',
      l2: 'SUBMÚLTIPLOS del metro',
      tamano2: 90,
      materia: 'Matemáticas · 4.º y 5.º',
      extra: [{en: 'familia', tipo: 'figura', icono: 'noto:family', texto: 'La familia del metro', tamano: 280}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'submultiplos', pose: 'senala'}, {en: 'prefijo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'comparar',
          izq: {titulo: 'MÚLTIPLOS', icono: 'fluent-emoji:world-map', color: 'turquesa', items: [{texto: '**Más grandes** que el metro', desde: 'grandes'}, {texto: 'Distancias largas', desde: 'distancias'}]},
          der: {titulo: 'SUBMÚLTIPLOS', icono: 'fluent-emoji:ant', color: 'naranja', desde: 'submultiplos', items: [{texto: '**Más pequeñas** que el metro', desde: 'pequenas'}, {texto: 'Cosas chiquitas', desde: 'chiquitas'}]},
        },
        {en: 'prefijo', tipo: 'tarjeta', titulo: 'PREFIJO + METRO', texto: 'kilo**metro**, centí**metro**, milí**metro**…', icono: 'fluent-emoji:puzzle-piece', color: 'violeta'},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Los grandes', en: 'mision'},
      elenco: elencoMision('sofi', [{en: 'primero', pose: 'explica'}, {en: 'razon', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'primero'}],
      bloques: [
        portal(1, 'Los múltiplos'),
        {
          en: 'primero',
          tipo: 'operacion',
          titulo: 'Los grandes de la familia',
          pasos: [
            {expr: '1 dam = 10 m', desde: 'decametro#2', nota: 'deca = diez'},
            {expr: '1 hm = 100 m', desde: 'hectometro#2', nota: 'hecto = cien · ¡casi una cancha!'},
            {expr: '1 km = 1000 m', desde: 'kilometro#2', nota: 'kilo = mil'},
          ],
        },
        {en: 'razon', tipo: 'tarjeta', titulo: '2 km = 2000 m', texto: '¡Sofi y Mateo tenían **razón los dos**!', icono: 'fluent-emoji:handshake', color: 'verde'},
      ],
    },
    '05': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Los pequeños', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'decimetro', pose: 'explica'}, {en: 'mira', pose: 'senala'}]),
      bloques: [
        portal(2, 'Los submúltiplos'),
        {
          en: 'decimetro',
          tipo: 'operacion',
          titulo: 'Los pequeños de la familia',
          pasos: [
            {expr: '1 m = 10 dm', desde: 'decimetros'},
            {expr: '1 m = 100 cm', desde: 'centimetros'},
            {expr: '1 m = 1000 mm', desde: 'milimetros'},
          ],
        },
        {en: 'mira', tipo: 'foto', src: 'img:cinta-metrica', titulo: 'Centímetros y milímetros', pie: '10 mm = 1 cm'},
      ],
    },
    '06': preguntaTempo({
      texto: 'Pregunta: cuenta las rayitas.',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '1 m = ? mm'}, {expr: '1 cm = ? mm'}]}],
      pasos: [
        {expr: '1 m = 1000 mm', desde: 'listo', nota: 'mili = milésima'},
        {expr: '1 cm = 10 mm', desde: 'centimetro#2', nota: '10 rayitas'},
      ],
      despues: [{en: 'escalera', tipo: 'titulo', lineas: [{texto: 'Una ESCALERA', tamano: 140}, {texto: 'en miniatura', color: 'blanco', tamano: 110}]}],
    }),
    '07': {
      fondo: 'claro',
      elenco: [profe([{en: 'regla', pose: 'senala'}, {en: 'bajar', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          titulo: 'LA ESCALERA DEL METRO',
          numerada: true,
          items: [
            {texto: '**km** · kilómetro', desde: 'kilometro'},
            {texto: '**hm** · hectómetro', desde: 'hectometro'},
            {texto: '**dam** · decámetro', desde: 'decametro'},
            {texto: '**m** · METRO', desde: 'medio'},
            {texto: '**dm** · decímetro', desde: 'decimetro'},
            {texto: '**cm** · centímetro', desde: 'centimetro'},
            {texto: '**mm** · milímetro', desde: 'milimetro'},
          ],
        },
        {
          en: 'regla',
          tipo: 'tarjetas',
          items: [
            {titulo: 'BAJAR', texto: '**× 10** por escalón', icono: 'fluent-emoji:down-arrow', color: 'verde', desde: 'bajas'},
            {titulo: 'SUBIR', texto: '**÷ 10** por escalón', icono: 'fluent-emoji:up-arrow', color: 'naranja', desde: 'subes'},
          ],
        },
      ],
    },
    '08': {
      fondo: 'claro',
      elenco: [profe([{en: 'truco', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'Practiquemos',
          pasos: [
            {expr: '3 km = 3 × 1000 = 3000 m', desde: 'mil', nota: 'bajo 3'},
            {expr: '250 cm = 250 ÷ 100 = 2,5 m', desde: 'divido', nota: 'subo 2'},
            {expr: '45 mm = 4,5 cm', desde: 'subo#2', nota: 'subo 1'},
          ],
        },
        {en: 'truco', tipo: 'tarjeta', titulo: 'EL TRUCO', texto: '× 10 o ÷ 10 = **mover la coma** un lugar.', icono: 'fluent-emoji:sparkles', color: 'violeta'},
      ],
    },
    '09': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'tres', pose: 'senala'}, {en: 'tabla#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'operacion',
          titulo: 'La tabla de posiciones',
          pasos: [
            {expr: 'km · hm · dam · m · dm · cm · mm', desde: 'columnas'},
            {expr: '3,25 m = 3 m + 2 dm + 5 cm', desde: 'tres'},
            {expr: '3,25 m = 325 cm', desde: 'trescientos', nota: 'muevo la coma'},
          ],
        },
      ],
    },
    '10': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'clases', pose: 'explica'}, {en: 'pista', expresion: 'feliz', pose: 'senala'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'dividio', expresion: 'preocupado', pose: 'quieto'}, {en: 'crecer', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¿Se divide o se multiplica?', en: 'dividio', hasta: 'clases'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'El error de Mateo', pasos: [{expr: '3 km = 0,003 m', desde: 'cero', color: 'rojo', nota: '✗ ¡son 3 milímetros!'}]},
        {
          en: 'clases',
          tipo: 'lista',
          titulo: 'PARA RECORDAR EL ORDEN',
          numerada: true,
          items: [
            {texto: '**K**iko → kilo', desde: 'kiko'},
            {texto: '**H**ace → hecto', desde: 'hace'},
            {texto: '**D**ulces → deca', desde: 'dulces'},
            {texto: '**M**ientras → metro', desde: 'mientras'},
            {texto: '**D**oña → deci', desde: 'dona'},
            {texto: '**C**armen → centi', desde: 'carmen'},
            {texto: '**M**ira → mili', desde: 'mira'},
          ],
        },
        {en: 'pista', tipo: 'titulo', lineas: [{texto: 'Unidad más pequeña →', color: 'blanco', tamano: 90}, {texto: 'el número CRECE', tamano: 130}]},
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [profe([{en: 'largo', pose: 'senala'}, {en: 'decametros', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:carretera', titulo: 'Entre ciudades: kilómetros', ajuste: 'contain'},
        {
          en: 'largo',
          tipo: 'piezas',
          columnas: 3,
          items: [
            {icono: 'fluent-emoji:school', texto: 'Tu salón: metros', desde: 'largo'},
            {icono: 'fluent-emoji:pencil', texto: 'Un lápiz: centímetros', desde: 'lapiz'},
            {icono: 'fluent-emoji:coin', texto: 'Una moneda: milímetros', desde: 'moneda'},
          ],
        },
        {en: 'decametros', tipo: 'tarjeta', titulo: 'dam y hm', texto: 'Casi no se usan, pero te ayudan a **no saltarte escalones**.', icono: 'fluent-emoji:footprints', color: 'violeta'},
      ],
    },
    '12': preguntaTempo({
      texto: 'Pregunta: ¿cuál es la más corta?',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '1 km · 900 m · 95 000 cm'}]}],
      pasos: [
        {expr: '1 km = 1000 m', desde: 'mil#2'},
        {expr: '900 m', desde: 'novecientos#2'},
        {expr: '95 000 cm = 950 m', desde: 'cincuenta'},
        {expr: '900 m < 950 m < 1000 m', desde: 'facil'},
      ],
    }),
    '13': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · A 6545 km de la Luna', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'orion', pose: 'explica'}, {en: 'comodo', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: 6 de abril de 2026.', en: 'tempo', hasta: 'orion'}],
      bloques: [
        portal(3, 'A 6545 km de la Luna', '2026'),
        {en: 'orion', tipo: 'foto', src: 'img:superficie-luna', titulo: 'Artemis II · 6 de abril de 2026'},
        {en: 'cercano', tipo: 'cifra', valor: '6545 km', texto: 'de la superficie de la Luna', fuente: 'NASA', icono: 'fluent-emoji:rocket'},
        {en: 'cuantos', tipo: 'operacion', pasos: [{expr: '6545 km × 1000 = 6 545 000 m', desde: 'millones'}]},
        {en: 'distancias', tipo: 'titulo', lineas: [{texto: 'Para distancias así:', color: 'blanco', tamano: 90}, {texto: 'KILÓMETROS', tamano: 150}]},
      ],
    },
    '14': {
      fondo: 'aula',
      elenco: [profe([{en: 'micrometro', pose: 'senala'}, {en: 'diminuto', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'BONUS', tamano: 160}, {texto: 'para curiosos', color: 'blanco', tamano: 100}]},
        {
          en: 'micrometro',
          tipo: 'operacion',
          pasos: [
            {expr: '1 µm = 1/1000 mm', desde: 'micrometro', nota: 'micrómetro'},
            {expr: 'Un pelo ≈ 70 µm', desde: 'setenta'},
            {expr: '1 nm = 1/1000 µm', desde: 'nanometro', nota: 'nanómetro'},
          ],
        },
        {en: 'microscopios', tipo: 'figura', icono: 'fluent-emoji:microscope', texto: 'Solo se ven con microscopios', tamano: 280},
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'listo', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: sube o baja la escalera.', en: 0.2, hasta: 'primera'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {en: 'primera', tipo: 'operacion', pasos: [{expr: '1500 m = ? km', desde: 'primera'}, {expr: '7 m = ? cm', desde: 'segunda'}, {expr: '12 cm = ? mm', desde: 'tercera'}]},
        {en: 'listo', tipo: 'operacion', pasos: [{expr: '1500 m = 1,5 km', desde: 'listo'}, {expr: '7 m = 700 cm', desde: 'setecientos'}, {expr: '12 cm = 120 mm', desde: 'ciento'}]},
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: '1 km = ?', opciones: ['1000 m', '100 m'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: '250 cm = ?', opciones: ['2,5 m', '25 m'], correcta: 0, respuesta: 'veinticinco+0.7'},
      {en: 'pregunta#3', pregunta: 'El prefijo «mili» significa…', opciones: ['La milésima parte', 'Mil veces'], correcta: 0, respuesta: 'veces+0.4', explica: '«Mil veces» es kilo'},
    ]),
    '17': resumen(['**Múltiplos**: dam, hm, km', '**Submúltiplos**: dm, cm, mm', 'Bajar **× 10** · subir **÷ 10**']),
    '18': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'img:carretera', texto: '2 km = 2000 m', tamano: 300},
      siguiente: '¿Qué es el kilogramo?',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '04', gancho: [{texto: '2000 metros = 2 km'}, {texto: '¿Quién tenía', color: 'blanco'}, {texto: 'razón? 🤔', color: 'cian'}]},
    {id: 'short-2', escena: '07', gancho: [{texto: 'La ESCALERA'}, {texto: 'del metro', color: 'blanco'}, {texto: 'en 40 segundos 🪜', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'MÚLTIPLOS Y', color: 'blanco', tamano: 100}, {texto: 'SUBMÚLTIPLOS', tamano: 120}, {texto: 'del metro · ¡fácil!', color: 'cian', tamano: 60}],
    personaje: 'tempo',
    expresion: 'feliz',
    pose: 'explica',
    figura: {icono: 'fluent-emoji:straight-ruler'},
    insignia: 'PARA NIÑOS',
  },
};
