import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-contar-si/manifest.json';
import m1 from '../../../public/edwin-o/funcion-contar-si/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-contar-si/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, ENC, escenaV, gancho, presentacion, reto, resumen, ROJO, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-contar-si/ficha.md (B2:E12; casillas = VERDADERO/FALSO) */
const EST: [string, number, string, boolean][] = [
  ['Ana', 85, 'Aprobado', true], ['Luis', 45, 'Reprobado', false], ['Marta', 60, 'Aprobado', true], ['Pedro', 59, 'Reprobado', true], ['Sofía', 92, 'Aprobado', true],
  ['Andrés', 78, 'Aprobado', false], ['Laura', 38, 'Reprobado', true], ['Diego', 81, 'Aprobado', true], ['Camila', 66, 'Aprobado', false], ['Ana', 52, 'Reprobado', true],
];
const caja = (b: boolean) => (b ? '☑' : '☐');
const HOJA = {archivo: 'Curso.xlsx', hoja: 'Seguimiento', primeraCol: 'B', columnas: 9, filas: 13, anchos: {B: 200, C: 110, D: 190, E: 130, F: 60, G: 40, H: 40, I: 260, J: 160}};
const curso = (o: {sinCasillas?: boolean} = {}) =>
  tabla('B2', [['Estudiante', 'Nota', 'Estado', ...(o.sinCasillas ? [] : ['Entregó'])], ...EST.map(([n, v, e, c]) => [n, v, e, ...(o.sinCasillas ? [] : [caja(c)])])], {derecha: [1], estilo: (f, c) => (f > 0 && c === 3 ? {alinear: 'center', tamano: 30} : undefined)});
