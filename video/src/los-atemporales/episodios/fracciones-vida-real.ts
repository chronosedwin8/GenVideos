import type {Manifest} from '../../comun/tipos';
import type {BloqueA, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/fracciones-vida-real/manifest.json';
import {cierre, elencoMision, fr, portal, preguntaTempo, presentacion, profe, quiz} from './ayudas';

/* Las fracciones en la vida real · niños 3.º–6.º · cierre de la serie «Fracciones sin miedo». */
const contador = (n: number): BloqueA => ({en: 'contador', tipo: 'pildora', texto: `🧮 CONTADOR: ${n}`, capa: true, color: 'amarillo'});

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'fracciones-vida-real',
  id: 'Atemporales-FraccionesVidaReal',
  ninos: true,
  materia: 'Matemáticas · 3.º a 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'preocupado', pose: 'explica', cambios: [{en: 'tempo', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'quieto', cambios: [{en: 'tempo', pose: 'celebra'}, {en: 'cuantas', pose: 'senala'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Las fracciones no sirven para nada!', en: 'dice', hasta: 'tempo'},
        {quien: 'tempo', texto: 'Desafío aceptado. Bip.', en: 'tempo', hasta: 'cuantas'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:notebook', texto: '¿Para qué sirven?', tamano: 280},
        {en: 'desafio', tipo: 'titulo', lineas: [{texto: 'EL DESAFÍO', tamano: 150}, {texto: 'de Tempo', color: 'blanco', tamano: 110}], sub: 'Un día completo con Mateo'},
        {en: 'cuantas', tipo: 'figura', icono: 'fluent-emoji:thinking-face', texto: '¿Cuántas fracciones en un día?', tamano: 280},
      ],
    },
    '02': presentacion({
      l1: 'Las FRACCIONES',
      l2: 'en la VIDA REAL',
      tamano2: 120,
      materia: 'Matemáticas · 3.º a 6.º',
      extra: [
        {en: 'ultimo', tipo: 'titulo', lineas: [{texto: '¿Y esto', color: 'blanco', tamano: 110}, {texto: 'PARA QUÉ ME SIRVE?', tamano: 110}]},
        {en: 'contador', tipo: 'cifra', valor: '0', texto: 'fracciones encontradas', icono: 'fluent-emoji:abacus'},
      ],
    }),
    '03': {
      fondo: 'claro',
      elenco: [profe([{en: 'reloj', pose: 'senala'}, {en: 'vamos#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Partir, repartir', tamano: 120}, {texto: 'y medir', color: 'blanco', tamano: 120}]},
        {
          en: 'reloj',
          tipo: 'piezas',
          titulo: 'LOS LUGARES DE HOY',
          columnas: 3,
          items: [
            {icono: 'img:reloj-pared', texto: 'Reloj', desde: 'reloj'},
            {icono: 'fluent-emoji:cooking', texto: 'Cocina', desde: 'cocina'},
            {icono: 'fluent-emoji:money-bag', texto: 'Dinero', desde: 'dinero'},
            {icono: 'fluent-emoji:musical-notes', texto: 'Música', desde: 'musica'},
            {icono: 'fluent-emoji:soccer-ball', texto: 'Deportes', desde: 'deportes'},
            {icono: 'fluent-emoji:shopping-cart', texto: 'Mercado', desde: 'mercado'},
          ],
        },
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · El reloj', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'despierta', pose: 'explica'}, {en: 'contador', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'despierta'}],
      bloques: [
        portal(1, 'El reloj'),
        {en: 'despierta', tipo: 'foto', src: 'img:reloj-pared', titulo: '7:15 · siete y cuarto'},
        {en: 'hora', tipo: 'fracciones', items: [{forma: 'circulo', partes: 4, grupos: [{n: 1, desde: 'quince'}], etiqueta: '1/4 h = 15 min'}]},
        {en: 'media', tipo: 'fracciones', items: [fr('circulo', 4, 2, '1/2 h = 30 min')], nota: {texto: '7:30 · siete y media', desde: 'desayuna'}},
        {en: 'ocho', tipo: 'fracciones', items: [fr('circulo', 4, 3, '3/4 h = 45 min')], nota: {texto: '7:45 · un cuarto para las ocho', desde: 'colegio'}},
        contador(3),
      ],
    },
    '05': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · La cocina', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'receta', pose: 'explica'}, {en: 'contador', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, 'La cocina'),
        {
          en: 'receta',
          tipo: 'lista',
          titulo: 'RECETA DE AREPAS',
          items: [
            {texto: '**2 1/2** tazas de harina', desde: 'dos', icono: 'fluent-emoji:bread'},
            {texto: '**1/2** cucharadita de sal', desde: 'cucharadita', icono: 'fluent-emoji:salt'},
            {texto: '**1/4** de taza de queso', desde: 'queso', icono: 'fluent-emoji:cheese-wedge'},
          ],
        },
        {en: 'mitad', tipo: 'operacion', titulo: 'Media receta', pasos: [{expr: '1/2 × la receta', desde: 'multiplicar'}]},
        {en: 'tazas#2', tipo: 'foto', src: 'img:tazas-medidoras', titulo: 'Tazas medidoras', pie: 'Traen las fracciones dibujadas'},
        contador(6),
      ],
    },
    '06': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 3 · El dinero', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'mateo', pose: 'explica'}, {en: 'contador', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(3, 'El dinero'),
        {en: 'mateo', tipo: 'operacion', pasos: [{expr: '1/2 de $10.000 = $5.000', desde: 'cinco'}]},
        {
          en: 'tienda',
          tipo: 'operacion',
          titulo: '1/3 de descuento',
          pasos: [
            {expr: '1/3 de $6.000 = $2.000', desde: 'dos'},
            {expr: '$6.000 − $2.000 = $4.000', desde: 'paga'},
          ],
        },
        contador(8),
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'no', pose: 'senala'}, {en: 'estudiantes', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'no', expresion: 'sorpresa', pose: 'quieto'}, {en: 'usamos', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¿Me descuentan tres pesos?', en: 'penso', hasta: 'no'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Mateo leyó muy rápido', pasos: [{expr: '$6.000 − $3 = $5.997', desde: 'penso', color: 'rojo', nota: '✗'}]},
        {en: 'no', tipo: 'fracciones', items: [{forma: 'barra', partes: 3, grupos: [{n: 1, color: 'rojo'}], etiqueta: '1/3 de $6.000 = $2.000'}], nota: {texto: 'Una de tres partes iguales del precio', desde: 'partes'}},
        {en: 'estudiantes', tipo: 'figura', icono: 'img:reloj-pared', texto: '«Las dos y cuarto»', tamano: 280},
        {en: 'usamos', tipo: 'titulo', lineas: [{texto: 'Las usamos tanto que', color: 'blanco', tamano: 90}, {texto: 'NI NOS DAMOS CUENTA', tamano: 110}]},
      ],
    },
    '08': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 4 · La música', en: 'mision'},
      elenco: elencoMision('sofi', [{en: 'redonda', pose: 'explica'}, {en: 'contador', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(4, 'La música'),
        {en: 'partituras', tipo: 'foto', src: 'img:partitura', titulo: 'Las notas son fracciones'},
        {
          en: 'redonda',
          tipo: 'operacion',
          titulo: 'Figuras musicales',
          pasos: [
            {expr: 'Redonda = 1', desde: 'redonda'},
            {expr: 'Blanca = 1/2', desde: 'blanca'},
            {expr: 'Negra = 1/4', desde: 'negra'},
            {expr: 'Corchea = 1/8', desde: 'corchea'},
          ],
        },
        {en: 'dos', tipo: 'fracciones', items: [fr('barra', 2, 2, '2 blancas = 1 redonda'), fr('barra', 4, 4, '4 negras = 1 redonda', {desde: 'negras', op: '·'})]},
        contador(12),
      ],
    },
    '09': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 5 · El fútbol', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'partido', pose: 'explica'}, {en: 'contador', expresion: 'feliz', pose: 'celebra'}], [{en: 0.3, pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: final del Mundial 2026.', en: 0.3, hasta: 'partido'}],
      bloques: [
        portal(5, 'El fútbol', '2026'),
        {en: 'final', tipo: 'foto', src: 'img:estadio-futbol', titulo: 'Final del Mundial 2026'},
        {en: 'partido', tipo: 'fracciones', items: [{forma: 'circulo', partes: 2, grupos: [{n: 1}, {n: 1, color: 'turquesa'}], etiqueta: '2 tiempos = 2 mitades'}]},
        {en: 'prorroga', tipo: 'tarjeta', titulo: 'PRÓRROGA', texto: '**1/2 hora** más. ¡España ganó el título!', icono: 'fluent-emoji:trophy', color: 'naranja'},
        contador(14),
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 6 · El mercado', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'colombia', pose: 'explica'}, {en: 'contador', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(6, 'El mercado'),
        {en: 'abuela', tipo: 'foto', src: 'img:mercado-frutas', titulo: 'De compras con la abuela'},
        {en: 'colombia', tipo: 'operacion', pasos: [{expr: '1 libra = 500 g = 1/2 kg', desde: 'quinientos'}, {expr: '1/2 libra = 250 g = 1/4 kg', desde: 'doscientos'}]},
        {en: 'julio', tipo: 'tarjeta', titulo: 'SIC · JULIO 2026', texto: 'Compra en **gramos y kilos** para comparar mejor los precios.', icono: 'fluent-emoji:balance-scale', color: 'turquesa'},
        contador(16),
      ],
    },
    '11': preguntaTempo({
      texto: 'Esta es para ti. Bip.',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '3/4 h = ? min'}, {expr: '3 libras = ? g'}]}],
      pasos: [
        {expr: '3/4 h = 3 × 15 = 45 min', desde: 'listo'},
        {expr: '3 libras = 3 × 500 = 1500 g', desde: 'quinientos', nota: 'kilo y medio'},
      ],
    }),
    '12': {
      fondo: 'claro',
      elenco: [profe([{en: 'contador', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'piezas',
          titulo: 'MÁS LUGARES SECRETOS',
          columnas: 5,
          items: [
            {icono: 'fluent-emoji:battery', texto: 'Batería 3/4', desde: 'bateria'},
            {icono: 'fluent-emoji:pizza', texto: '1/6 de pizza', desde: 'pizza'},
            {icono: 'fluent-emoji:soccer-ball', texto: 'Álbum: 1/2', desde: 'album'},
            {icono: 'fluent-emoji:cup-with-straw', texto: 'Medio lleno', desde: 'vaso'},
            {icono: 'fluent-emoji:world-map', texto: 'Mapas', desde: 'mapas'},
          ],
        },
        contador(21),
      ],
    },
    '13': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 7 · El recreo', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'parten', pose: 'explica'}, {en: 'secreto', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(7, 'El recreo'),
        {en: 'empanadas', tipo: 'foto', src: 'img:empanadas', titulo: '3 empanadas para 4 niños'},
        {
          en: 'parten',
          tipo: 'fracciones',
          items: [{forma: 'circulo', partes: 4, figuras: 3, grupos: [{n: 3, color: 'amarillo'}, {n: 3, color: 'turquesa'}, {n: 3, color: 'naranja'}, {n: 3, color: 'violeta'}], etiqueta: 'A cada niño: 3/4'}],
        },
        {en: 'divididas', tipo: 'operacion', pasos: [{expr: '3 ÷ 4 = 3/4', desde: 'divididas'}]},
        {en: 'secreto', tipo: 'tarjeta', titulo: 'UN SECRETO', texto: 'Una fracción **también es una división**.', icono: 'fluent-emoji:key', color: 'violeta'},
        contador(22),
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'tu', pose: 'senala'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra'},
      ],
      globos: [{quien: 'mateo', texto: 'Está bien… sí sirven.', en: 'recoge', hasta: 'tu'}],
      bloques: [
        {en: 0, tipo: 'cifra', valor: 'Más de 20', texto: 'fracciones en un solo día', icono: 'fluent-emoji:trophy'},
        {en: 'tu', tipo: 'titulo', lineas: [{texto: '¿Y TÚ?', tamano: 170}], sub: '¿Cuántas usas en un día?'},
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'ganas', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'feliz', pose: 'explica'},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: caza fracciones por un día.', en: 0.2, hasta: 'tabla'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}, {texto: 'Diario de fracciones', color: 'blanco', tamano: 90}]},
        {
          en: 'tabla',
          tipo: 'lista',
          titulo: 'TU TABLA',
          items: [
            {texto: '**Hora**: 7:30', desde: 'hora', icono: 'fluent-emoji:alarm-clock'},
            {texto: '**Lugar**: la casa', desde: 'lugar', icono: 'fluent-emoji:house'},
            {texto: '**Fracción**: media hora', desde: 'fraccion', icono: 'fluent-emoji:pie'},
          ],
        },
        {en: 'ganas', tipo: 'titulo', lineas: [{texto: '¿Le ganas a', color: 'blanco', tamano: 110}, {texto: 'MATEO?', tamano: 170}]},
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: 'Un cuarto de hora son…', opciones: ['15 minutos', '25 minutos'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: 'En música, una negra dura…', opciones: ['1/4 de redonda', '1/2 de redonda'], correcta: 0, respuesta: 'redonda#2+0.4'},
      {en: 'pregunta#3', pregunta: 'En Colombia, media libra son…', opciones: ['250 gramos', '500 gramos'], correcta: 0, respuesta: 'quinientos+0.4', explica: 'La libra entera son 500 g'},
    ]),
    '17': {
      fondo: 'aula',
      elenco: [profe([{en: 'hoy', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          titulo: 'LA SERIE COMPLETA',
          numerada: true,
          items: [
            {texto: 'Dibujar fracciones', desde: 'dibujar'},
            {texto: 'Sumar homogéneas', desde: 'homogeneas'},
            {texto: 'Sumar heterogéneas', desde: 'heterogeneas'},
            {texto: 'Multiplicar', desde: 'multiplicarlas'},
            {texto: 'Dividir', desde: 'dividirlas'},
            {texto: 'Números mixtos', desde: 'mixtos'},
            {texto: 'Decimales', desde: 'decimales'},
            {texto: '¡La vida real!', desde: 'vida'},
          ],
        },
      ],
    },
    '18': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'fluent-emoji:pizza', texto: 'Mateo le enseña a su abuela', tamano: 300},
      siguiente: '¿Cuáles son las unidades de medida más usadas?',
      nino: 'mateo',
    }),
  },
  shorts: [
    {id: 'short-1', escena: '04', gancho: [{texto: 'Usas fracciones'}, {texto: 'antes del desayuno', color: 'blanco'}, {texto: '⏰ ¡y no lo sabías!', color: 'cian'}]},
    {id: 'short-2', escena: '08', gancho: [{texto: 'Las notas musicales'}, {texto: 'son FRACCIONES', color: 'blanco'}, {texto: '🎵', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '¿PARA QUÉ SIRVEN', color: 'blanco', tamano: 90}, {texto: 'LAS FRACCIONES?', tamano: 102}, {texto: '7 usos en la vida real', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:pizza'},
    insignia: 'PARA NIÑOS',
  },
};
