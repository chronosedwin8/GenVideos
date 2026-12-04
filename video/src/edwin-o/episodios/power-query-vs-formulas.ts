import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/power-query-vs-formulas/manifest.json';
import m1 from '../../../public/edwin-o/power-query-vs-formulas/short-1/manifest.json';
import m2 from '../../../public/edwin-o/power-query-vs-formulas/short-2/manifest.json';
import {ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales en Excel 365 (COM): canales/edwin-o/episodios/power-query-vs-formulas/codigo/resultados_com.txt */
const ENE = [['1/01/2025', 'Café', 300], ['8/01/2025', 'Té', 120], ['15/01/2025', 'Pan', 450]];
const FEB = [['1/02/2025', 'Café', 200], ['8/02/2025', 'Pan', 90], ['15/02/2025', 'Té', 330]];
const MAR_MAL = [['Té', 45717, 150], ['Café', 45724, 270], ['Pan', 45731, 60]];
const MAR = [['1/03/2025', 'Té', 150], ['8/03/2025', 'Café', 270], ['15/03/2025', 'Pan', 60]];
const H = {archivo: 'Ventas trimestre.xlsx', columnas: 6, anchos: {A: 200, B: 170, C: 120, D: 40, E: 260, F: 140}, filas: 12, hojas: ['Ene', 'Feb', 'Mar', 'Resumen']};

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'power-query-vs-formulas',
  id: 'EdwinO-PQvsFormulas',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿FÓRMULAS', color: 'blanco', tamano: 150}, {texto: 'O POWER QUERY?', color: 'amarillo', tamano: 150}]},
        {en: 'perfecto', tipo: 'cifra', valor: '1.970 ✓', texto: 'Total general: perfecto', color: 'verde'},
        {en: 'cafe', tipo: 'cifra', valor: '500 ✗', texto: 'Total del café (real: 770) · sin ningún error', color: 'rojo', sfx: 'sfx:error'},
      ],
    },
    '02': presentacion(19, {titulo: 'Quédate hasta el final', texto: 'El paso de Power Query que casi todo el mundo olvida.', icono: 'fluent-emoji:counterclockwise-arrows-button'}),
    '03': {
      bloques: [{en: 0, tipo: 'cronologia', titulo: 'Unir tablas en Excel', items: [
        {fecha: '2010', texto: 'Power Query, complemento gratuito', desde: 'diez', icono: 'fluent-emoji:puzzle-piece'},
        {fecha: '2016', texto: 'Integrado: Obtener y transformar', desde: 'dieciseis', icono: 'vscode-icons:file-type-excel'},
        {fecha: 'Hoy', texto: 'APILARV une tablas en una fórmula', desde: 'apilar', icono: 'fluent-emoji:books'},
      ]}],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'La tarea de cada mes', items: [
          {icono: 'fluent-emoji:file-folder', texto: 'Llega un archivo nuevo', desde: 'mes'},
          {icono: 'fluent-emoji:link', texto: 'Unirlo con los anteriores', desde: 'unirlo'},
          {icono: 'fluent-emoji:repeat-button', texto: 'Un error se repite cada mes', desde: 'repite'},
        ]},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Tres meses, un archivo distinto'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, hojaActiva: [{nombre: 'Ene', desde: 0}, {nombre: 'Mar', desde: 'sistema'}],
          celdas: [...tabla('A1', [['Fecha', 'Producto', 'Monto'], ...ENE], {derecha: [2]}).map((c) => ({...c, hasta: 'sistema'})),
            ...tabla('A1', [['Producto', 'Fecha', 'Monto'], ...MAR.map((r) => [r[1], r[0], r[2]])], {desde: 'sistema', derecha: [2]})],
          resaltes: [{rango: 'A1:B1', desde: 'producto', color: '#E5197F'}]}},
        {en: 'necesito', capa: true, tipo: 'pildora', texto: '«El consolidado del trimestre y el total de café»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: 'Mismos datos, dos caminos', desde: 'caminos', icono: 'fluent-emoji:balance-scale'},
        {texto: 'Total general y total del café (770)', desde: 'reviso', icono: 'fluent-emoji:hot-beverage'},
        {texto: 'Al final: llega abril', desde: 'abril', icono: 'fluent-emoji:calendar'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'CAMINO', texto: 'Fórmulas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, hojaActiva: [{nombre: 'Resumen', desde: 0}], escritura: [{celda: 'A1', texto: '=APILARV(Ene!A2:C4;Feb!A2:C4;Mar!A2:C4)', desde: 'escribo', enter: 'enter'}],
          celdas: [...tabla('A1', [...ENE, ...FEB, ...MAR_MAL], {desde: 'aparecen', sinEnc: true, derecha: [2]}), {ref: 'E1', valor: 'SUMA(C1:C9)', desde: 'suma'}, {ref: 'F1', valor: '1.970', desde: 'suma', ...VERDE}]}},
        {en: 'instante', capa: true, tipo: 'pildora', texto: '✅ Rápido · se recalcula al instante', abajo: true},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, hojaActiva: [{nombre: 'Resumen', desde: 0}], fx: '=APILARV(Ene!A2:C4;Feb!A2:C4;Mar!A2:C4)',
          celdas: [...tabla('A1', [...ENE, ...FEB, ...MAR_MAL], {sinEnc: true, derecha: [2]}), {ref: 'E1', valor: 'SUMA(C1:C9)'}, {ref: 'F1', valor: '1.970', ...VERDE},
            {ref: 'E2', valor: 'SUMAR.SI(…;"Café";…)', desde: 'sumar'}, {ref: 'F2', valor: 500, desde: 'quinientos', ...ROJO}],
          resaltes: [{rango: 'A7:B9', desde: 'marzo', color: '#E5197F'}],
          globos: [{a: 'A7', texto: 'El producto quedó en «Fecha»', desde: 'fecha'}]}},
        {en: 'real', capa: true, tipo: 'pildora', texto: 'Real: 770 · el café de marzo desapareció del cálculo', abajo: true},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'El arreglo con fórmulas', formula: '=APILARV(Ene!A2:C4;Feb!A2:C4;ELEGIRCOLS(Mar!A2:C4;2;1;3))', partes: [
          {texto: 'ELEGIRCOLS(Mar!A2:C4;2;1;3)', nota: 'Reordena marzo: columnas 2, 1 y 3 · probado ✓', desde: 'elegir'},
        ]},
        {en: 'problema', capa: true, tipo: 'pildora', texto: '⚠️ Primero tienes que darte cuenta del error', abajo: true},
      ],
    },
    '10': {
      paso: {n: 2, prefijo: 'CAMINO', texto: 'Power Query'},
      bloques: [
        {en: 0, tipo: 'editorpq', consulta: 'Combinado', anchos: [220, 200, 160],
          estados: [{desde: 0, columnas: ['Name', 'Content'], filas: [['Mes_Ene', 'Table'], ['Mes_Feb', 'Table'], ['Mes_Mar', 'Table']]},
            {desde: 'combina', columnas: ['Fecha', 'Producto', 'Monto'], filas: [...ENE, ...FEB, ...MAR], resaltarFila: [6, 7, 8]}],
          pasos: [{texto: 'Origen = Excel.CurrentWorkbook()', desde: 0}, {texto: 'Meses (nombre empieza por "Mes_")', desde: 'toma'}, {texto: 'Combinado (Table.Combine)', desde: 'combina'}, {texto: 'Tipo cambiado', desde: 'tipo'}]},
        {en: 'posicion', capa: true, tipo: 'pildora', texto: 'Combina por NOMBRE de columna, no por posición', abajo: true},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, hojaActiva: [{nombre: 'Resumen', desde: 0}], hojas: ['Ene', 'Feb', 'Mar', 'Resumen', 'PQ'],
          celdas: [...tabla('A1', [['Fecha', 'Producto', 'Monto'], ...ENE, ...FEB, ...MAR], {derecha: [2]}),
            {ref: 'E1', valor: 'SUMAR.SI Café', desde: 'cafe'}, {ref: 'F1', valor: 770, desde: 'cafe', ...VERDE}, {ref: 'E2', valor: 'SUMA', desde: 'general'}, {ref: 'F2', valor: '1.970', desde: 'general', ...VERDE}],
          resaltes: [{rango: 'A8:C10', desde: 'marzo', color: '#1E9E4A'}]}},
      ],
    },
    '12': {
      paso: {n: 'ABRIL', prefijo: '📅', texto: 'Llega un mes nuevo'},
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Llega abril (2 ventas)',
          izq: {titulo: 'APILARV', icono: 'fluent-emoji:pencil', color: 'rojo', items: [{texto: 'Sigue con 9 filas: hay que editarla', desde: 'nueve', icono: '✗'}]},
          der: {titulo: 'Power Query', icono: 'fluent-emoji:hourglass-not-done', color: 'amarillo', desde: 'tambien', items: [{texto: 'También 9 filas… por ahora', desde: 'tambien', icono: '⏳'}]}},
        {en: 'olvida', capa: true, tipo: 'pildora', texto: 'El paso que todo el mundo olvida…', abajo: true},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:counterclockwise-arrows-button', titulo: 'Datos › Actualizar todo', texto: 'Power Query no se actualiza solo.', color: 'azul'},
        {en: 'once', tipo: 'cifra', valor: '9 → 11 filas', texto: 'Total 2.510 · sin tocar la consulta', color: 'verde', sfx: 'sfx:exito'},
        {en: 'nadie', capa: true, tipo: 'pildora', texto: '⚠️ Si nadie presiona Actualizar: datos viejos', abajo: true},
      ],
    },
    '14': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: 'Una vez: fórmula · cada mes: Power Query', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: 'La fórmula falló en silencio; PQ no', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: 'Riesgo de PQ: olvidar Actualizar', icono: 'fluent-emoji:warning', desde: 'errores'},
        {titulo: 'Calidad', texto: 'Cada paso queda registrado', icono: 'fluent-emoji:memo', desde: 'calidad'},
      ]}],
    },
    '15': {
      bloques: [{en: 0, tipo: 'lista', titulo: '¿Cuándo usar fórmulas?', items: [
        {texto: 'Pocos datos', desde: 'pocos', icono: 'fluent-emoji:small-blue-diamond'},
        {texto: 'Estructura que no cambia', desde: 'estructura', icono: 'fluent-emoji:brick'},
        {texto: 'Resultado al instante, mientras escribes', desde: 'instante', icono: 'fluent-emoji:high-voltage'},
        {texto: 'Cálculos dentro del mismo libro', desde: 'resumen', icono: 'vscode-icons:file-type-excel'},
      ]}],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: '¿Cuándo usar Power Query?', items: [
          {texto: 'Archivos nuevos cada mes', desde: 'archivos', icono: 'fluent-emoji:file-folder'},
          {texto: 'Columnas que cambian de orden', desde: 'columnas', icono: 'fluent-emoji:shuffle-tracks-button'},
          {texto: 'La misma limpieza una y otra vez', desde: 'limpiar', icono: 'fluent-emoji:broom'},
          {texto: 'Muchos datos', desde: 'muchos', icono: 'fluent-emoji:card-file-box'},
        ]},
        {en: 'propiedades', capa: true, tipo: 'pildora', texto: '⚙️ Propiedades › Actualizar al abrir el archivo', abajo: true},
      ],
    },
    '17': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Lo mejor de los dos', items: [
        {icono: 'fluent-emoji:inbox-tray', texto: 'Power Query trae y limpia', desde: 'traer'},
        {icono: 'fluent-emoji:sparkles', texto: 'Tabla limpia', desde: 'encima'},
        {icono: 'fluent-emoji:bar-chart', texto: 'Fórmulas para el informe', desde: 'informe'},
      ]}],
    },
    '18': aporte('Mi regla de tres', 'Si una tarea la voy a repetir más de tres veces, la paso a Power Query.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Revisar totales parciales', desde: 'parciales'}, {texto: 'Power Query para lo que se repite', desde: 'repite'}],
          [{texto: 'Copiar y pegar meses a mano', desde: 'copiar'}, {texto: 'Unir por posición sin revisar', desde: 'unir'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Tres tablas, una con las columnas en otro orden. Únelas con APILARV y con Power Query y compara un total parcial.', color: 'magenta'}],
    },
    '21': debate('¿Fórmulas o Power Query?'),
    '22': canalYTienda('naranja'),
    '23': cierre('¿Puedes confiar en los colores de Excel?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: 'EL TOTAL', color: 'blanco', tamano: 170}, {texto: 'CUADRABA', color: 'amarillo', tamano: 170}, {texto: 'EL CAFÉ NO', color: 'blanco', tamano: 150}], 'fluent-emoji:hot-beverage'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Resumen.xlsx', anchos: [310, 300, 220], filas: 6,
            celdas: [...tablaV('A1', [['Fecha', 'Producto', 'Monto'], ['1/01/2025', 'Café', 300], ['1/02/2025', 'Café', 200], ['Té', 45717, 150], ['Café', 45724, 270]]),
              {ref: 'A5', valor: 'Café', desde: 'posicion', ...ROJO}, {ref: 'B5', valor: 45724, desde: 'posicion', ...ROJO}],
            notas: [{texto: 'APILARV une por posición', desde: 'posicion'}, {texto: 'Café = 500 (real 770) ✗', desde: 'quinientos', color: '#B3261E'}, {texto: 'Power Query combina por nombre ✓', desde: 'cambio', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: 'AGREGUÉ', color: 'blanco', tamano: 170}, {texto: 'ABRIL…', color: 'amarillo', tamano: 190}, {texto: 'Y NO APARECIÓ', color: 'blanco', tamano: 130}], 'fluent-emoji:calendar'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'No se actualiza solo', items: [
            {texto: 'Datos › Actualizar todo', desde: 'presionar', icono: 'fluent-emoji:counterclockwise-arrows-button'},
            {texto: '9 → 11 filas, sin tocar la consulta', desde: 'hacerlo', icono: 'fluent-emoji:check-mark-button'},
            {texto: 'Propiedades › Actualizar al abrir', desde: 'propiedades', icono: 'fluent-emoji:gear'},
          ]},
        ]),
        '03': ctaV('noche'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿FÓRMULAS', color: 'blanco', tamano: 160}, {texto: 'O POWER', color: 'amarillo', tamano: 170}, {texto: 'QUERY?', color: 'amarillo', tamano: 190}],
    fondo: 'oscuro',
    apoyoA: 'der',
    insignia: 'PRUEBA REAL',
    sticker: '500 vs 770',
    marco: '#1E9E4A',
    filas: [['Café', 'Total'], ['APILARV', '500 ✗'], ['Power Query', '770 ✓']],
    resaltarFila: 1,
  },
};