const ind = (fila: number, etq: string, v: string | number, d: string, est: object = VERDE, hasta?: string) => [
  {ref: `I${fila}`, valor: etq, desde: d, negrita: true, ...(hasta ? {hasta} : {})},
  {ref: `J${fila}`, valor: v, desde: d, alinear: der, ...est, ...(hasta ? {hasta} : {})},
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-contar-si',
  id: 'EdwinO-ContarSi',
  manifest: manifest as Manifest,
  fondoBase: 'naranja',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Tres preguntas…', items: [
          {texto: '¿Cuántos aprobaron?', desde: 'aprobaron', icono: 'fluent-emoji:graduation-cap'},
          {texto: '¿Cuántos sacaron más de 80?', desde: 'ochenta', icono: 'fluent-emoji:star'},
          {texto: '¿Cuántas casillas marcadas?', desde: 'casillas', icono: 'fluent-emoji:check-box-with-check'},
        ]},
        {en: 'misma', tipo: 'hoja', hoja: {...HOJA, celdas: [...curso(), {ref: 'I2', valor: 'Tablero', desde: 0, ...ENC}, ...ind(3, 'Aprobados', 6, 'misma+0.3'), ...ind(4, 'Notas ≥ 80', 3, 'misma+0.6'), ...ind(5, 'Entregaron', '7 de 10 · 70 %', 'misma+0.9', AMARILLO)],
          globos: [{a: 'J5', texto: 'Se actualiza solo ⚡', desde: 'actualiza'}]}},
        {en: 'vemos', tipo: 'titulo', lineas: [{texto: 'CONTAR.SI', color: 'amarillo', tamano: 230}], sub: 'Cuenta lo que cumple una condición'},
      ],
    },
    '02': presentacion(6, 'CONTAR.SI', {titulo: 'Quédate hasta el final', texto: 'Cómo contar casillas de verificación, una de las novedades más útiles de Excel.', icono: 'fluent-emoji:check-box-with-check'}),
    '03': {
      fondo: 'verde',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:check-box-with-check', titulo: '2024 · Casillas en las celdas', texto: 'Antes: herramientas de programador y controles dibujados. Ahora: Insertar → Casilla.', fuente: 'Microsoft 365 (Exceljet, ICAEW)', color: 'azul'},
        {en: 'insertar', tipo: 'teclas', teclas: ['Insertar', 'Casilla'], texto: 'Selecciona el rango y listo'},
        {en: 'dentro', tipo: 'comparar', izq: {titulo: '☑ Marcada', icono: 'fluent-emoji:check-mark-button', items: [{texto: '= VERDADERO', desde: 'dentro+0.4'}]},
          der: {titulo: '☐ Sin marcar', icono: 'fluent-emoji:white-large-square', desde: 'falso', items: [{texto: '= FALSO', desde: 'falso'}]}},
        {en: 'significa', tipo: 'titulo', lineas: [{texto: 'Y eso se puede', color: 'blanco', tamano: 120}, {texto: 'CONTAR', color: 'amarillo', tamano: 240}]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:magnifying-glass-tilted-left', titulo: 'CONTAR.SI', texto: 'Cuenta las celdas que cumplen UNA condición.', color: 'azul'},
        {en: 'ejemplo', tipo: 'lista', titulo: 'Por ejemplo', items: [
          {texto: 'Cuántas dicen «Aprobado»', desde: 'aprobado', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Cuántas notas pasan de 80', desde: 'ochenta', icono: 'fluent-emoji:star'},
          {texto: 'Cuántos productos dicen «café»', desde: 'cafe', icono: 'fluent-emoji:hot-beverage'},
        ]},
        {en: 'poder', tipo: 'comparar', izq: {titulo: 'Filtro', icono: 'fluent-emoji:ice', items: [{texto: 'Resultado congelado', desde: 'congelado'}]},
          der: {titulo: 'CONTAR.SI', icono: 'fluent-emoji:high-voltage', desde: 'instante', items: [{texto: 'Cambia al instante', desde: 'instante'}]}},
        {en: 'tablero', capa: true, tipo: 'pildora', texto: 'La base de cualquier tablero de seguimiento 📊', abajo: true},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=CONTAR.SI(rango;criterio)', escribir: true, partes: [
          {texto: 'rango', nota: 'Dónde buscar', desde: 'primero'},
          {texto: 'criterio', nota: 'La condición: texto, número, comparación o celda', desde: 'segundo'},
        ]},
        {en: 'regla', capa: true, tipo: 'pildora', texto: 'Con operador: todo entre comillas → ">=80"', abajo: true},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: '¿Cuántos aprobaron?'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...curso({sinCasillas: true}).filter((c) => c.ref !== 'D4'), {ref: 'D4', valor: 'Reprobado', desde: 0, hasta: 'recupera+0.5'},
          {ref: 'D4', valor: 'Aprobado', desde: 'recupera+0.5', ...AMARILLO}, {ref: 'I2', valor: 'Indicador', desde: 0, ...ENC},
          ...ind(3, 'Aprobados', 6, 'seis', VERDE, 'siete'), ...ind(3, 'Aprobados', 7, 'siete')],
          escritura: [{celda: 'J3', texto: '=CONTAR.SI(D3:D12;"Aprobado")', desde: 'igual', duracion: 2.6, enter: 'seis'}],
          resaltes: [{rango: 'D3:D12', desde: 'igual', hasta: 'seis', color: '#3DD6C8'}],
          globos: [{a: 'J3', texto: 'aprobado = Aprobado', desde: 'mayusculas', hasta: 'recupera'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'Comparaciones'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...curso({sinCasillas: true}), {ref: 'I2', valor: 'Indicador', desde: 0, ...ENC}, ...ind(3, 'Notas ≥ 80', 3, 'tres'), ...ind(4, 'Notas < 60', 4, 'cuatro', ROJO)],
          escritura: [{celda: 'J3', texto: '=CONTAR.SI(C3:C12;">=80")', desde: 'criterio', duracion: 2, enter: 'tres'}, {celda: 'J4', texto: '=CONTAR.SI(C3:C12;"<60")', desde: 'cambio', duracion: 1.6, enter: 'cuatro'}],
          resaltes: [{rango: 'C3:C12', desde: 'notas', hasta: 'tres', color: '#3DD6C8'}],
          globos: [{a: 'J4', texto: 'Sin comillas: ni te deja escribirla', desde: 'quitas'}]}},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'El criterio en una celda'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...curso({sinCasillas: true}),
          {ref: 'I2', valor: 'Criterio (texto)', desde: 0, negrita: true}, {ref: 'J2', valor: 'Aprobado', desde: 0, ...AMARILLO},
          {ref: 'I3', valor: 'Criterio (nota)', desde: 0, negrita: true}, {ref: 'J3', valor: 80, desde: 0, hasta: 'cambio+0.4', alinear: der, ...AMARILLO}, {ref: 'J3', valor: 60, desde: 'cambio+0.4', alinear: der, ...AMARILLO},
          {ref: 'I5', valor: 'Aprobados', desde: 'facil', negrita: true}, {ref: 'J5', valor: 6, desde: 'facil+0.8', alinear: der, ...VERDE},
          {ref: 'I6', valor: 'Notas ≥ criterio', desde: 'comparacion', negrita: true}, {ref: 'J6', valor: 3, desde: 'numero', hasta: 'cambio+0.6', alinear: der, ...VERDE}, {ref: 'J6', valor: 6, desde: 'cambio+0.6', alinear: der, ...VERDE}],
          escritura: [{celda: 'J5', texto: '=CONTAR.SI(D3:D12;J2)', desde: 'facil', duracion: 0.8}, {celda: 'J6', texto: '=CONTAR.SI(C3:C12;">="&J3)', desde: 'comparacion', duracion: 2.4, enter: 'numero'}],
          resaltes: [{rango: 'J3', desde: 'cambio', color: '#E5197F'}],
          globos: [{a: 'J6', texto: '& une el operador con la celda', desde: 'ampersand#2'}, {a: 'J6', texto: '¡Cambió solo!', desde: 'solo'}]}},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'Comodines'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:granos-cafe', titulo: '¿Cuántos productos son de café?', lado: 'izq'},
        {en: 'asterisco', tipo: 'hoja', hoja: {archivo: 'Productos.xlsx', hoja: 'Lista', primeraCol: 'H', columnas: 4, anchos: {H: 330, I: 60, J: 260, K: 160},
          celdas: [...tabla('H2', [['Producto'], ['Café molido'], ['Té verde'], ['Café en grano'], ['Chocolate'], ['Café descafeinado'], ['Galletas']]),
            {ref: 'J3', valor: '"Café*"', desde: 'asterisco', negrita: true}, {ref: 'K3', valor: 3, desde: 'tres', alinear: der, ...VERDE},
            {ref: 'J4', valor: '"*café*"', desde: 'antes', negrita: true}, {ref: 'K4', valor: 3, desde: 'despues', alinear: der, ...VERDE}],
          resaltes: [{rango: 'H3', desde: 'tres', color: '#E5197F'}, {rango: 'H5', desde: 'tres', color: '#E5197F'}, {rango: 'H7', desde: 'tres', color: '#E5197F'}],
          globos: [{a: 'J3', texto: '* = cualquier texto', desde: 'significa'}, {a: 'J4', texto: '? = un solo carácter', desde: 'interrogacion'}]}},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'Casillas marcadas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...curso().filter((c) => c.ref !== 'E4'), {ref: 'E4', valor: '☐', desde: 0, hasta: 'marco+0.4', alinear: 'center', tamano: 30},
          {ref: 'E4', valor: '☑', desde: 'marco+0.4', alinear: 'center', tamano: 30, ...AMARILLO}, {ref: 'I2', valor: 'Indicador', desde: 0, ...ENC},
          ...ind(3, 'Entregaron', 7, 'siete', VERDE, 'marco+0.6'), ...ind(3, 'Entregaron', 8, 'marco+0.6'),
          ...ind(4, '% de entrega', '70%', 'setenta', AMARILLO, 'marco+0.6'), ...ind(4, '% de entrega', '80%', 'marco+0.6', AMARILLO)],
          escritura: [{celda: 'J3', texto: '=CONTAR.SI(E3:E12;VERDADERO)', desde: 'escribo', duracion: 2, enter: 'siete'}, {celda: 'J4', texto: '=J3/CONTARA(E3:E12)', desde: 'divido', duracion: 1.4, enter: 'setenta'}],
          resaltes: [{rango: 'E3:E12', desde: 'casillas', hasta: 'siete', color: '#3DD6C8'}]}},
      ],
    },
    '11': {
      paso: {n: 6, prefijo: 'EJEMPLO', texto: 'Contar lo que NO es'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...curso({sinCasillas: true}), {ref: 'I2', valor: 'Indicador', desde: 0, ...ENC}, ...ind(3, 'No aprobados', 4, 'cuatro', ROJO)],
          escritura: [{celda: 'J3', texto: '=CONTAR.SI(D3:D12;"<>Aprobado")', desde: 'distinto', duracion: 2.6, enter: 'cuatro'}],
          globos: [{a: 'J3', texto: '<> = distinto de', desde: 'mayor'}]}},
        {en: 'util', capa: true, tipo: 'pildora', texto: 'Lo que falta · lo no pagado · lo que no es de una región', abajo: true},
      ],
    },
    '12': {
      paso: {n: 7, prefijo: 'EJEMPLO', texto: 'Encontrar duplicados'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...curso({sinCasillas: true}), {ref: 'F2', valor: '¿Rep.?', desde: 'escribo', ...ENC},
          ...EST.map(([n], i) => ({ref: `F${i + 3}`, valor: n === 'Ana' ? 'VERDADERO' : 'FALSO', desde: `verdadero+${i * 0.08}`, tamano: 18, ...(n === 'Ana' ? AMARILLO : {})})),
          {ref: 'B3', valor: 'Ana', desde: 'rojo', ...ROJO}, {ref: 'B12', valor: 'Ana', desde: 'rojo', ...ROJO}],
          escritura: [{celda: 'F3', texto: '=CONTAR.SI($B$3:$B$12;B3)>1', desde: 'escribo', duracion: 3, enter: 'verdadero'}],
          globos: [{a: 'B12', texto: 'Repetida 🔴', desde: 'rojo'}]}},
      ],
    },
    '13': aporte('En mis talleres con docentes', 'Con tres o cuatro CONTAR.SI arman un tablero: aprobados, en riesgo y entregas pendientes.', [
      {en: 'tablero', tipo: 'foto', src: 'img:portapapeles', titulo: 'Seguimiento sin contar a mano', lado: 'der'},
      {en: 'reunion', tipo: 'titulo', lineas: [{texto: 'Reunión de padres:', color: 'blanco', tamano: 120}, {texto: 'NÚMEROS LISTOS', color: 'amarillo', tamano: 190}]},
    ]),
    '14': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'errores', titulo: '3 errores comunes', items: [
          {mal: '>80 sin comillas', bien: 'El operador va entre comillas: ">80"', desde: 'uno'},
          {mal: 'Esperar que distinga MAYÚSCULAS', bien: 'aprobado = Aprobado = APROBADO', desde: 'dos'},
          {mal: 'Espacios de más', bien: '«Aprobado » ya no coincide', desde: 'tres#2'},
        ]},
      ],
    },
    '15': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'CONTAR.SI.CONJUNTO'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Dos condiciones', formula: '=CONTAR.SI.CONJUNTO(D3:D12;"Aprobado";E3:E12;VERDADERO)', partes: [
          {texto: 'D3:D12;"Aprobado"', nota: 'Pareja 1: aprobaron', desde: 'parejas'},
          {texto: 'E3:E12;VERDADERO', nota: 'Pareja 2: entregaron', desde: 'entregaron'},
        ]},
        {en: 'logica', tipo: 'cifra', valor: '4', texto: 'aprobaron Y entregaron', color: 'verde'},
      ],
    },
    '16': reto('Ventas con la columna Región. ¿Cuántas son de la región escrita en G1? Pista: no lleva comillas.', {archivo: 'Reto.xlsx', columnas: 7, anchos: {A: 170, B: 170, C: 130, D: 60, E: 60, F: 60, G: 170},
      celdas: [...tabla('A1', [['Vendedor', 'Región', 'Monto'], ['Juan', 'Norte', 450], ['Ana', 'Sur', 300], ['Luis', 'Norte', 280], ['Ana', 'Centro', 190]], {derecha: [2]}), {ref: 'G1', valor: 'Norte', desde: 0, ...AMARILLO}, {ref: 'G2', valor: '?', desde: 0, ...AMARILLO}]}),
    '17': resumen(['Un rango y un criterio', 'Operadores entre comillas · celda con &', 'Casillas marcadas = VERDADERO']),
    '18': canalYTienda('verde'),
    '19': cierre('SUMAR.SI'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · CONTAR.SI', fondo: 'verde',
      escenas: {
        '01': gancho([{texto: '¿CUÁNTAS', color: 'blanco', tamano: 150}, {texto: 'MARCADAS?', color: 'amarillo', tamano: 170}], 'fluent-emoji:check-box-with-check'),
        '02': escenaV([
          {en: 0, tipo: 'teclas', teclas: ['Insertar', 'Casilla'], texto: 'Excel 365'},
          {en: 'dentro', tipo: 'comparar', arriba: {titulo: '☑ = VERDADERO', texto: 'Casilla marcada', icono: 'fluent-emoji:check-mark-button', color: 'verde'}, abajo: {titulo: '☐ = FALSO', texto: 'Sin marcar', icono: 'fluent-emoji:white-large-square', color: 'rojo', desde: 'falso'}},
          {en: 'escribe', tipo: 'hoja', archivo: 'Tareas.xlsx', anchos: [300, 260], filas: 13,
            celdas: [...tablaV('A1', [['Estudiante', 'Entregó'], ...EST.map(([n, , , c], i) => [`${n}${i === 9 ? ' (2)' : ''}`, i === 1 ? null : caja(c)])], {estilo: (f, c) => (f > 0 && c === 1 ? {alinear: 'center'} : undefined)}),
              {ref: 'B3', valor: '☐', hasta: 'marca+0.3', alinear: 'center'}, {ref: 'B3', valor: '☑', desde: 'marca+0.3', alinear: 'center', ...AMARILLO},
              {ref: 'A12', valor: 'Marcadas', negrita: true}, {ref: 'B12', valor: 7, desde: 'siete', hasta: 'marca+0.5', alinear: 'right', ...VERDE}, {ref: 'B12', valor: 8, desde: 'marca+0.5', alinear: 'right', ...VERDE},
              {ref: 'A13', valor: '% avance', negrita: true}, {ref: 'B13', valor: '70%', desde: 'setenta', hasta: 'marca+0.5', alinear: 'right', ...AMARILLO}, {ref: 'B13', valor: '80%', desde: 'marca+0.5', alinear: 'right', ...AMARILLO}],
            escritura: [{celda: 'B12', texto: '=CONTAR.SI(B2:B11;VERDADERO)', desde: 'escribe', duracion: 1.6, enter: 'siete'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · CONTAR.SI', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: '¿NOMBRES', color: 'blanco', tamano: 150}, {texto: 'REPETIDOS?', color: 'amarillo', tamano: 170}], 'fluent-emoji:detective'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'Detector de duplicados', formula: '=CONTAR.SI($A$2:$A$7;A2)>1', partes: [
            {texto: '$A$2:$A$7', nota: 'Toda la lista, con $', desde: 'dolar'},
            {texto: 'A2', nota: 'El nombre de esa fila', desde: 'fila'},
            {texto: '>1', nota: '¿Aparece más de una vez?', desde: 'mayor'},
          ]},
          {en: 'arrastra', tipo: 'hoja', archivo: 'Lista.xlsx', anchos: [300, 300], filas: 7,
            celdas: [...tablaV('A1', [['Nombre', '¿Repetido?'], ['Ana', 'VERDADERO'], ['Luis', 'FALSO'], ['Marta', 'FALSO'], ['Pedro', 'FALSO'], ['Sofía', 'FALSO'], ['Ana', 'VERDADERO']], {desde: 'arrastra', estilo: (f, c) => (c === 1 && f > 0 ? {tamano: 30} : undefined)}),
              {ref: 'A2', valor: 'Ana', desde: 'rojo', ...ROJO}, {ref: 'A7', valor: 'Ana', desde: 'rojo', ...ROJO}],
            notas: [{texto: 'Ana: 2 veces 🔴', desde: 'veces'}]},
        ]),
        '03': ctaV('verde'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'CUENTA', color: 'blanco', tamano: 140}, {texto: 'CASILLAS', color: 'amarillo', tamano: 170}, {texto: 'en 1 fórmula', color: 'turquesa', tamano: 110}],
    fondo: 'naranja',
    apoyoA: 'der',
    pildora: 'CONTAR.SI',
    insignia: '6 de 10',
    sticker: '☑ 7 de 10',
    marco: '#1E9E4A',
    formula: '=CONTAR.SI(E3:E12;VERDADERO)',
    filas: [['Nombre', 'Entregó'], ['Ana', '☑'], ['Luis', '☐'], ['Marcadas', 7]],
    resaltarFila: 3,
  },
};
