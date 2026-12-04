import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/numero-pi/manifest.json';
import m1 from '../../../public/los-atemporales/numero-pi/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/numero-pi/short-2/manifest.json';
import {cierre9, historia9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Qué es π y por qué nunca termina? · bachillerato 8.º–10.º. Publica el 10 de marzo, antes del Día de π. */
const MATERIA = 'Matemáticas · 8.º a 10.º';

/** Círculo con radio, diámetro y circunferencia. */
const circulo = (o: {radio?: string; diametro?: string; borde?: string} = {}): ElementoDiagrama[] => [
  {e: 'circulo', c: [500, 300], r: 230, color: 'amarillo', grosor: 6, desde: o.borde},
  {e: 'circulo', c: [500, 300], r: 8, color: 'blanco', relleno: true},
  {e: 'linea', de: [500, 300], a: [663, 137], color: 'cian', grosor: 5, desde: o.radio},
  {e: 'texto', en: [620, 250], texto: 'radio', color: 'cian', desde: o.radio},
  {e: 'linea', de: [270, 300], a: [730, 300], color: 'verde', grosor: 5, desde: o.diametro},
  {e: 'texto', en: [400, 345], texto: 'diámetro', color: 'verde', desde: o.diametro},
  {e: 'texto', en: [500, 580], texto: 'circunferencia (el borde)', color: 'amarillo', desde: o.borde},
];

/** Polígonos de Arquímedes: hexágono inscrito y circunscrito. */
const poligono = (r: number, n: number): [number, number][] => Array.from({length: n}, (_, i) => [500 + r * Math.cos((2 * Math.PI * i) / n), 300 + r * Math.sin((2 * Math.PI * i) / n)] as [number, number]);

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'numero-pi',
  id: 'Atemporales-Pi',
  ninos: false,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [],
      bloques: [
        {en: 0, tipo: 'piezas', columnas: 4, items: [
          {texto: 'Moneda', desde: 'moneda', icono: 'fluent-emoji:coin'},
          {texto: 'Tapa', desde: 'tapa', icono: 'fluent-emoji:yo-yo'},
          {texto: 'Rueda', desde: 'rueda', icono: 'fluent-emoji:bicycle'},
          {texto: 'La Tierra', desde: 'tierra', icono: 'fluent-emoji:globe-showing-americas'},
        ]},
        {en: 'divídelo', tipo: 'titulo', lineas: [{texto: '3,14159…', tamano: 190}, {texto: 'y nunca termina', color: 'blanco', tamano: 80}]},
        {en: 'llama', tipo: 'titulo', lineas: [{texto: 'π', tamano: 380}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Qué es π y por qué',
      l2: 'NUNCA TERMINA?',
      materia: MATERIA,
      tamano2: 120,
      extra: [{en: 'catorce', tipo: 'pildora', texto: '14 de marzo: Día de π y Día Internacional de las Matemáticas', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'hormigas', pose: 'senala'}, {en: 'eso', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'El vocabulario', elementos: circulo({radio: 'radio', diametro: 'diametro', borde: 'circunferencia'})},
        {en: 'hormigas', tipo: 'comparar', izq: {titulo: 'HORMIGA 1', icono: 'fluent-emoji:ant', color: 'amarillo', items: [{texto: 'da la vuelta entera', desde: 'borde#2'}]}, der: {titulo: 'HORMIGA 2', icono: 'fluent-emoji:ant', color: 'verde', desde: 'cruza', items: [{texto: 'cruza por el centro', desde: 'cruza'}]}},
        {en: 'eso', tipo: 'operacion', pasos: [{expr: 'π = circunferencia ÷ diámetro', desde: 'eso', color: 'amarillo'}]},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe9([{en: 'pedacito', expresion: 'sorpresa', pose: 'senala'}, {en: 'constante', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'El diámetro sobre el borde', columnas: 4, items: [
          {texto: '1 vez', desde: 'vez', icono: 'fluent-emoji:straight-ruler'},
          {texto: '2 veces', desde: 'dos', icono: 'fluent-emoji:straight-ruler'},
          {texto: '3 veces', desde: 'tres', icono: 'fluent-emoji:straight-ruler'},
          {texto: '+ 0,14159…', desde: 'sobra', icono: 'fluent-emoji:pinching-hand'},
        ]},
        {en: 'multiplicas', tipo: 'operacion', pasos: [{expr: 'C = π · d', desde: 'multiplicas'}, {expr: 'C = 2 · π · r', desde: 'radio'}]},
        {en: 'constante', tipo: 'tarjeta', titulo: 'CONSTANTE', texto: 'Un número que **no cambia nunca**: por eso tiene su propia letra griega.', icono: 'fluent-emoji:pushpin', color: 'violeta'},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'acomodamos', pose: 'senala'}, {en: 'calculo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Porciones de pizza', elementos: [
          ...Array.from({length: 8}, (_, i) => ({e: 'poli', cerrado: true, puntos: i % 2 === 0 ? [[120 + i * 50, 450], [170 + i * 50, 200], [220 + i * 50, 450]] : [[120 + i * 50, 200], [170 + i * 50, 450], [220 + i * 50, 200]], color: 'amarillo', grosor: 4, relleno: true, desde: 'acomodamos'} as ElementoDiagrama)),
          {e: 'cota', de: [620, 450], a: [620, 200], texto: 'r', separa: 0, desde: 'altura'},
          {e: 'cota', de: [120, 520], a: [570, 520], texto: 'π · r', separa: 0, desde: 'base'},
        ]},
        {en: 'base#2', tipo: 'operacion', pasos: [{expr: 'Área = π · r · r', desde: 'base#2'}, {expr: 'Área = π · r²', desde: 'cuadrado', color: 'amarillo'}]},
        {en: 'calculo', tipo: 'pildora', texto: 'Cortar en pedacitos cada vez más pequeños: el comienzo del cálculo', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [profe9([{en: 'loco', expresion: 'feliz', pose: 'explica'}, {en: 'raiz', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'IRRACIONAL', texto: 'No se puede escribir como **una fracción** de dos enteros.', icono: 'fluent-emoji:infinity', color: 'violeta'},
        {en: 'racionales', tipo: 'comparar', izq: {titulo: 'RACIONALES', icono: 'fluent-emoji:repeat-button', color: 'turquesa', items: [{texto: '1/2 = 0,5', desde: 'medio'}, {texto: '1/3 = 0,333…', desde: 'tercio#2'}]}, der: {titulo: 'IRRACIONALES', icono: 'fluent-emoji:shuffle-tracks-button', color: 'naranja', desde: 'irracionales', items: [{texto: '√2 = 1,41421…', desde: 'raiz'}, {texto: 'π = 3,14159…', desde: 'pi'}]}},
        {en: 'final', tipo: 'pildora', texto: 'Infinitos decimales y sin patrón que se repita', color: 'amarillo'},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'primero', pose: 'senala'}, {en: 'baldes', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'ERRORES TÍPICOS', items: [
          {texto: '✗ «π es 3,14»: es un **redondeo**', desde: 'primero', color: 'rojo'},
          {texto: '✗ «π es 22/7»: es una **fracción**', desde: 'segundo', color: 'rojo'},
          {texto: '✗ «decimales infinitos = irracional»: 1/3 es racional', desde: 'tercero', color: 'rojo'},
        ]},
        {en: 'baldes', tipo: 'figura', icono: 'fluent-emoji:bucket', texto: 'Tapas, platos y baldes con una cuerda', sub: 'todos: un poquito más de 3', tamano: 260},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Mide π con una cuerda', en: 0.2},
      elenco: [profe9([{en: 'divide', pose: 'senala'}, {en: 'manos', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'lista', numerada: true, items: [
          {texto: 'Rodea el objeto con una **cuerda**', desde: 'rodea', icono: 'fluent-emoji:thread'},
          {texto: 'Mide la cuerda: **circunferencia**', desde: 'estira', icono: 'fluent-emoji:straight-ruler'},
          {texto: 'Mide el **diámetro**', desde: 'diametro', icono: 'fluent-emoji:triangular-ruler'},
          {texto: 'Divide y saca el **promedio**', desde: 'divide', icono: 'fluent-emoji:abacus'},
        ]},
        {en: 'ocho', tipo: 'operacion', pasos: [{expr: '26,7 cm ÷ 8,5 cm', desde: 'ocho'}, {expr: '≈ 3,14', desde: 'tres', color: 'amarillo'}]},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'nasa', pose: 'senala'}, {en: 'curiosidad', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'barras', titulo: '¿Cuántos decimales se usan?', sufijo: ' decimales', items: [
          {texto: 'En la escuela', valor: 2, color: 'turquesa', desde: 'escuela'},
          {texto: 'NASA (naves a otros planetas)', valor: 15, color: 'amarillo', desde: 'nasa'},
          {texto: 'Todo el universo observable', valor: 40, color: 'violeta', desde: 'cuarenta'},
        ]},
        {en: 'dedo', tipo: 'pildora', texto: 'Con 15: error menor que un dedo en miles de millones de km', color: 'amarillo', capa: true},
        {en: 'curiosidad', tipo: 'foto', src: 'img:centro-datos', titulo: '¿Más? Por curiosidad, por récord y para probar computadores'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '300 billones', texto: 'de cifras de π: récord Guinness, abril de 2025 (Linus Media Group y KIOXIA)', icono: 'fluent-emoji:trophy'},
        {en: 'espanol', tipo: 'pildora', texto: 'En español: 1 billón = un millón de millones', color: 'amarillo', capa: true},
        {en: 'doscientos', tipo: 'barras', titulo: 'La carrera de 2025', sufijo: ' billones', items: [{texto: 'Abril', valor: 300, color: 'turquesa'}, {texto: 'Finales de año', valor: 314, color: 'amarillo', desde: 'finales'}]},
        {en: 'vueltas', tipo: 'figura', icono: 'fluent-emoji:globe-showing-americas', texto: 'En fila: miles de vueltas a la Tierra', sub: 'y ni un final ni un patrón', tamano: 240},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Arquímedes', sub: 'Siracusa, siglo III a. C.', pelo: 'calvo', barba: 'larga', ropa: 'tunica', colorRopa: '#E8E0C8', accesorio: 'rollo'},
      anio: '−250',
      sub: 'Atrapar el círculo',
      globos: [{quien: 'invitado', texto: '⬡ < ◯ < ⬡', en: 'idea', hasta: 'duplico'}],
      bloques: [
        {en: 'dibujo', tipo: 'diagrama', titulo: 'Polígonos dentro y fuera', elementos: [
          {e: 'circulo', c: [500, 300], r: 200, color: 'amarillo', grosor: 5},
          {e: 'poli', cerrado: true, puntos: poligono(200, 6), color: 'cian', grosor: 4, desde: 'dentro'},
          {e: 'poli', cerrado: true, puntos: poligono(231, 6), color: 'naranja', grosor: 4, desde: 'fuera'},
          {e: 'poli', cerrado: true, puntos: poligono(200, 24), color: 'verde', grosor: 3, desde: 'duplico'},
        ]},
        {en: 'noventa', tipo: 'operacion', titulo: '96 lados', pasos: [{expr: '3,1408 < π < 3,1429', desde: 'demostro', color: 'amarillo'}]},
        {en: 'lambert', tipo: 'tarjeta', titulo: 'JOHANN LAMBERT · 1761', texto: 'Demostró que π es **irracional**. El símbolo π se usa desde **1706**.', icono: 'fluent-emoji:scroll', color: 'violeta'},
      ],
    }),
    '12': reto9({
      pregunta: 'Una rueda de bicicleta mide 70 cm de diámetro. ¿Cuánto avanza en una vuelta?',
      opciones: ['≈ 2,2 m', '1,4 m', '3,8 m'],
      correcta: 0,
      en: 'reto',
      respuesta: 'respuesta',
      explica: 'Avanza su circunferencia: 0,7 m · π ≈ 2,2 m. La B multiplicó por 2.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), tempo9('der')],
      despues: [
        {en: 'extra', tipo: 'pildora', texto: 'Extra: ¿cuántas vueltas en 1 km? (más de 400)', color: 'amarillo'},
        {en: 'comentarios', tipo: 'pildora', texto: '💬 Escribe tu procedimiento en los comentarios', color: 'amarillo', abajo: true},
      ],
    }),
    '13': cierre9({
      ideas: ['π = circunferencia ÷ diámetro', 'C = π · d · Área = π · r²', 'Irracional: decimales sin fin ni patrón'],
      siguiente: 'Eratóstenes: cómo medir la Tierra con una sombra',
      ninos: false,
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: 'π', tamano: 340}, {texto: '¿cuántos decimales usa la NASA?', color: 'blanco', tamano: 64}]}],
      idea: [
        {en: 0, tipo: 'cifra', valor: '15', texto: 'decimales: error menor que un dedo', icono: 'fluent-emoji:rocket'},
        {en: 'cuarenta', tipo: 'cifra', valor: '40', texto: 'decimales: todo el universo, error menor que un átomo', icono: 'fluent-emoji:milky-way'},
        {en: 'trescientos', tipo: 'cifra', valor: '300 billones', texto: 'de cifras calculadas en 2025', icono: 'fluent-emoji:trophy'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'figura', icono: 'fluent-emoji:thread', texto: 'Una cuerda y una tapa', tamano: 340}],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: circulo({diametro: 'diametro', borde: 'rodea'})},
        {en: 'divide', tipo: 'operacion', pasos: [{expr: '26,7 ÷ 8,5', desde: 'divide'}, {expr: '≈ 3,14 = π', desde: 'casi', color: 'amarillo'}]},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'π NUNCA', tamano: 130}, {texto: 'TERMINA', color: 'blanco', tamano: 130}, {texto: '¿por qué?', color: 'cian', tamano: 56}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:pie'},
  },
};
