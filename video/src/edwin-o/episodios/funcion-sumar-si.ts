import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-sumar-si/manifest.json';
import m1 from '../../../public/edwin-o/funcion-sumar-si/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-sumar-si/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, ENC, escenaV, gancho, presentacion, resumen, ROJO, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-sumar-si/ficha.md (A2:C12) */
const VENTAS: [string, string, number][] = [
  ['Juan', 'Norte', 450], ['Ana', 'Sur', 300], ['Juan', 'Sur', 620], ['Luis', 'Norte', 280], ['Ana', 'Norte', 510],
  ['Juan', 'Centro', 330], ['Luis', 'Sur', 700], ['Ana', 'Centro', 190], ['Luis', 'Centro', 410], ['Juan', 'Norte', 260],
];
const HOJA = {archivo: 'Ventas.xlsx', hoja: 'Enero', columnas: 10, anchos: {A: 170, B: 150, C: 120, D: 30, E: 30, F: 170, G: 140, H: 120, I: 220, J: 150}};
const ventas = (estilo?: (f: number, c: number) => object | undefined) => tabla('A2', [['Vendedor', 'Región', 'Monto'], ...VENTAS], {derecha: [2], estilo});
const filaDe = (pred: (v: [string, string, number]) => boolean) => VENTAS.map((v, i) => (pred(v) ? i + 3 : 0)).filter(Boolean);
const marcar = (filas: number[], d: string, color = '#E5197F') => filas.map((f) => ({rango: `C${f}`, desde: d, color}));
const totales = (orden: [string, number, string, object?][], cab = 'Total') => [
  {ref: 'F2', valor: 'Vendedor', desde: 0, ...ENC}, {ref: 'G2', valor: cab, desde: 0, ...ENC},
  ...orden.flatMap(([n, v, d, est], i) => [{ref: `F${i + 3}`, valor: n, desde: 0}, {ref: `G${i + 3}`, valor: v, desde: d, alinear: der, ...(est ?? VERDE)}]),
];
const ind = (fila: number, etq: string, v: number | string, d: string, est: object = VERDE, hasta?: string) => [
  {ref: `I${fila}`, valor: etq, desde: d, negrita: true, ...(hasta ? {hasta} : {})}, {ref: `J${fila}`, valor: v, desde: d, alinear: der, ...est, ...(hasta ? {hasta} : {})},
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-sumar-si',
  id: 'EdwinO-SumarSi',
  manifest: manifest as Manifest,
  fondoBase: 'coral',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), ...totales([['Juan', 1660, 'arrastras'], ['Ana', 1000, 'arrastras+0.25'], ['Luis', 1390, 'arrastras+0.5']])],
          escritura: [{celda: 'G3', texto: '=SUMAR.SI($A$3:$A$12;F3;$C$3:$C$12)', desde: 'formula', duracion: 1.4, enter: 'arrastras'}],
          globos: [{a: 'G5', texto: 'Sin tablas dinámicas 😎', desde: 'listo'}]}},
        {en: 'aprendes', tipo: 'titulo', lineas: [{texto: 'SUMAR.SI', color: 'amarillo', tamano: 240}], sub: 'Suma solo lo que cumple una condición'},
      ],
    },
    '02': presentacion(7, 'SUMAR.SI', {titulo: 'Quédate hasta el final', texto: 'El error de los signos de dólar que desordena tu tabla de totales.', icono: 'fluent-emoji:dollar-banknote'}),
    '03': {
      fondo: 'azul',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:robot', titulo: 'Sept 2025 · Modo agente en Excel', texto: 'Copilot arma hojas completas a partir de una instrucción.', fuente: 'Microsoft / Computerworld, sep 2025', color: 'azul'},
        {en: 'calificacion', tipo: 'barras', titulo: 'SpreadsheetBench: tareas resueltas (%)', items: [{etiqueta: 'Modo agente', valor: 57.2}, {etiqueta: 'Personas', valor: 71.3}]},
        {en: 'equivoca', tipo: 'titulo', lineas: [{texto: 'La IA ayuda…', color: 'blanco', tamano: 130}, {texto: 'PERO SE EQUIVOCA', color: 'amarillo', tamano: 170}]},
        {en: 'entiendes', tipo: 'foto', src: 'img:equipo-oficina', titulo: '¿Sabrías ver el error?', texto: 'Si entiendes SUMAR.SI, sí.'},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:money-bag', titulo: 'SUMAR.SI', texto: 'Suma los valores de un rango, pero solo los que cumplen una condición.', color: 'verde'},
        {en: 'ejemplo', tipo: 'lista', titulo: 'Solo…', items: [
          {texto: 'las ventas de Juan', desde: 'juan', icono: 'fluent-emoji:person-standing'},
          {texto: 'las de la región Sur', desde: 'sur', icono: 'fluent-emoji:world-map'},
          {texto: 'las mayores a 500', desde: 'quinientos', icono: 'fluent-emoji:chart-increasing'},
        ]},
        {en: 'diferencia', tipo: 'comparar', izq: {titulo: 'CONTAR.SI', icono: 'fluent-emoji:abacus', items: [{texto: '¿Cuántas filas?', desde: 'diferencia+0.4'}]},
          der: {titulo: 'SUMAR.SI', icono: 'fluent-emoji:money-bag', desde: 'suman', items: [{texto: '¿Cuánto suman?', desde: 'suman'}]}},
        {en: 'oficina', tipo: 'foto', src: 'img:caja-registradora', titulo: 'Preguntas que empiezan con «¿cuánto?»', lado: 'der'},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=SUMAR.SI(rango;criterio;[rango_suma])', escribir: true, partes: [
          {texto: 'rango', nota: '1. Dónde revisar la condición', desde: 'primero'},
          {texto: 'criterio', nota: '2. Qué buscas', desde: 'segundo'},
          {texto: '[rango_suma]', nota: '3. Qué sumar (opcional)', desde: 'tercero'},
        ]},
        {en: 'opcional', capa: true, tipo: 'pildora', texto: 'Sin el tercero: suma el mismo rango', abajo: true},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'Las ventas de Juan'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), ...ind(3, 'Ventas de Juan', 1660, 'seiscientos')],
          escritura: [{celda: 'J3', texto: '=SUMAR.SI(A3:A12;"Juan";C3:C12)', desde: 'igual', duracion: 3, enter: 'seiscientos'}],
          resaltes: [{rango: 'A3:A12', desde: 'vendedores', hasta: 'montos', color: '#3DD6C8'}, ...marcar(filaDe((v) => v[0] === 'Juan'), 'cuatro')],
          zoom: [{a: 'J3', desde: 'seiscientos', escala: 1.3}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'Solo las ventas grandes'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), ...ind(3, 'Mayores a 500', 1830, 'resultado'), ...ind(4, 'Menores a 300', 730, 'setecientos#2', AMARILLO)],
          escritura: [{celda: 'J3', texto: '=SUMAR.SI(C3:C12;">500")', desde: 'argumentos', duracion: 2, enter: 'resultado'}, {celda: 'J4', texto: '=SUMAR.SI(C3:C12;"<300")', desde: 'pequenas', duracion: 1.4, enter: 'setecientos#2'}],
          resaltes: [...marcar(filaDe((v) => v[2] > 500), 'tres', '#1E9E4A'), ...marcar(filaDe((v) => v[2] < 300), 'pequenas', '#E5197F')]}},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'Elige la región'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), {ref: 'I2', valor: 'Región ▾', desde: 0, negrita: true}, {ref: 'J2', valor: 'Sur', desde: 'escribo', hasta: 'cambio+0.4', ...AMARILLO},
          {ref: 'J2', valor: 'Norte', desde: 'cambio+0.4', ...AMARILLO}, ...ind(3, 'Total región', 1620, 'vendio', VERDE, 'cambio+0.6'), ...ind(3, 'Total región', 1500, 'cambio+0.6')],
          escritura: [{celda: 'J3', texto: '=SUMAR.SI(B3:B12;J2;C3:C12)', desde: 'formula', duracion: 2.6, enter: 'vendio'}],
          resaltes: [{rango: 'J2', desde: 'celda#2', hasta: 'vendio', color: '#E5197F'}],
          globos: [{a: 'J2', texto: 'Lista desplegable ▾', desde: 'desplegable'}]}},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'Totales por vendedor'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), ...totales([['Juan', 1660, 'arrastro'], ['Ana', 1000, 'ana'], ['Luis', 1390, 'luis']]), {ref: 'F6', valor: 'Suma', desde: 'comprobar', negrita: true}, {ref: 'G6', valor: 4050, desde: 'cuatro#2', alinear: der, ...AMARILLO}],
          escritura: [{celda: 'G3', texto: '=SUMAR.SI($A$3:$A$12;F3;$C$3:$C$12)', desde: 'escribo#2', duracion: 2.6, enter: 'arrastro'}],
          globos: [{a: 'G3', texto: 'F4 → $A$3:$A$12', desde: 'fijo'}, {a: 'G6', texto: '= total de la columna ✅', desde: 'exactamente'}]}},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'Comodines'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), ...ind(3, 'Empiezan con J', 1660, 'seiscientos')],
          escritura: [{celda: 'J3', texto: '=SUMAR.SI(A3:A12;"J*";C3:C12)', desde: 'jota', duracion: 2, enter: 'seiscientos'}],
          globos: [{a: 'J3', texto: '* = cualquier texto', desde: 'asterisco'}]}},
        {en: 'imagina', capa: true, tipo: 'pildora', texto: '"*café*" → molido, en grano, descafeinado…', abajo: true},
      ],
    },
    '11': {
      paso: {n: 6, prefijo: 'EJEMPLO', texto: 'Todo menos Juan'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), ...ind(3, 'Todos menos Juan', 2390, 'resultado'), ...ind(4, 'Comprobación', '4.050 − 1.660', 'comprobar', AMARILLO)],
          escritura: [{celda: 'J3', texto: '=SUMAR.SI(A3:A12;"<>Juan";C3:C12)', desde: 'distinto', duracion: 2.4, enter: 'resultado'}]}},
      ],
    },
    '12': {
      paso: {n: 7, prefijo: 'EJEMPLO', texto: '% de cada vendedor'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), ...totales([['Juan', 1660, '0'], ['Ana', 1000, '0'], ['Luis', 1390, '0']]).map((c) => (c.desde === '0' ? {...c, desde: 0} : c)),
          {ref: 'H2', valor: '%', desde: 0, ...ENC}, {ref: 'H3', valor: '41%', desde: 'juan', alinear: der, ...AMARILLO}, {ref: 'H4', valor: '25%', desde: 'ana', alinear: der, ...AMARILLO}, {ref: 'H5', valor: '34%', desde: 'luis', alinear: der, ...AMARILLO}],
          escritura: [{celda: 'H3', texto: '=G3/SUMA($C$3:$C$12)', desde: 'divido', duracion: 2, enter: 'juan'}]}},
        {en: 'grafico', tipo: 'barras', titulo: 'Parte de cada vendedor (%)', items: [{etiqueta: 'Juan', valor: 41}, {etiqueta: 'Ana', valor: 25}, {etiqueta: 'Luis', valor: 34}]},
      ],
    },
    '13': aporte('Mis plantillas', 'Inventarios y controles de ventas: los resúmenes por categoría están hechos con SUMAR.SI.', [
      {en: 'programacion', tipo: 'foto', src: 'img:pantalla-datos', titulo: 'Sin programación complicada', lado: 'der'},
      {en: 'tableros', tipo: 'titulo', lineas: [{texto: 'Construye tus', color: 'blanco', tamano: 120}, {texto: 'PROPIOS TABLEROS', color: 'amarillo', tamano: 180}]},
    ], 'fluent-emoji:puzzle-piece'),
    '14': {
      fondo: 'azul',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...ventas(), ...totales([['Ana', 1000, 'primera'], ['Luis', 1390, 'siguientes'], ['Juan', 1210, 'siguientes+0.4', ROJO]]),
          {ref: 'G5', valor: 1660, desde: 'cuatro', alinear: der, ...VERDE}],
          escritura: [{celda: 'G3', texto: '=SUMAR.SI(A3:A12;F3;C3:C12)', desde: 0.3, duracion: 1.6, enter: 'primera'}],
          resaltes: [{rango: 'A5:A14', desde: 'bajan', hasta: 'cuatro', color: '#E5197F'}, {rango: 'C3', desde: 'siguientes+0.4', hasta: 'cuatro', color: '#E30613'}],
          globos: [{a: 'G5', texto: 'Juan: le falta la fila 3 ❌', desde: 'nota', hasta: 'cuatro'}, {a: 'G5', texto: 'Con $: 1.660 ✅', desde: 'cuatro'}]}},
      ],
    },
    '15': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'errores', titulo: 'Otros 3 errores', items: [
          {mal: 'Rangos de distinto tamaño', bien: 'Excel toma el primero como guía y no avisa', desde: 'uno'},
          {mal: 'Montos guardados como texto', bien: 'SUMAR.SI los ignora', desde: 'dos'},
          {mal: '«Juan » con espacio', bien: 'Ya no es Juan', desde: 'tres#2'},
        ]},
      ],
    },
    '16': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'SUMAR.SI.CONJUNTO'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Juan, solo en el Norte', formula: '=SUMAR.SI.CONJUNTO(C3:C12;A3:A12;"Juan";B3:B12;"Norte")', partes: [
          {texto: 'C3:C12', nota: 'Primero: lo que se suma', desde: 'orden'},
          {texto: 'A3:A12;"Juan"', nota: 'Condición 1', desde: 'parejas'},
          {texto: 'B3:B12;"Norte"', nota: 'Condición 2', desde: 'parejas+0.6'},
        ]},
        {en: 'resultado', tipo: 'cifra', valor: '710', texto: 'Juan en el Norte: 450 + 260', color: 'verde'},
      ],
    },
    '17': resumen(['Dónde mirar, qué buscar, qué sumar', 'Condición y suma en la misma columna: 2 argumentos', 'Antes de arrastrar: F4']),
    '18': canalYTienda('azul'),
    '19': cierre('BUSCARX'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · SUMAR.SI', fondo: 'coral',
      escenas: {
        '01': gancho([{texto: '10 VENTAS', color: 'blanco', tamano: 150}, {texto: 'MEZCLADAS', color: 'amarillo', tamano: 160}, {texto: '1 FÓRMULA', color: 'blanco', tamano: 130}], 'fluent-emoji:money-bag'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'Total por vendedor', formula: '=SUMAR.SI($A$2:$A$11;E2;$C$2:$C$11)', partes: [
            {texto: '$A$2:$A$11', nota: 'Columna de vendedores', desde: 'vendedores#2'},
            {texto: 'E2', nota: 'La celda con el nombre', desde: 'celda'},
            {texto: '$C$2:$C$11', nota: 'Columna de montos', desde: 'montos'},
          ]},
          {en: 'fija', tipo: 'teclas', teclas: ['F4'], texto: 'Fija los rangos: $'},
          {en: 'juan', tipo: 'hoja', archivo: 'Ventas.xlsx', primeraCol: 'E', anchos: [300, 280], filas: 5,
            celdas: [...tablaV('E1', [['Vendedor', 'Total'], ['Juan', null], ['Ana', null], ['Luis', null], ['Suma', null]]),
              {ref: 'F2', valor: 1660, desde: 'juan', alinear: 'right', ...VERDE}, {ref: 'F3', valor: 1000, desde: 'ana', alinear: 'right', ...VERDE},
              {ref: 'F4', valor: 1390, desde: 'luis', alinear: 'right', ...VERDE}, {ref: 'F5', valor: 4050, desde: 'cuatro#2', alinear: 'right', ...AMARILLO}],
            notas: [{texto: '= total de la columna ✅', desde: 'igual'}]},
        ]),
        '03': ctaV('azul'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · SUMAR.SI', fondo: 'azul',
      escenas: {
        '01': gancho([{texto: 'BIEN EN LA 1.ª', color: 'verde', tamano: 140}, {texto: 'MAL EN LA 3.ª', color: 'rojo', tamano: 150}], 'fluent-emoji:warning'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Sin $ al arrastrar', items: [
            {texto: 'Fila 1: A2:A11 ✅', desde: 'primera', icono: 'fluent-emoji:check-mark-button'},
            {texto: 'Fila 2: A3:A12 ⚠️', desde: 'segunda', icono: 'fluent-emoji:warning'},
            {texto: 'Fila 3: A4:A13 ❌', desde: 'tercera', icono: 'fluent-emoji:cross-mark'},
          ]},
          {en: 'doscientos', tipo: 'cifra', valor: '1.210', texto: 'Juan debería tener 1.660', color: 'rojo'},
          {en: 'antes', tipo: 'teclas', teclas: ['F4'], texto: '$A$2:$A$11'},
        ]),
        '03': ctaV('coral'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿CUÁNTO', color: 'blanco', tamano: 140}, {texto: 'VENDIÓ', color: 'amarillo', tamano: 170}, {texto: 'CADA UNO?', color: 'blanco', tamano: 130}],
    fondo: 'coral',
    pildora: 'SUMAR.SI',
    insignia: '7 de 10',
    sticker: 'Juan: 1.660 💰',
    marco: '#FFE500',
    formula: '=SUMAR.SI(A:A;"Juan";C:C)',
    filas: [['Vendedor', 'Total'], ['Juan', '1.660'], ['Ana', '1.000'], ['Luis', '1.390']],
    resaltarFila: 1,
  },
};
