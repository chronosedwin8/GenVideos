import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/tablas-dinamicas-2027/manifest.json';
import m1 from '../../../public/edwin-o/tablas-dinamicas-2027/short-1/manifest.json';
import m2 from '../../../public/edwin-o/tablas-dinamicas-2027/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas en Excel 365 real (COM): canales/edwin-o/episodios/tablas-dinamicas-2027/codigo/resultados_com.txt */
const DATOS = [['Zona', 'Producto', 'Monto'], ['Norte', 'Café', 120], ['Sur', 'Té', 80], ['Norte', 'Té', 60], ['Sur', 'Café', 200], ['Norte', 'Café', 90], ['Centro', 'Té', 70]];
const HOJA = {archivo: 'Ventas.xlsx', hoja: 'Resumen', columnas: 6, anchos: {A: 220, B: 170, C: 60, D: 60, E: 220, F: 170}, filas: 7};
const din = (norte: number, total: number, desde: string | number = 0, estilo?: object) => [
  ...tabla('A1', [['Zona (dinámica)', 'Total'], ['Centro', 70], ['Norte', norte], ['Sur', 280], ['Total general', total]], {derecha: [1], desde}),
  ...(estilo ? [{ref: 'B3', valor: norte, desde, alinear: 'right' as const, ...estilo}, {ref: 'B5', valor: total, desde, alinear: 'right' as const, ...estilo}] : []),
];
const form = (norte: number, total: number, desde: string | number = 0, estilo?: object) => [
  ...tabla('E1', [['AGRUPARPOR', ''], ['Centro', 70], ['Norte', norte], ['Sur', 280], ['Total', total]], {derecha: [1], desde}),
  ...(estilo ? [{ref: 'F3', valor: norte, desde, alinear: 'right' as const, ...estilo}, {ref: 'F5', valor: total, desde, alinear: 'right' as const, ...estilo}] : []),
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'tablas-dinamicas-2027',
  id: 'EdwinO-TablasDinamicas',
  manifest: manifest as Manifest,
  fondoBase: 'indigo',
  escenas: {
    '01': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Tabla dinámica', icono: 'fluent-emoji:bar-chart', items: [{texto: 'La estrella por años', desde: 'estrella', icono: '★'}]},
          der: {titulo: 'Fórmulas nuevas (2024)', icono: 'fluent-emoji:sparkles', desde: 'formulas', items: [{texto: 'Se actualizan solas', desde: 'solas'}]}},
        {en: 'entonces', tipo: 'titulo', lineas: [{texto: '¿ESTÁN', color: 'blanco', tamano: 190}, {texto: 'OBSOLETAS?', color: 'amarillo', tamano: 200}]},
        {en: 'viejo', capa: true, tipo: 'pildora', texto: '⚠️ Una me mostró un número viejo como si fuera nuevo', abajo: true},
      ],
    },
    '02': presentacion(11, {titulo: 'Quédate hasta el final', texto: 'Una regla clara para saber cuándo usar cada una.', icono: 'fluent-emoji:triangular-ruler'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'Dos formas de resumir', items: [
          {fecha: 'Años 90', texto: 'Llegan las tablas dinámicas', desde: 'noventa', icono: 'fluent-emoji:bar-chart'},
          {fecha: 'Sep 2024', texto: 'AGRUPARPOR y PIVOTARPOR para todos en Microsoft 365', desde: 'septiembre', icono: 'fluent-emoji:sparkles'},
        ]},
        {en: 'formula', capa: true, tipo: 'pildora', texto: 'Resúmenes como una tabla dinámica… escritos como fórmula', abajo: true},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Tabla dinámica', icono: 'fluent-emoji:computer-mouse', items: [{texto: 'Arrastrar campos', desde: 'arrastrando', icono: '•'}]},
          der: {titulo: 'Fórmula', icono: 'fluent-emoji:keyboard', desde: 'escribe', items: [{texto: 'Escribir una vez', desde: 'vive', icono: '•'}]}},
        {en: 'clave', capa: true, tipo: 'pildora', texto: '🔑 ¿Qué pasa cuando los datos cambian?', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: '6 ventas · 3 zonas · 2 productos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas.xlsx', hoja: 'Ventas', columnas: 3, anchos: {A: 220, B: 220, C: 180}, filas: 8, celdas: tabla('A1', DATOS, {derecha: [2]})}},
        {en: 'calculadora', tipo: 'foto', src: 'img:calculadora', titulo: 'Pocos datos', texto: 'para comprobar cada número con calculadora', lado: 'der'},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Tres pruebas', items: [
          {texto: 'Resumir por zona', desde: 'resumir', icono: 'fluent-emoji:bar-chart'},
          {texto: 'Cambiar un dato a última hora', desde: 'cambiar', icono: 'fluent-emoji:alarm-clock'},
          {texto: 'Cruzar zonas con productos', desde: 'cruzar', icono: 'fluent-emoji:shuffle-tracks-button'},
        ]},
      ],
    },
    '07': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'Resumir'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...din(270, 620, 'arrastro'), ...form(270, 620, 'igual')], fx: '=AGRUPARPOR(TV[Zona];TV[Monto];SUMA)', seleccion: [{celda: 'E1', desde: 'igual'}]}},
        {en: 'empate', capa: true, tipo: 'pildora', texto: '🤝 Empate: los mismos números', abajo: true},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'El cambio de última hora'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:reloj-pared', titulo: 'Cinco minutos antes de la reunión', texto: '«No eran 120, eran 1.120»', lado: 'izq'},
        {en: 'cambio', tipo: 'hoja', hoja: {archivo: 'Ventas.xlsx', hoja: 'Ventas', columnas: 3, anchos: {A: 220, B: 220, C: 180}, filas: 8,
          celdas: [...tabla('A1', DATOS, {derecha: [2]}).filter((c) => c.ref !== 'C2'), {ref: 'C2', valor: 120, desde: 0, hasta: 'cambio+0.8', alinear: 'right'}, {ref: 'C2', valor: 1120, desde: 'cambio+0.8', alinear: 'right', ...AMARILLO}]}},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...din(270, 620, 0, ROJO), ...form(1270, 1620, 0, VERDE)],
          globos: [{a: 'B3', texto: 'Sigue en 270 · sin aviso', desde: 'siguio'}, {a: 'F3', texto: 'Al instante', desde: 'instante'}]}},
        {en: 'reunion', capa: true, tipo: 'pildora', texto: '😬 El gerente llega con el número viejo', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...din(1270, 1620, 'actualizar', VERDE), ...form(1270, 1620, 0, VERDE)], pestanaActiva: [{nombre: 'Datos', desde: 0}], botones: ['Actualizar todo', 'Consultas y conexiones', 'Ordenar', 'Filtro']}},
        {en: 'opciones', tipo: 'lista', titulo: 'Opciones de tabla dinámica › Datos', items: [{texto: '☑ Actualizar al abrir el archivo', desde: 'marcas', icono: 'fluent-emoji:gear'}]},
        {en: 'atajo', tipo: 'teclas', teclas: ['Alt', 'F5'], texto: 'Actualizar'},
      ],
    },
    '11': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'Cruzar dos campos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas.xlsx', hoja: 'Cruce', columnas: 4, anchos: {A: 220, B: 180, C: 180, D: 180}, filas: 6,
          celdas: tabla('A1', [['', 'Café', 'Té', 'Total'], ['Centro', '', 70, 70], ['Norte', 1210, 60, 1270], ['Sur', 200, 80, 280], ['Total', 1410, 210, 1620]], {derecha: [1, 2, 3], desde: 'linea'}),
          fx: '=PIVOTARPOR(TV[Zona];TV[Producto];TV[Monto];SUMA)', seleccion: [{celda: 'A1', desde: 0}], resaltes: [{rango: 'B3:C3', desde: 'norte', color: '#3DD6C8'}]}},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Lo que la tabla dinámica hace mejor', items: [
          {icono: 'fluent-emoji:control-knobs', texto: 'Segmentaciones', desde: 'segmentaciones'},
          {icono: 'fluent-emoji:up-down-arrow', texto: 'Expandir y contraer', desde: 'expandir'},
          {icono: 'fluent-emoji:chart-increasing', texto: 'Gráficos dinámicos', desde: 'graficos'},
          {icono: 'fluent-emoji:computer-mouse', texto: 'Cero fórmulas', desde: 'ninguna'},
        ]},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Lo que la fórmula hace mejor', items: [
          {icono: 'fluent-emoji:counterclockwise-arrows-button', texto: 'Se actualiza sola', desde: 'sola'},
          {icono: 'fluent-emoji:link', texto: 'Alimenta otras fórmulas', desde: 'alimentar'},
          {icono: 'fluent-emoji:puzzle-piece', texto: 'Se combina con FILTRAR, ORDENAR o LET', desde: 'combina'},
          {icono: 'fluent-emoji:memo', texto: 'Se ve cómo se calculó', desde: 'escrita'},
        ]},
      ],
    },
    '14': {
      paso: {n: 'BONUS', prefijo: '🎁', texto: 'Ordenar y quitar totales'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Un ranking que se reordena solo', formula: '=AGRUPARPOR(TV[Zona];TV[Monto];SUMA;0;0;-2)', partes: [
          {texto: '0;0', nota: 'Sin encabezados · sin fila de total', desde: 'cuarto'},
          {texto: '-2', nota: 'Ordena por la 2.ª columna, de mayor a menor', desde: 'sexto'},
        ]},
        {en: 'ranking', tipo: 'hoja', hoja: {archivo: 'Ventas.xlsx', hoja: 'Ranking', columnas: 2, anchos: {A: 220, B: 200}, filas: 4, celdas: tabla('A1', [['Norte', 1270], ['Sur', 280], ['Centro', 70]], {derecha: [1], sinEnc: true})}},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:warning', titulo: '#¿NOMBRE?', texto: 'AGRUPARPOR y PIVOTARPOR solo existen en versiones recientes de Microsoft 365.', color: 'magenta'},
        {en: 'antigua', capa: true, tipo: 'pildora', texto: 'Versión antigua o archivo compartido → tabla dinámica', abajo: true},
      ],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
          {titulo: 'Tiempo', texto: 'Empate: menos de un minuto', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
          {titulo: 'Precisión', texto: 'Empate: los mismos números', icono: 'fluent-emoji:bullseye', desde: 'precision'},
          {titulo: 'Errores', texto: 'Dinámica: dato viejo sin avisar', icono: 'fluent-emoji:warning', desde: 'errores'},
        ]},
        {en: 'calidad', capa: true, tipo: 'pildora', texto: 'Calidad: explorar → dinámica · siempre al día → fórmula', abajo: true},
      ],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'La regla', items: [
          {titulo: 'Explorar y presentar', texto: 'Tabla dinámica (y actualiza antes de la reunión)', icono: 'fluent-emoji:bar-chart', desde: 'explorar'},
          {titulo: 'Informe que se actualiza solo', texto: 'AGRUPARPOR / PIVOTARPOR', icono: 'fluent-emoji:sparkles', desde: 'necesitas'},
        ]},
      ],
    },
    '18': aporte('Lo que veo en las oficinas', 'Casi nadie recuerda actualizar sus tablas dinámicas. En informes diarios, prefiero fórmulas.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Saber armar tablas dinámicas', desde: 'armarlas'}, {texto: 'Datos en tabla (Ctrl+T)', desde: 'tabla'}, {texto: 'Saber cuándo actualizar', desde: 'actualizar'}],
          [{texto: 'Esperar que se actualicen solas', desde: 'esperando'}], 'dejar'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Mismo resumen con tabla dinámica y con AGRUPARPOR. Cambia un dato. ¿Cuál se entera primero?', color: 'magenta'}],
    },
    '21': debate('¿Tabla dinámica o AGRUPARPOR?'),
    '22': canalYTienda('coral'),
    '23': cierre('Ocultar filas en Excel NO protege tus datos'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'indigo',
      escenas: {
        '01': gancho([{texto: 'TU TABLA', color: 'blanco', tamano: 160}, {texto: 'DINÁMICA', color: 'amarillo', tamano: 170}, {texto: 'TE MIENTE', color: 'blanco', tamano: 160}], 'fluent-emoji:bar-chart'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: '270', texto: 'Norte, según la tabla dinámica (sin actualizar)', color: 'rojo', icono: 'fluent-emoji:cross-mark'},
          {en: 'actualizar', tipo: 'cifra', valor: '1.270', texto: 'Norte, después de presionar Actualizar', color: 'verde', icono: 'fluent-emoji:check-mark-button'},
          {en: 'atajo', tipo: 'teclas', teclas: ['Alt', 'F5'], texto: 'Actualiza antes de cada reunión'},
        ]),
        '03': ctaV('coral'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'coral',
      escenas: {
        '01': gancho([{texto: 'EL RESUMEN', color: 'blanco', tamano: 150}, {texto: 'QUE SE', color: 'blanco', tamano: 130}, {texto: 'ACTUALIZA SOLO', color: 'amarillo', tamano: 150}], 'fluent-emoji:sparkles'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Ventas.xlsx', anchos: [420, 410], filas: 5,
            celdas: [...tablaV('A1', [['Zona', 'Total'], ['Centro', 70], ['Norte', 270], ['Sur', 280]], {derecha: [1]}).map((c) => (c.ref === 'B3' ? {...c, hasta: 'paso'} : c)), {ref: 'B3', valor: 1270, desde: 'paso', alinear: 'right', ...VERDE}],
            fx: '=AGRUPARPOR(TV[Zona];TV[Monto];SUMA)', notas: [{texto: 'Cambié una venta → 1.270 al instante ✓', desde: 'instante', color: '#1E9E4A'}]},
          {en: 'pivotar', tipo: 'formula', titulo: 'Zonas × productos', formula: '=PIVOTARPOR(TV[Zona];TV[Producto];TV[Monto];SUMA)'},
        ]),
        '03': ctaV('indigo'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'TABLAS', color: 'blanco', tamano: 150}, {texto: 'DINÁMICAS', color: 'amarillo', tamano: 150}, {texto: '¿OBSOLETAS?', color: 'blanco', tamano: 140}],
    fondo: 'indigo',
    apoyoA: 'izq',
    insignia: 'PRUEBA REAL',
    sticker: '270 ≠ 1.270 😬',
    marco: '#E5197F',
    filas: [['Zona', 'Total'], ['Centro', 70], ['Norte', '270 ✗'], ['Sur', 280]],
    resaltarFila: 2,
  },
};
