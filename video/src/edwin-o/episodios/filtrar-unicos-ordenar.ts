import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/filtrar-unicos-ordenar/manifest.json';
import m1 from '../../../public/edwin-o/filtrar-unicos-ordenar/short-1/manifest.json';
import m2 from '../../../public/edwin-o/filtrar-unicos-ordenar/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales en Excel 365 (COM): canales/edwin-o/episodios/filtrar-unicos-ordenar/codigo/resultados_com.txt */
const V: (string | number)[][] = [
  ['Ana', 'Norte', 'Café', 300], ['Luis', 'Sur', 'Té', 120], ['Marta', 'Norte', 'Pan', 450], ['Pedro', 'Centro', 'Café', 80],
  ['Ana', 'Norte', 'Té', 200], ['Sofía', 'Sur', 'Café', 510], ['Luis', 'Sur', 'Pan', 90], ['Juan', 'Centro', 'Té', 330],
  ['Marta', 'Norte', 'Café', 150], ['Pedro', 'Centro', 'Pan', 270], ['Sofía', 'Sur', 'Té', 60], ['Juan', 'Centro', 'Café', 400],
];
const ENC = ['Vendedor', 'Zona', 'Producto', 'Monto'];
const DATOS = tabla('A1', [ENC, ...V], {derecha: [3]});
const H = {archivo: 'Ventas.xlsx', hoja: 'Ventas', columnas: 9, anchos: {A: 130, B: 110, C: 110, D: 90, E: 30, F: 170, G: 110, H: 160, I: 110}, filas: 14, altoFila: 26};
const UNICOS = ['Ana', 'Luis', 'Marta', 'Pedro', 'Sofía', 'Juan'];
const ORDEN = ['Ana', 'Juan', 'Luis', 'Marta', 'Pedro', 'Sofía'];
const col = (c: string, valores: (string | number)[], desde: string | number, extra: object = {}) => valores.map((v, i) => ({ref: `${c}${i + 2}`, valor: v, desde, ...extra}));

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'filtrar-unicos-ordenar',
  id: 'EdwinO-FiltrarUnicos',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'azul',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '1 FÓRMULA', color: 'amarillo', tamano: 200}, {texto: 'EN VEZ DE 7', color: 'blanco', tamano: 150}]},
        {en: 'trampas', capa: true, tipo: 'pildora', texto: '⚠️ …y 4 trampas que casi nadie explica', abajo: true},
      ],
    },
    '02': presentacion(18, {titulo: 'Quédate hasta el final', texto: 'Por qué tus fórmulas nuevas no ven los datos que agregas.', icono: 'fluent-emoji:eyes'}),
    '03': {
      bloques: [{en: 0, tipo: 'cronologia', titulo: 'Matrices dinámicas', items: [
        {fecha: '2018', texto: 'Vista previa', desde: 'dieciocho', icono: 'fluent-emoji:test-tube'},
        {fecha: '2020', texto: 'Llegan a Microsoft 365', desde: 'veinte', icono: 'vscode-icons:file-type-excel'},
        {fecha: '2021', texto: 'Excel 2021 y posteriores', desde: 'veintiuno', icono: 'fluent-emoji:check-mark-button'},
        {fecha: '2019 o antes', texto: 'No las tiene', desde: 'diecinueve', icono: 'fluent-emoji:cross-mark', color: 'rojo'},
      ]}],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=UNICOS(A2:A13)', seleccion: [{celda: 'F2', desde: 'derrama'}],
          celdas: [...DATOS, {ref: 'F1', valor: 'Únicos', negrita: true, desde: 'derrama'}, ...col('F', UNICOS, 'derrama')],
          resaltes: [{rango: 'F2:F7', desde: 'borde', color: '#2B7FFF'}]}},
        {en: 'borde', capa: true, tipo: 'pildora', texto: 'Borde azul = todo sale de una sola fórmula', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: '12 ventas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: DATOS}},
        {en: 'quiero', capa: true, tipo: 'pildora', texto: '1) Vendedores sin repetir · 2) Norte de mayor a menor · 3) Top 3', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: 'Cada reporte de dos formas: antes y ahora', desde: 'formas', icono: 'fluent-emoji:balance-scale'},
        {texto: 'Contar las fórmulas de cada forma', desde: 'cuento', icono: 'fluent-emoji:abacus'},
        {texto: 'Cuatro trampas del trabajo real', desde: 'trampas', icono: 'fluent-emoji:warning'},
      ]}],
    },
    '07': {
      paso: {n: 'ANTES', prefijo: '🕰️', texto: 'La forma antigua'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=SI.ERROR(INDICE($A$2:$A$13;COINCIDIR(0;CONTAR.SI($F$1:F1;$A$2:$A$13);0));"")',
          celdas: [...DATOS, {ref: 'F1', valor: 'Únicos (antes)', negrita: true, desde: 0}, ...col('F', [...UNICOS, ''], 'copiarla', AMARILLO)]}},
        {en: 'siete', capa: true, tipo: 'pildora', texto: '7 fórmulas · difíciles de leer · hay que copiarlas más abajo', abajo: true},
      ],
    },
    '08': {
      paso: {n: 1, prefijo: 'FUNCIÓN', texto: 'UNICOS'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, escritura: [{celda: 'H2', texto: '=UNICOS(A2:A13)', desde: 'unicos', enter: 'enter'}],
          celdas: [...DATOS, {ref: 'H1', valor: 'Únicos', negrita: true, desde: 0}, ...col('H', UNICOS, 'aparecen', VERDE)]}},
        {en: 'actualiza', capa: true, tipo: 'pildora', texto: '✅ Una fórmula · se actualiza sola', abajo: true},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'FUNCIÓN', texto: 'ORDENAR'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=ORDENAR(UNICOS(A2:A13))', seleccion: [{celda: 'H2', desde: 0}],
          celdas: [...DATOS, {ref: 'H1', valor: 'En orden', negrita: true, desde: 0}, ...col('H', ORDEN, 'ana', VERDE)]}},
        {en: 'reves', capa: true, tipo: 'pildora', texto: '=ORDENAR(UNICOS(A2:A13);1;-1) → de la Z a la A', abajo: true},
      ],
    },
    '10': {
      paso: {n: 3, prefijo: 'FUNCIÓN', texto: 'FILTRAR'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Zona Norte, de mayor a menor', formula: '=ORDENAR(FILTRAR(A2:D13;B2:B13="Norte");4;-1)', partes: [
          {texto: 'FILTRAR(A2:D13;B2:B13="Norte")', nota: 'Las filas de la zona Norte', desde: 'filtrar'},
          {texto: '4', nota: 'Columna 4: el monto', desde: 'cuatro'},
          {texto: '-1', nota: 'De mayor a menor', desde: 'menos'},
        ]},
        {en: 'marta', tipo: 'hoja', hoja: {...H, fx: '=ORDENAR(FILTRAR(A2:D13;B2:B13="Norte");4;-1)',
          celdas: [...DATOS, ...tabla('F1', [['Vendedor', 'Zona', 'Producto', 'Monto'], ['Marta', 'Norte', 'Pan', 450], ['Ana', 'Norte', 'Café', 300], ['Ana', 'Norte', 'Té', 200], ['Marta', 'Norte', 'Café', 150]], {desde: 'marta', derecha: [3]})]}},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=TOMAR(ORDENAR(A2:D13;4;-1);3)',
          celdas: [...DATOS, ...tabla('F1', [['Top 3', 'Zona', 'Producto', 'Monto'], ['Sofía', 'Sur', 'Café', 510], ['Marta', 'Norte', 'Pan', 450], ['Juan', 'Centro', 'Café', 400]], {desde: 'sofia', derecha: [3]})]}},
        {en: 'manana', capa: true, tipo: 'pildora', texto: 'Si cambia una venta, el top se actualiza solo', abajo: true},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=SUMAR.SI(A2:A13;UNICOS(A2:A13);D2:D13)',
          celdas: [...DATOS, {ref: 'H1', valor: 'Vendedor', negrita: true, desde: 0}, {ref: 'I1', valor: 'Total', negrita: true, desde: 0}, ...col('H', UNICOS, 0),
            ...col('I', [500, 210, 600, 350, 570, 730], 'total', {alinear: 'right' as const}), {ref: 'I7', valor: 730, desde: 'juan', alinear: 'right' as const, ...VERDE}]}},
        {en: 'combinadas', capa: true, tipo: 'pildora', texto: 'Tres funciones combinadas = columnas enteras de fórmulas', abajo: true},
      ],
    },
    '13': {
      paso: {n: 1, prefijo: 'TRAMPA', texto: 'El desbordamiento'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=UNICOS(A2:A13)',
          celdas: [...DATOS, {ref: 'H1', valor: 'Únicos', negrita: true, desde: 0}, ...col('H', UNICOS, 0, {hasta: 'palabra'}),
            {ref: 'H5', valor: 'estorbo', desde: 'palabra', ...AMARILLO}, {ref: 'H2', valor: '#¡DESBORDAMIENTO!', desde: 'palabra', ...ROJO}]}},
        {en: 'solucion', capa: true, tipo: 'pildora', texto: 'Deja libre el espacio de abajo y de la derecha', abajo: true},
      ],
    },
    '14': {
      paso: {n: 2, prefijo: 'TRAMPA', texto: 'Sin resultados'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Zona que no existe', formula: '=FILTRAR(A2:D13;B2:B13="Oeste")', partes: [{texto: '"Oeste"', nota: 'Sin coincidencias → #¡CALC!', desde: 'calc'}]},
        {en: 'solucion', tipo: 'formula', titulo: 'La solución', formula: '=FILTRAR(A2:D13;B2:B13="Oeste";"Sin ventas")', partes: [{texto: '"Sin ventas"', nota: 'Tercer argumento: qué mostrar si no hay nada', desde: 'tercer'}]},
      ],
    },
    '15': {
      paso: {n: 3, prefijo: 'TRAMPA', texto: 'Las mayúsculas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=UNICOS(A2:A14)', filas: 15,
          celdas: [...DATOS, ...tabla('A14', [['ANA', 'Norte', 'Café', 10]], {desde: 'agregue', sinEnc: true, derecha: [3]}), {ref: 'H1', valor: 'Únicos', negrita: true, desde: 0}, ...col('H', UNICOS, 'tomo', VERDE)],
          globos: [{a: 'A14', texto: '«ANA» = «Ana» para UNICOS', desde: 'tomo'}]}},
        {en: 'codigos', capa: true, tipo: 'pildora', texto: '⚠️ ABC1 y abc1: UNICOS los junta', abajo: true},
      ],
    },
    '16': {
      paso: {n: 4, prefijo: 'TRAMPA', texto: 'La fila que no entra'},
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Rango fijo vs. Tabla',
          izq: {titulo: '=UNICOS(A2:A13)', icono: 'fluent-emoji:cross-mark', color: 'rojo', items: [{texto: 'La venta de la fila 14 no entra', desde: 'catorce', icono: '✗'}]},
          der: {titulo: '=ORDENAR(UNICOS(Ventas[Vendedor]))', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'solucion', items: [{texto: 'Valeria aparece sola', desde: 'valeria', icono: '✓'}]}},
        {en: 'control', capa: true, tipo: 'pildora', texto: '⌨️ Ctrl+T → convertir en tabla', abajo: true},
      ],
    },
    '17': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: '7 fórmulas → 1', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: 'Los mismos nombres', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: 'Trampas visibles y con solución', icono: 'fluent-emoji:warning', desde: 'errores'},
        {titulo: 'Calidad', texto: 'Corta: se lee y se revisa', icono: 'fluent-emoji:sparkles', desde: 'calidad'},
      ]}],
    },
    '18': aporte('Menos tablas dinámicas pequeñas', 'Estas tres funciones reemplazaron muchas tablas dinámicas que solo usaba para sacar listas.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Trabajar con tablas', desde: 'tablas'}, {texto: 'Dejar espacio para el derrame', desde: 'espacio'}],
          [{texto: 'Copiar fórmulas larguísimas fila por fila', desde: 'copiar'}, {texto: 'Rangos fijos que no crecen', desde: 'rangos'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Lista de productos sin repetidos y en orden, con el total de cada uno. Solo dos fórmulas.', color: 'magenta'}],
    },
    '21': debate('¿Todavía usas INDICE y COINCIDIR?'),
    '22': canalYTienda('azul'),
    '23': cierre('Power Query vs fórmulas'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'azul',
      escenas: {
        '01': gancho([{texto: '7 FÓRMULAS', color: 'blanco', tamano: 160}, {texto: 'O UNA', color: 'amarillo', tamano: 200}, {texto: 'PALABRA', color: 'blanco', tamano: 160}], 'fluent-emoji:sparkles'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Ventas.xlsx', anchos: [400, 430], filas: 10,
            escritura: [{celda: 'B2', texto: '=ORDENAR(UNICOS(A2:A9))', desde: 'escribe', enter: 'enter'}],
            celdas: [...tablaV('A1', [['Vendedor', 'En orden'], ['Ana', null], ['Luis', null], ['Marta', null], ['Pedro', null], ['Ana', null], ['Sofía', null], ['Luis', null], ['Juan', null]]),
              ...ORDEN.map((v, i) => ({ref: `B${i + 2}`, valor: v, desde: 'devuelve', ...VERDE}))],
            notas: [{texto: 'Se actualiza sola', desde: 'actualiza'}, {texto: 'Deja libre el espacio de abajo', desde: 'libre', color: '#B3261E'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: 'AGREGUÉ', color: 'blanco', tamano: 170}, {texto: 'UNA VENTA…', color: 'amarillo', tamano: 160}, {texto: 'Y NO APARECE', color: 'blanco', tamano: 130}], 'fluent-emoji:face-with-monocle'),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: '=UNICOS(A2:A13)', texto: 'Rango fijo: la fila 14 queda por fuera ✗', icono: 'fluent-emoji:cross-mark', color: 'rojo'},
            abajo: {titulo: '=UNICOS(Ventas[Vendedor])', texto: 'Tabla: Valeria aparece al instante ✓', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'solucion'}},
          {en: 'control', tipo: 'teclas', teclas: ['Ctrl', 'T'], texto: 'Convertir en tabla'},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '1 FÓRMULA', color: 'amarillo', tamano: 190}, {texto: 'EN VEZ', color: 'blanco', tamano: 160}, {texto: 'DE 7', color: 'blanco', tamano: 200}],
    fondo: 'azul',
    apoyoA: 'izq',
    insignia: 'FILTRAR · UNICOS · ORDENAR',
    sticker: 'y 4 trampas ⚠️',
    marco: '#F2B705',
    formula: '=ORDENAR(UNICOS(A2:A13))',
    filas: [['#', 'Únicos ordenados'], ['1', 'Ana'], ['2', 'Juan'], ['3', 'Luis'], ['4', 'Marta']],
  },
};
