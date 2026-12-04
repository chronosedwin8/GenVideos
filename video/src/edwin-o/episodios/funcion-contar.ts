import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-contar/manifest.json';
import m1 from '../../../public/edwin-o/funcion-contar/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-contar/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, escenaV, gancho, presentacion, reto, resumen, ROJO, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-contar/ficha.md */
const VALORES: (string | number | null)[] = [150, null, 230, 'Pendiente', 90, 310, 'N/A', 120, null, 75];
const PEDIDOS = {archivo: 'Pedidos.xlsx', hoja: 'Valores', columnas: 4, anchos: {A: 220, B: 220, C: 200, D: 160}};
const pedidos = () => tabla('A2', [['Pedido', 'Valor'], ...VALORES.map((v, i) => [`P-${String(i + 1).padStart(2, '0')}`, v])], {derecha: [1]});
const INV = {archivo: 'Inventario.xlsx', hoja: 'Stock', columnas: 4, anchos: {A: 220, B: 200, C: 200, D: 160}};
const inventario = (arreglado: boolean | string = false) => [
  ...tabla('A1', [['Código', 'Cantidad'], ['A1', 250], ['A2', null], ['A3', 320], ['A4', null], ['A5', 140]], {derecha: [1]}),
  ...(arreglado === true
    ? [{ref: 'B3', valor: 180, desde: 0, alinear: der}, {ref: 'B5', valor: 95, desde: 0, alinear: der}]
    : [{ref: 'B3', valor: '180', desde: 0, alinear: 'left' as const, ...AMARILLO, hasta: arreglado || undefined}, {ref: 'B5', valor: '95', desde: 0, alinear: 'left' as const, ...AMARILLO, hasta: arreglado || undefined},
       ...(arreglado ? [{ref: 'B3', valor: 180, desde: arreglado, alinear: der, ...VERDE}, {ref: 'B5', valor: 95, desde: arreglado, alinear: der, ...VERDE}] : [])]),
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-contar',
  id: 'EdwinO-Contar',
  manifest: manifest as Manifest,
  fondoBase: 'morado',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INV, celdas: [...inventario(), {ref: 'A7', valor: 'CONTAR', desde: 0, negrita: true}, {ref: 'B7', valor: 3, desde: 'tres', alinear: der, ...ROJO}],
          zoom: [{a: 'B7', desde: 'tres', escala: 1.5}, {a: 'B4', desde: 'pista', escala: 1.4}],
          globos: [{a: 'B7', texto: '¿Solo 3? 🤔', desde: 'tres'}, {a: 'B5', texto: 'Disfrazados de texto 🕵️', desde: 'disfrazados'}]}},
      ],
    },
    '02': presentacion(3, 'CONTAR', {titulo: 'Quédate hasta el final', texto: 'Un detalle de la barra de estado que te ahorra fórmulas.', icono: 'fluent-emoji:light-bulb'}),
    '03': {
      fondo: 'turquesa',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:trophy', titulo: 'Microsoft Excel World Championship 2025', texto: 'Las Vegas, diciembre de 2025. Campeón: Diarmuid Early (Irlanda).', fuente: 'Microsoft Excel Blog y TechRadar, dic 2025', color: 'azul'},
        {en: 'vencio', tipo: 'cifra', valor: '3 títulos', texto: 'seguidos tenía Andrew Ngai, el rival en la final'},
        {en: 'competidores', tipo: 'foto', src: 'img:pantalla-datos', titulo: 'Casos llenos de datos', texto: 'contra el reloj'},
        {en: 'cuantos', tipo: 'titulo', lineas: [{texto: '¿Cuántos datos', color: 'blanco', tamano: 130}, {texto: 'VÁLIDOS TENGO?', color: 'amarillo', tamano: 190}]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:abacus', titulo: 'CONTAR', texto: 'Cuenta cuántas celdas de un rango tienen NÚMEROS.', color: 'azul'},
        {en: 'vacias', tipo: 'cuadricula', titulo: '¿Qué cuenta?', items: [
          {icono: 'fluent-emoji:check-mark-button', texto: 'Números', desde: 'vacias'},
          {icono: 'fluent-emoji:cross-mark', texto: 'Celdas vacías', desde: 'vacias+0.3'},
          {icono: 'fluent-emoji:cross-mark', texto: 'Textos', desde: 'textos'},
          {icono: 'fluent-emoji:check-mark-button', texto: 'Fechas y horas', desde: 'fechas'},
        ]},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=CONTAR(valor1;[valor2];…)', escribir: true, partes: [
          {texto: 'valor1', nota: 'El rango', desde: 'rango'},
          {texto: '[valor2]', nota: 'Más rangos (opcional)', desde: 'varios'},
        ]},
        {en: 'siempre', capa: true, tipo: 'pildora', texto: 'CONTAR siempre busca números 🔢', abajo: true},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'Pedidos incompletos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PEDIDOS, filas: 14, celdas: [...pedidos(), {ref: 'A13', valor: 'Con valor', desde: 'igual', negrita: true}, {ref: 'B13', valor: 6, desde: 'resultado', alinear: der, ...VERDE}],
          escritura: [{celda: 'B13', texto: '=CONTAR(B3:B12)', desde: 'igual', duracion: 1.6, enter: 'resultado'}],
          resaltes: [{rango: 'B4', desde: 'vacias', hasta: 'igual', color: '#3DD6C8'}, {rango: 'B11', desde: 'vacias', hasta: 'igual', color: '#3DD6C8'}, {rango: 'B6', desde: 'pendiente', hasta: 'igual', color: '#E5197F'}, {rango: 'B9', desde: 'pendiente+0.6', hasta: 'igual', color: '#E5197F'}],
          zoom: [{a: 'B13', desde: 'resultado', escala: 1.4}],
          globos: [{a: 'B13', texto: '6 pedidos con precio', desde: 'segundo'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'CONTAR vs CONTARA'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PEDIDOS, filas: 15, celdas: [...pedidos(), {ref: 'A13', valor: 'CONTAR', desde: 0, negrita: true}, {ref: 'B13', valor: 6, desde: 0, alinear: der, ...VERDE},
          {ref: 'A14', valor: 'CONTARA', desde: 'contara', negrita: true}, {ref: 'B14', valor: 8, desde: 'ocho', alinear: der, ...VERDE},
          {ref: 'A15', valor: 'Diferencia', desde: 'diferencia', negrita: true}, {ref: 'B15', valor: 2, desde: 'diferencia+0.5', alinear: der, ...AMARILLO}],
          escritura: [{celda: 'B14', texto: '=CONTARA(B3:B12)', desde: 'contara', duracion: 1.2, enter: 'ocho'}],
          resaltes: [{rango: 'B6', desde: 'texto', color: '#E5197F'}, {rango: 'B9', desde: 'texto', color: '#E5197F'}],
          globos: [{a: 'B15', texto: 'Detector de textos 🔎', desde: 'detector'}]}},
        {en: 'protagonista', capa: true, tipo: 'pildora', texto: '🔜 CONTARA: el próximo video', abajo: true},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'Las fechas cuentan'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Pedidos.xlsx', hoja: 'Entregas', columnas: 4, anchos: {A: 220, B: 260, C: 200, D: 160},
          celdas: [...tabla('A1', [['Pedido', 'Entrega'], ['P-01', '01/02/2027'], ['P-02', 'Sin fecha'], ['P-03', '03/02/2027'], ['P-04', '04/02/2027']], {derecha: [1], estilo: (f) => (f === 2 ? {alinear: 'left'} : undefined)}),
            {ref: 'A6', valor: 'Con fecha', desde: 'aplico', negrita: true}, {ref: 'B6', valor: 3, desde: 'tres', alinear: der, ...VERDE}],
          escritura: [{celda: 'B6', texto: '=CONTAR(B2:B5)', desde: 'aplico', duracion: 1, enter: 'tres'}],
          globos: [{a: 'B2', texto: '01/02/2027 = 46.419', desde: 'guarda'}]}},
        {en: 'restar', capa: true, tipo: 'pildora', texto: 'Por eso puedes restar fechas 📅', abajo: true},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'Números disfrazados'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INV, celdas: [...inventario(), {ref: 'A7', valor: 'CONTAR', desde: 0, negrita: true}, {ref: 'B7', valor: 3, desde: 'tres', alinear: der, ...ROJO},
          {ref: 'A8', valor: 'CONTARA', desde: 'cinco#2', negrita: true}, {ref: 'B8', valor: 5, desde: 'cinco#2', alinear: der, ...VERDE},
          {ref: 'A9', valor: 'SUMA', desde: 'setecientos', negrita: true}, {ref: 'B9', valor: 710, desde: 'setecientos', alinear: der, ...ROJO}],
          resaltes: [{rango: 'B3', desde: 'significa', color: '#E5197F'}, {rango: 'B5', desde: 'significa', color: '#E5197F'}],
          globos: [{a: 'B9', texto: 'Debería ser 985', desde: 'novecientos', color: '#B3261E'}, {a: 'B3', texto: '⬅ A la izquierda', desde: 'izquierda'}, {a: 'B5', texto: '◤ Triangulito verde', desde: 'triangulito'}]}},
        {en: 'copias', capa: true, tipo: 'pildora', texto: 'Llegan así al copiar de un sistema o de una web', abajo: true},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'Conviértelos en números'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INV, celdas: [...inventario('convertir+0.4'), {ref: 'A7', valor: 'CONTAR', desde: 0, negrita: true},
          {ref: 'B7', valor: 3, desde: 0, hasta: 'listo', alinear: der, ...ROJO}, {ref: 'B7', valor: 5, desde: 'listo', alinear: der, ...VERDE},
          {ref: 'A9', valor: 'SUMA', desde: 0, negrita: true}, {ref: 'B9', valor: 710, desde: 0, hasta: 'novecientos', alinear: der, ...ROJO}, {ref: 'B9', valor: 985, desde: 'novecientos', alinear: der, ...VERDE}],
          seleccion: [{celda: 'B3', desde: 'selecciono'}],
          globos: [{a: 'B3', texto: '◆ Convertir en número', desde: 'rombo', hasta: 'listo'}, {a: 'B9', texto: '¡Cuadra! ✅', desde: 'novecientos'}]}},
        {en: 'datos', capa: true, tipo: 'pildora', texto: 'Muchas celdas: Datos → Texto en columnas → Finalizar', abajo: true, tamano: 48},
      ],
    },
    '11': {
      paso: {n: 6, prefijo: 'EJEMPLO', texto: 'Porcentaje de avance'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PEDIDOS, filas: 14, celdas: [...pedidos(), {ref: 'A13', valor: 'Avance', desde: 0, negrita: true}, {ref: 'B13', valor: '60%', desde: 'sesenta', alinear: der, ...VERDE}],
          escritura: [{celda: 'B13', texto: '=CONTAR(B3:B12)/FILAS(B3:B12)', desde: 'divido', duracion: 2.4, enter: 'sesenta'}],
          globos: [{a: 'B13', texto: '6 de 10 con precio', desde: 'sesenta'}]}},
        {en: 'indicador', tipo: 'cifra', valor: '60 %', texto: 'Indicador de avance que sube solo', color: 'verde'},
      ],
    },
    '12': {
      fondo: 'turquesa',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Pregunta frecuente:', color: 'blanco', tamano: 110}, {texto: '¿EL CERO CUENTA?', color: 'amarillo', tamano: 190}]},
        {en: 'numero', tipo: 'cuadricula', items: [
          {icono: 'fluent-emoji:check-mark-button', texto: '0 → sí cuenta', desde: 'numero'},
          {icono: 'fluent-emoji:cross-mark', texto: 'VERDADERO → no', desde: 'verdadero'},
          {icono: 'fluent-emoji:cross-mark', texto: '"0" como texto → no', desde: 'texto'},
        ]},
      ],
    },
    '13': aporte('Software de inventarios', 'Al exportar a Excel, los códigos y las cantidades llegan como texto… y los totales no cuadran.', [
      {en: 'primero', tipo: 'comparar', izq: {titulo: 'CONTAR', icono: 'fluent-emoji:abacus', items: [{texto: 'Solo números', desde: 'primero+0.3'}]},
        der: {titulo: 'CONTARA', icono: 'fluent-emoji:memo', desde: 'contara', items: [{texto: '¿No coinciden? Ahí está el problema', desde: 'coinciden'}]}},
    ], 'fluent-emoji:laptop'),
    '14': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'errores', titulo: '3 errores comunes', items: [
          {mal: 'Confundir CONTAR con SUMA', bien: 'CONTAR dice cuántos, no cuánto suman', desde: 'uno'},
          {mal: 'CONTAR en una lista de nombres', bien: 'Da 0: usa CONTARA', desde: 'dos'},
          {mal: 'Contar con condición', bien: 'Para eso está CONTAR.SI', desde: 'tres#2'},
        ]},
      ],
    },
    '15': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'Recuento numérico'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:light-bulb', titulo: 'Barra de estado', texto: 'El «Recuento» de abajo funciona como CONTARA.', color: 'verde'},
        {en: 'clic', tipo: 'lista', titulo: 'Clic derecho → Recuento numérico', items: [
          {texto: 'Recuento: 8 (como CONTARA)', desde: 'activa', icono: 'fluent-emoji:memo'},
          {texto: 'Recuento numérico: 6 (como CONTAR)', desde: 'activa+0.5', icono: 'fluent-emoji:abacus'},
          {texto: '¿No coinciden? Hay textos escondidos', desde: 'coinciden', icono: 'fluent-emoji:detective'},
        ]},
      ],
    },
    '16': reto('12, «doce», una vacía, una fecha, 8 y «N/A». ¿Cuánto da CONTAR? ¿Y CONTARA?', {archivo: 'Reto.xlsx', columnas: 3, anchos: {A: 240, B: 200, C: 160},
      celdas: [...tabla('A1', [['Dato'], [12], ['doce'], [null], ['15/03/2027'], [8], ['N/A']]), {ref: 'A8', valor: 'CONTAR = ?', desde: 0, ...AMARILLO}, {ref: 'A9', valor: 'CONTARA = ?', desde: 0, ...AMARILLO}]}),
    '17': resumen(['CONTAR solo cuenta números (y fechas)', 'CONTAR ≠ CONTARA: hay textos', 'Convierte con el rombo o Texto en columnas']),
    '18': canalYTienda('turquesa'),
    '19': cierre('La función CONTARA'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · CONTAR', fondo: 'morado',
      escenas: {
        '01': gancho([{texto: '5 CANTIDADES…', color: 'blanco', tamano: 130}, {texto: 'EXCEL DICE 3', color: 'amarillo', tamano: 150}], 'fluent-emoji:detective'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Inventario.xlsx', anchos: [290, 290], filas: 8,
            celdas: [...tablaV('A1', [['Código', 'Cantidad'], ['A1', 250], ['A2', null], ['A3', 320], ['A4', null], ['A5', 140]], {derecha: [1]}),
              {ref: 'B3', valor: '180', alinear: 'left', ...AMARILLO, hasta: 'convertir+0.4'}, {ref: 'B5', valor: '95', alinear: 'left', ...AMARILLO, hasta: 'convertir+0.4'},
              {ref: 'B3', valor: 180, desde: 'convertir+0.4', alinear: 'right', ...VERDE}, {ref: 'B5', valor: 95, desde: 'convertir+0.4', alinear: 'right', ...VERDE},
              {ref: 'A7', valor: 'CONTAR', negrita: true}, {ref: 'B7', valor: 3, hasta: 'cinco#2', alinear: 'right', ...ROJO}, {ref: 'B7', valor: 5, desde: 'cinco#2', alinear: 'right', ...VERDE},
              {ref: 'A8', valor: 'SUMA', negrita: true}, {ref: 'B8', valor: 710, desde: 'setecientos', hasta: 'cuadra', alinear: 'right', ...ROJO}, {ref: 'B8', valor: 985, desde: 'cuadra', alinear: 'right', ...VERDE}],
            resaltes: [{rango: 'B3', desde: 'pistas', hasta: 'convertir', color: '#E5197F'}, {rango: 'B5', desde: 'pistas', hasta: 'convertir', color: '#E5197F'}],
            notas: [{texto: '⬅ Izquierda + ◤ verde = texto', desde: 'pistas', hasta: 'convertir'}, {texto: '◆ Convertir en número', desde: 'convertir'}]},
        ]),
        '03': ctaV('turquesa'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · CONTAR', fondo: 'turquesa',
      escenas: {
        '01': gancho([{texto: 'PEDÍ NÚMEROS…', color: 'blanco', tamano: 130}, {texto: '¡Y CONTÓ', color: 'amarillo', tamano: 170}, {texto: 'FECHAS!', color: 'amarillo', tamano: 190}], 'fluent-emoji:calendar'),
        '02': escenaV([
          {en: 0, tipo: 'icono', icono: 'fluent-emoji:calendar', texto: 'FECHA = NÚMERO', sub: 'Días desde 1900'},
          {en: 'cuarenta', tipo: 'cifra', valor: '46.419', texto: '= 1 de febrero de 2027'},
          {en: 'quieres', tipo: 'hoja', archivo: 'Entregas.xlsx', anchos: [250, 330], filas: 6,
            celdas: [...tablaV('A1', [['Pedido', 'Entrega'], ['P-01', '01/02/2027'], ['P-02', 'Sin fecha'], ['P-03', '03/02/2027'], ['P-04', '04/02/2027']], {derecha: [1]}),
              {ref: 'A6', valor: 'Con fecha', negrita: true}, {ref: 'B6', valor: 3, desde: 'tres', alinear: 'right', ...VERDE}],
            escritura: [{celda: 'B6', texto: '=CONTAR(B2:B5)', desde: 'columna', duracion: 0.9, enter: 'tres'}],
            notas: [{texto: '3 de 4 ✅', desde: 'tres'}]},
        ]),
        '03': ctaV('morado'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '5 NÚMEROS…', color: 'blanco', tamano: 120}, {texto: 'CONTAR', color: 'amarillo', tamano: 190}, {texto: 'DICE 3', color: 'rojo', tamano: 150}],
    fondo: 'morado',
    pildora: 'en Excel',
    insignia: '3 de 10',
    sticker: '🕵️ ¿Por qué?',
    marco: '#3DD6C8',
    formula: '=CONTAR(B2:B6)',
    filas: [['Código', 'Cant.'], ['A1', 250], ['A2', '180 ◤'], ['CONTAR', 3]],
    resaltarFila: 2,
  },
};
