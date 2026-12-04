import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-si-error/manifest.json';
import m1 from '../../../public/edwin-o/funcion-si-error/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-si-error/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, ENC, escenaV, gancho, presentacion, reto, resumen, ROJO, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-si-error/ficha.md */
const HOJA = {archivo: 'Reporte.xlsx', hoja: 'Tiendas', columnas: 10, anchos: {A: 160, B: 130, C: 130, D: 220, E: 30, F: 140, G: 120, H: 30, I: 140, J: 260}};
const tiendas = () => tabla('A2', [['Tienda', 'Ventas', 'Clientes', 'Venta/cliente'], ['Centro', 1200, 30, null], ['Norte', 800, 0, null], ['Sur', 950, 19, null]], {derecha: [1, 2]});
const precios = () => tabla('F2', [['Código', 'Precio'], ['P-101', 1200], ['P-102', 35], ['P-103', 310]], {derecha: [1]});
const divisiones = (d: string | number = 0, norte?: object) => [
  {ref: 'D3', valor: 40, desde: d, alinear: der, ...VERDE}, {ref: 'D5', valor: 50, desde: d, alinear: der, ...VERDE}, ...(norte ? [norte] : []),
];
const DIV0 = (desde: string | number = 0, hasta?: string) => ({ref: 'D4', valor: '#¡DIV/0!', desde, ...(hasta ? {hasta} : {}), ...ROJO});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-si-error',
  id: 'EdwinO-SiError',
  manifest: manifest as Manifest,
  fondoBase: 'oscuro',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...tiendas(), ...precios(), ...divisiones(0, DIV0(0, 'desaparecen')), {ref: 'D4', valor: 0, desde: 'desaparecen', alinear: der, ...VERDE},
          {ref: 'I2', valor: 'Buscar', desde: 0, ...ENC}, {ref: 'J2', valor: 'Precio', desde: 0, ...ENC}, {ref: 'I3', valor: 'P-999', desde: 0, ...AMARILLO},
          {ref: 'J3', valor: '#N/D', desde: 0, hasta: 'desaparecen', ...ROJO}, {ref: 'J3', valor: 'No encontrado', desde: 'desaparecen', ...AMARILLO}],
          globos: [{a: 'D4', texto: '😖', desde: 'feos', hasta: 'desaparecen'}, {a: 'J3', texto: '✨ Limpio', desde: 'desaparecen'}]}},
        {en: 'cuidado', tipo: 'titulo', lineas: [{texto: 'Pero cuidado:', color: 'blanco', tamano: 120}, {texto: 'PUEDES ESCONDER', color: 'amarillo', tamano: 170}, {texto: 'UN ERROR REAL', color: 'rojo', tamano: 170}]},
      ],
    },
    '02': presentacion(9, 'SI.ERROR', {titulo: 'Quédate hasta el final', texto: 'Un caso en que SI.ERROR dice «no encontrado»… y la fórmula está mal.', icono: 'fluent-emoji:detective'}),
    '03': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:robot', titulo: 'Enero 2026 · Modo agente en Excel', texto: 'Disponible de forma general en Windows (con licencia de Microsoft 365 Copilot). Ayuda a corregir fórmulas.', fuente: 'Blog de Excel de Microsoft, 27 ene 2026', color: 'azul'},
        {en: 'decidir', tipo: 'titulo', lineas: [{texto: 'Lo que la IA', color: 'blanco', tamano: 120}, {texto: 'NO DECIDE POR TI', color: 'amarillo', tamano: 170}]},
        {en: 'cero', tipo: 'lista', titulo: '¿Qué mostrar si un cálculo no se puede hacer?', items: [
          {texto: '¿Un cero?', desde: 'cero', icono: 'fluent-emoji:keycap-0'},
          {texto: '¿Un mensaje?', desde: 'mensaje', icono: 'fluent-emoji:memo'},
          {texto: '¿Una celda vacía?', desde: 'vacia', icono: 'fluent-emoji:white-large-square'},
        ]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:shield', titulo: 'SI.ERROR', texto: 'Si la fórmula funciona, muestra su resultado. Si da error, muestra lo que tú le digas.', color: 'azul'},
        {en: 'cualquier', tipo: 'cuadricula', titulo: 'Atrapa cualquier error', items: [
          {icono: 'fluent-emoji:cross-mark', texto: '#¡DIV/0!', desde: 'division'}, {icono: 'fluent-emoji:cross-mark', texto: '#N/D', desde: 'ene'},
          {icono: 'fluent-emoji:cross-mark', texto: '#¡VALOR!', desde: 'valor'}, {icono: 'fluent-emoji:cross-mark', texto: '#¡REF!', desde: 'referencia'},
        ]},
        {en: 'plan', tipo: 'titulo', lineas: [{texto: 'Un plan B', color: 'amarillo', tamano: 220}, {texto: 'para tus fórmulas', color: 'blanco', tamano: 110}]},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=SI.ERROR(valor;valor_si_error)', escribir: true, partes: [
          {texto: 'valor', nota: '1. La fórmula que proteges', desde: 'primero'},
          {texto: 'valor_si_error', nota: '2. Qué mostrar si falla', desde: 'segundo'},
        ]},
        {en: 'numero', tipo: 'lista', titulo: '¿Qué puedes mostrar?', items: [
          {texto: 'Un número: 0', desde: 'numero', icono: 'fluent-emoji:keycap-0'},
          {texto: 'Un texto: "Sin datos"', desde: 'texto', icono: 'fluent-emoji:memo'},
          {texto: 'Celda en blanco: ""', desde: 'seguidas', icono: 'fluent-emoji:white-large-square'},
        ]},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'División entre cero'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...tiendas(), {ref: 'D3', valor: 40, desde: 'cuarenta', alinear: der, ...VERDE}, {ref: 'D5', valor: 50, desde: 'cincuenta', alinear: der, ...VERDE},
          DIV0('error', 'muestra'), {ref: 'D4', valor: 0, desde: 'muestra', alinear: der, ...AMARILLO}],
          escritura: [{celda: 'D4', texto: '=SI.ERROR(B4/C4;0)', desde: 'envuelvo', duracion: 2.6, enter: 'muestra'}],
          resaltes: [{rango: 'C4', desde: 'clientes', hasta: 'envuelvo', color: '#E5197F'}],
          globos: [{a: 'C4', texto: '0 clientes', desde: 'registrados'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'Un mensaje claro'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...tiendas(), ...divisiones(0, {ref: 'D4', valor: 0, desde: 0, hasta: 'entiende', alinear: der, ...AMARILLO}), {ref: 'D4', valor: 'Sin clientes', desde: 'entiende', ...AMARILLO}],
          escritura: [{celda: 'D4', texto: '=SI.ERROR(B4/C4;"Sin clientes")', desde: 'cambio', duracion: 2.6, enter: 'entiende'}],
          globos: [{a: 'D4', texto: '¿0 por cliente? Confunde', desde: 'confunde', hasta: 'cambio'}]}},
        {en: 'regla', tipo: 'comparar', izq: {titulo: 'Se usa en cálculos', icono: 'fluent-emoji:abacus', items: [{texto: 'Pon un número', desde: 'numero'}]},
          der: {titulo: 'Solo se lee', icono: 'fluent-emoji:eyes', desde: 'leer', items: [{texto: 'Pon un mensaje', desde: 'leer+0.3'}]}},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'El cero que daña el promedio'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...tiendas(), ...divisiones(0, {ref: 'D4', valor: 0, desde: 0, alinear: der, ...AMARILLO}),
          {ref: 'A7', valor: 'Promedio', desde: 0, negrita: true}, {ref: 'D7', valor: 30, desde: 'treinta', alinear: der, ...ROJO},
          {ref: 'A8', valor: 'Promedio sin el 0', desde: 'comillas', negrita: true}, {ref: 'D8', valor: 45, desde: 'cuarenta', alinear: der, ...VERDE}],
          escritura: [{celda: 'D8', texto: '=PROMEDIO(SI.ERROR(B3:B5/C3:C5;""))', desde: 'comillas', duracion: 2.4, enter: 'cuarenta'}],
          globos: [{a: 'D7', texto: '❌ El 0 entró al promedio', desde: 'mal'}, {a: 'D8', texto: '✅ Correcto', desde: 'cuarenta'}]}},
        {en: 'eliges', capa: true, tipo: 'pildora', texto: 'Lo que eliges en SI.ERROR cambia toda la hoja', abajo: true},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'Búsquedas que no encuentran'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...precios(), {ref: 'I2', valor: 'Buscar', desde: 0, ...ENC}, {ref: 'J2', valor: 'Precio', desde: 0, ...ENC}, {ref: 'I3', valor: 'P-999', desde: 0, ...AMARILLO},
          {ref: 'J3', valor: '#N/D', desde: 'obtienes', hasta: 'encontrado', ...ROJO}, {ref: 'J3', valor: 'No encontrado', desde: 'encontrado', ...AMARILLO}],
          escritura: [{celda: 'J3', texto: '=SI.ERROR(BUSCARV(I3;F3:G5;2;FALSO);"No encontrado")', desde: 'envuelves', duracion: 3, enter: 'encontrado'}]}},
        {en: 'anterior', capa: true, tipo: 'pildora', texto: 'BUSCARX ya trae su propio «si no se encuentra»', abajo: true},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'El error escondido'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...precios(), {ref: 'I2', valor: 'Buscar', desde: 0, ...ENC}, {ref: 'J2', valor: 'Resultado', desde: 0, ...ENC}, {ref: 'I3', valor: 'P-103', desde: 0, ...AMARILLO},
          {ref: 'J3', valor: '#¡REF!', desde: 'referencia', hasta: 'envolvi+0.5', ...ROJO}, {ref: 'J3', valor: 'No encontrado', desde: 'envolvi+0.5', hasta: 'solucion+1', ...AMARILLO},
          {ref: 'J3', valor: '#¡REF!', desde: 'solucion+1', ...ROJO}],
          escritura: [
            {celda: 'J3', texto: '=BUSCARV(I3;F3:G5;3;FALSO)', desde: 'equivoque', duracion: 1.8, enter: 'referencia'},
            {celda: 'J3', texto: '=SI.ERROR(BUSCARV(I3;F3:G5;3;FALSO);"No encontrado")', desde: 'envolvi', duracion: 0.5},
            {celda: 'J3', texto: '=SI.ND(BUSCARV(I3;F3:G5;3;FALSO);"No encontrado")', desde: 'solucion', duracion: 1},
          ],
          resaltes: [{rango: 'F3:G5', desde: 'dos', hasta: 'referencia', color: '#3DD6C8'}],
          globos: [{a: 'J3', texto: '¡Mentira! El código existe', desde: 'mentira', hasta: 'solucion+1'}, {a: 'J3', texto: 'SI.ND te avisa ✅', desde: 'solucion+1'}]}},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Los 5 errores más comunes', items: [
          {texto: '#¡DIV/0! · divides entre cero o vacío', desde: 'division', icono: 'fluent-emoji:cross-mark'},
          {texto: '#N/D · la búsqueda no encontró', desde: 'ene', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
          {texto: '#¡VALOR! · texto donde iba un número', desde: 'valor', icono: 'fluent-emoji:warning'},
          {texto: '#¡REF! · celda o columna que no existe', desde: 'referencia', icono: 'fluent-emoji:link'},
          {texto: '#¿NOMBRE? · función mal escrita', desde: 'nombre', icono: 'fluent-emoji:pencil'},
        ]},
      ],
    },
    '12': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'comparar', titulo: '¿Cuándo usar SI.ERROR?', izq: {titulo: 'Sí', icono: 'fluent-emoji:check-mark-button', items: [{texto: 'Divisiones con datos que pueden faltar', desde: 'division'}, {texto: 'Códigos que pueden no existir', desde: 'busqueda'}]},
          der: {titulo: 'No', icono: 'fluent-emoji:cross-mark', desde: 'tapar', items: [{texto: 'Para tapar una fórmula que no entiendes', desde: 'tapar'}]}},
        {en: 'aviso', tipo: 'titulo', lineas: [{texto: 'Un error es', color: 'blanco', tamano: 120}, {texto: 'UN AVISO', color: 'amarillo', tamano: 230}]},
      ],
    },
    '13': aporte('Archivos reales de empresas', 'Reportes donde todas las fórmulas tenían SI.ERROR con cero: se veían limpios… y los totales estaban mal.', [
      {en: 'limpios', tipo: 'foto', src: 'img:pantalla-datos', titulo: 'Limpios y bonitos… y mal', lado: 'der'},
      {en: 'consejo', tipo: 'titulo', lineas: [{texto: 'Primero que funcione,', color: 'blanco', tamano: 110}, {texto: 'LUEGO SI.ERROR', color: 'amarillo', tamano: 190}]},
    ], 'fluent-emoji:detective'),
    '14': {
      bloques: [
        {en: 0, tipo: 'errores', titulo: '3 errores comunes', items: [
          {mal: 'SI.ERROR desde el principio', bien: 'Nunca ves los errores reales', desde: 'uno'},
          {mal: 'Poner 0 por costumbre', bien: 'Daña promedios y gráficos', desde: 'dos'},
          {mal: 'Envolver la fórmula gigante', bien: 'Protege solo la parte que puede fallar', desde: 'tres#2'},
        ]},
      ],
    },
    '15': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'El promedio real'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...tiendas(), ...divisiones(0, {ref: 'D4', valor: '', desde: 0}),
          {ref: 'A7', valor: 'Promedio de tiendas', desde: 0, negrita: true}, {ref: 'D7', valor: 45, desde: 0, alinear: der, ...AMARILLO},
          {ref: 'A8', valor: 'Por cliente (empresa)', desde: 'empresa', negrita: true}, {ref: 'D8', valor: '60,2', desde: 'sesenta', alinear: der, ...VERDE}],
          escritura: [{celda: 'D8', texto: '=SUMA(B3:B5)/SUMA(C3:C5)', desde: 'divide', duracion: 1.8, enter: 'sesenta'}]}},
        {en: 'distintas', capa: true, tipo: 'pildora', texto: 'Preguntas distintas · como el promedio de promedios', abajo: true},
      ],
    },
    '16': reto('Precio total en A2 y cantidad en B2 (a veces vacía). Calcula el precio por unidad y, si no se puede, muestra «Revisar».', {archivo: 'Reto.xlsx', columnas: 3, anchos: {A: 220, B: 200, C: 240},
      celdas: [...tabla('A1', [['Total', 'Cantidad', 'Por unidad'], [500, 4, null], [300, null, null]], {derecha: [0, 1]}), {ref: 'C2', valor: '?', desde: 0, ...AMARILLO}, {ref: 'C3', valor: 'Revisar', desde: 0, ...AMARILLO}]}),
    '17': resumen(['SI.ERROR: valor alternativo si la fórmula falla', 'Elige bien: un 0 puede dañar promedios', 'Solo #N/D: usa SI.ND']),
    '18': canalYTienda('coral'),
    '19': cierre('CONCAT'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · SI.ERROR', fondo: 'oscuro',
      escenas: {
        '01': gancho([{texto: 'ADIÓS', color: 'blanco', tamano: 160}, {texto: '#¡DIV/0!', color: 'rojo', tamano: 190}], 'fluent-emoji:wastebasket'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Tiendas.xlsx', anchos: [210, 170, 170, 260], filas: 4,
            celdas: [...tablaV('A1', [['Tienda', 'Ventas', 'Clientes', 'Por cliente'], ['Centro', 1200, 30, 40], ['Norte', 800, 0, null], ['Sur', 950, 19, 50]], {derecha: [1, 2, 3]}),
              {ref: 'D3', valor: '#¡DIV/0!', desde: 'error', hasta: 'cero#2', ...ROJO}, {ref: 'D3', valor: 0, desde: 'cero#2', hasta: 'clientes#3', alinear: 'right', ...AMARILLO},
              {ref: 'D3', valor: 'Sin clientes', desde: 'clientes#3', ...AMARILLO}],
            fx: '=SI.ERROR(B3/C3;"Sin clientes")',
            notas: [{texto: '⚠️ En promedios: usa ""', desde: 'ojo'}]},
        ]),
        '03': ctaV('coral'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · SI.ERROR', fondo: 'coral',
      escenas: {
        '01': gancho([{texto: 'SI.ERROR', color: 'amarillo', tamano: 180}, {texto: 'TE PUEDE', color: 'blanco', tamano: 140}, {texto: 'MENTIR', color: 'rojo', tamano: 200}], 'fluent-emoji:lying-face'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'La fórmula', formula: '=SI.ERROR(BUSCARV(A2;D2:E4;3;FALSO);"No encontrado")', partes: [{texto: '3', nota: 'Columna 3… ¡la tabla solo tiene 2!', desde: 'tres', color: '#FF8FC8'}]},
          {en: 'referencia', tipo: 'comparar', arriba: {titulo: 'SI.ERROR', texto: '«No encontrado» → ¡mentira!', icono: 'fluent-emoji:lying-face'}, abajo: {titulo: 'SI.ND', texto: 'Solo atrapa #N/D y deja ver #¡REF!', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'solucion'}},
          {en: 'regla', tipo: 'gancho', lineas: [{texto: 'PRIMERO QUE', color: 'blanco', tamano: 130}, {texto: 'FUNCIONE', color: 'amarillo', tamano: 170}, {texto: 'LUEGO PROTÉGELA', color: 'blanco', tamano: 110}], icono: 'fluent-emoji:shield'},
        ]),
        '03': ctaV('oscuro'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'ADIÓS', color: 'blanco', tamano: 140}, {texto: '#¡DIV/0!', color: 'rojo', tamano: 160}, {texto: 'con SI.ERROR', color: 'amarillo', tamano: 120}],
    fondo: 'oscuro',
    pildora: 'en Excel',
    insignia: '9 de 10',
    sticker: '⚠️ ¡Miente!',
    marco: '#E30613',
    formula: '=SI.ERROR(B4/C4;0)',
    filas: [['Tienda', 'Ventas', 'Por cliente'], ['Centro', '1.200', 40], ['Norte', 800, '#¡DIV/0!']],
    resaltarFila: 2,
  },
};
