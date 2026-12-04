import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/excel-vs-google-sheets/manifest.json';
import m1 from '../../../public/edwin-o/excel-vs-google-sheets/short-1/manifest.json';
import m2 from '../../../public/edwin-o/excel-vs-google-sheets/short-2/manifest.json';
import {aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales (28 nov 2026): codigo/resultados_sheets.txt (Google Sheets) y codigo/resultados_excel.txt (Excel 365 por COM) */
const XL = 'vscode-icons:file-type-excel';
const GS = 'simple-icons:googlesheets';
const F = '=INDICE(ORDENAR(FILTRAR(A2:D13;B2:B13="Norte");4;-1);1;4)';
const V: (string | number)[][] = [
  ['Ana', 'Norte', 'Café', 300], ['Luis', 'Sur', 'Té', 120], ['Marta', 'Norte', 'Pan', 450], ['Pedro', 'Centro', 'Café', 80],
  ['Ana', 'Norte', 'Té', 200], ['Sofía', 'Sur', 'Café', 510], ['Luis', 'Sur', 'Pan', 90], ['Juan', 'Centro', 'Té', 330],
  ['Marta', 'Norte', 'Café', 150], ['Pedro', 'Centro', 'Pan', 270], ['Sofía', 'Sur', 'Té', 60], ['Juan', 'Centro', 'Café', 400],
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'excel-vs-google-sheets',
  id: 'EdwinO-ExcelVsSheets',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La misma fórmula', formula: F},
        {en: 'cuatrocientos', tipo: 'comparar', titulo: 'Mismos datos, misma fórmula',
          izq: {titulo: 'Excel', icono: XL, color: 'verde', items: [{texto: '450', desde: 'cuatrocientos', icono: '='}]},
          der: {titulo: 'Google Sheets', icono: GS, color: 'rojo', desde: 'ciento', items: [{texto: '150', desde: 'ciento', icono: '='}]}},
        {en: 'error', capa: true, tipo: 'pildora', texto: 'Ninguno mostró un error', abajo: true},
      ],
    },
    '02': presentacion(22, {titulo: 'Quédate hasta el final', texto: 'Por qué esa fórmula da dos resultados distintos.', icono: 'fluent-emoji:shuffle-tracks-button'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'Dos herramientas que crecen', items: [
          {fecha: 'jun 2025', texto: 'Google Sheets: función AI (Gemini en una celda)', desde: 'junio', icono: GS},
          {fecha: 'sep 2026', texto: 'Sheets: hasta 20 millones de celdas por archivo', desde: 'septiembre', icono: GS},
          {fecha: 'Excel', texto: '1.048.576 filas × 16.384 columnas por hoja', desde: 'excel', icono: XL},
        ]},
      ],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Cada vez más empresas usan las dos', items: [
        {icono: GS, texto: 'Comercial en Sheets', desde: 'comercial'},
        {icono: XL, texto: 'Contabilidad en Excel', desde: 'contabilidad'},
        {icono: 'fluent-emoji:counterclockwise-arrows-button', texto: 'Los archivos van y vienen', desde: 'vienen'},
      ]}, {en: 'significa', capa: true, tipo: 'pildora', texto: 'Se escribe igual ≠ hace lo mismo', abajo: true}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: '12 ventas en los dos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas', hoja: 'Hoja 1', columnas: 4, anchos: {A: 160, B: 140, C: 140, D: 120}, filas: 14, altoFila: 26, celdas: tabla('A1', [['Vendedor', 'Zona', 'Producto', 'Monto'], ...V], {derecha: [3]})}},
        {en: 'sesenta', capa: true, tipo: 'pildora', texto: 'SUMA = 2.960 en Excel y en Sheets', abajo: true},
        {en: 'gratis', tipo: 'tarjeta', icono: 'fluent-emoji:man-office-worker', titulo: 'El jefe', texto: '«Sheets es gratis y todos lo editan al mismo tiempo. ¿Para qué pagamos Excel?»', color: 'azul'},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: '17 fórmulas en Google Sheets, las mismas en Excel', desde: 'diecisiete', icono: 'fluent-emoji:test-tube'},
        {texto: 'Comunes, modernas y exclusivas de cada uno', desde: 'comunes', icono: 'fluent-emoji:books'},
        {texto: 'Resultado tal cual, sin complementos', desde: 'anote', icono: 'fluent-emoji:memo'},
      ]}],
    },
    '07': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Funcionan igual en los dos ✓', items: [
          {titulo: 'SUMA', texto: '2.960 · 2.960', icono: 'fluent-emoji:check-mark-button', desde: 'suma'},
          {titulo: 'UNICOS', texto: '6 · 6', icono: 'fluent-emoji:check-mark-button', desde: 'unicos'},
          {titulo: 'BUSCARX · LET · APILARV', texto: '80 · 10 · 6', icono: 'fluent-emoji:check-mark-button', desde: 'buscar'},
          {titulo: 'Expresiones regulares', texto: '"P-205" → 205', icono: 'fluent-emoji:check-mark-button', desde: 'expresiones'},
        ]},
        {en: 'curioso', capa: true, tipo: 'pildora', texto: 'Sheets también aceptó =SUMA() en español', abajo: true},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La fórmula del principio', formula: F, partes: [
          {texto: 'FILTRAR(A2:D13;B2:B13="Norte")', nota: 'Ventas de la zona Norte', desde: 'filtro'},
          {texto: '-1', nota: 'Ordenar por monto con -1', desde: 'menos'},
          {texto: '1;4', nota: 'El primer monto', desde: 'primer'},
        ]},
        {en: 'excel', tipo: 'comparar', titulo: 'El primer monto',
          izq: {titulo: 'Excel', icono: XL, color: 'verde', items: [{texto: '450 (de mayor a menor)', desde: 'cuatrocientos', icono: '✓'}]},
          der: {titulo: 'Google Sheets', icono: GS, color: 'rojo', desde: 'ciento', items: [{texto: '150 (el más pequeño)', desde: 'ciento', icono: '≠'}]}},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'El tercer argumento',
          izq: {titulo: 'Excel · ORDENAR', icono: XL, color: 'azul', items: [{texto: '1 = ascendente · -1 = descendente', desde: 'orden', icono: '↕'}, {texto: 'Con FALSO → #¡VALOR!', desde: 'valor', icono: '✗'}]},
          der: {titulo: 'Sheets · SORT', icono: GS, color: 'naranja', desde: 'pregunta', items: [{texto: '¿Ascendente? sí / no', desde: 'pregunta', icono: '?'}, {texto: '-1 cuenta como «sí»', desde: 'cero', icono: '!'}, {texto: 'Con FALSO → 450', desde: 'falso', icono: '✓'}]}},
      ],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Solo en Excel (en Sheets: #NAME?)', items: [
          {titulo: 'TOMAR', texto: 'Excel: 400', icono: XL, desde: 'tomar'},
          {titulo: 'AGRUPARPOR', texto: 'Excel: 4 filas', icono: XL, desde: 'agrupar'},
          {titulo: 'PIVOTARPOR', texto: 'Excel: 5 filas', icono: XL, desde: 'pivotar'},
          {titulo: 'TEXTOANTES', texto: 'Excel: «Ana»', icono: XL, desde: 'texto'},
        ]},
        {en: 'power', capa: true, tipo: 'pildora', texto: '+ Power Query y Power Pivot', abajo: true},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Solo en Sheets (en Excel: #¿NOMBRE?)', items: [
          {titulo: 'QUERY', texto: 'Consulta tipo SQL → 1.080', icono: GS, desde: 'query'},
          {titulo: 'GOOGLETRANSLATE', texto: '«hoja de cálculo» → spreadsheet', icono: GS, desde: 'translate'},
          {titulo: 'GOOGLEFINANCE', texto: 'Dólar en el momento', icono: GS, desde: 'finance'},
          {titulo: 'AI', texto: '«510» → «Alto»', icono: 'fluent-emoji:robot', desde: 'clasifico'},
        ]},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'En el Excel de la prueba', formula: '=COPILOT("Clasifica como alto o bajo";510)', partes: [{texto: 'COPILOT', nota: '#¿NOMBRE? · requiere una licencia con Copilot', desde: 'licencia'}]},
        {en: 'alcance', capa: true, tipo: 'pildora', texto: 'Hoy, Sheets lo pone más al alcance', abajo: true},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: '17 fórmulas', items: [
          {titulo: '7', texto: 'Iguales en los dos', icono: 'fluent-emoji:check-mark-button', desde: 'siete'},
          {titulo: '4', texto: 'Solo en Excel', icono: XL, desde: 'excel'},
          {titulo: '4', texto: 'Solo en Sheets', icono: GS, desde: 'sheets'},
          {titulo: '2', texto: 'ORDENAR: distinto significado', icono: 'fluent-emoji:warning', desde: 'ordenar'},
        ]},
        {en: 'peligrosa', capa: true, tipo: 'pildora', texto: '⚠️ La más peligrosa: resultado distinto, sin aviso', abajo: true},
      ],
    },
    '14': {
      bloques: [{en: 0, tipo: 'lista', titulo: '¿Cuándo Google Sheets?', items: [
        {texto: 'Muchas personas editando a la vez', desde: 'personas', icono: 'fluent-emoji:busts-in-silhouette'},
        {texto: 'Datos de formularios o de internet', desde: 'formularios', icono: 'fluent-emoji:globe-with-meridians'},
        {texto: 'Equipos que ya trabajan con Google', desde: 'equipo', icono: GS},
        {texto: 'Empezar sin costo', desde: 'costo', icono: 'fluent-emoji:money-with-wings'},
      ]}],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: '¿Cuándo Excel?', items: [
          {texto: 'Muchos datos', desde: 'muchos', icono: 'fluent-emoji:card-file-box'},
          {texto: 'Power Query y Power Pivot', desde: 'power', icono: 'fluent-emoji:gear'},
          {texto: 'AGRUPARPOR y PIVOTARPOR', desde: 'agrupar', icono: XL},
          {texto: 'Macros y trabajo sin conexión', desde: 'macros', icono: 'fluent-emoji:robot'},
        ]},
        {en: 'justo', capa: true, tipo: 'pildora', texto: 'Excel para la web: gratis con cuenta de Microsoft · coedición en OneDrive', abajo: true},
      ],
    },
    '16': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Si tu archivo viaja entre los dos', items: [
        {texto: 'Revisa las fórmulas que ordenan', desde: 'ordenan', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Busca errores de nombre', desde: 'busca', icono: 'fluent-emoji:keycap-2'},
        {texto: 'Compara dos totales antes y después', desde: 'compara', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Decide cuál es el archivo oficial', desde: 'oficial', icono: 'fluent-emoji:keycap-4'},
      ]}],
    },
    '17': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'comparar', titulo: 'La herramienta según la tarea',
        izq: {titulo: 'Colaborar', icono: GS, color: 'verde', items: [{texto: 'Algo sencillo, en equipo → Sheets', desde: 'colaborar', icono: '✓'}]},
        der: {titulo: 'Analizar y automatizar', icono: XL, color: 'verde', desde: 'analizar', items: [{texto: 'Limpiar, analizar, automatizar → Excel', desde: 'analizar', icono: '✓'}]}}],
    },
    '18': aporte('Sheets en clase, Excel para lo serio', 'Con mis estudiantes uso Sheets para las actividades en grupo; el trabajo serio lo paso a Excel.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Excel para analizar y automatizar', desde: 'analizar'}, {texto: 'Sheets para colaborar', desde: 'colaborar'}, {texto: 'Revisar fórmulas al cambiar de programa', desde: 'revisar'}],
          [{texto: 'Elegir por costumbre', desde: 'costumbre'}, {texto: 'Mover archivos como si fueran iguales', desde: 'mover'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Cinco números en Excel y en Sheets, ORDENAR con -1 en los dos. Compara.', color: 'magenta'}],
    },
    '21': debate('¿Excel, Google Sheets o los dos?'),
    '22': canalYTienda('azul'),
    '23': cierre('¿Por qué tus archivos son un desastre?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'oscuro',
      escenas: {
        '01': gancho([{texto: 'EXCEL: 450', color: 'blanco', tamano: 170}, {texto: 'SHEETS: 150', color: 'amarillo', tamano: 170}], 'fluent-emoji:shuffle-tracks-button', 'Misma fórmula, mismos datos'),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: 'Excel · ORDENAR(…;-1)', texto: '-1 = de mayor a menor → 450', icono: XL, color: 'verde'},
            abajo: {titulo: 'Sheets · SORT(…;-1)', texto: '¿Ascendente? -1 = sí → 150', icono: GS, color: 'rojo', desde: 'pregunta'}},
          {en: 'revisa', capa: true, tipo: 'pildora', texto: 'Revisa las fórmulas que ordenan', abajo: true},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: '17 FÓRMULAS', color: 'amarillo', tamano: 170}, {texto: 'EXCEL VS', color: 'blanco', tamano: 150}, {texto: 'SHEETS', color: 'blanco', tamano: 170}], 'fluent-emoji:balance-scale'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Solo en Sheets', items: [{texto: 'QUERY · GOOGLETRANSLATE', desde: 'query', icono: GS}, {texto: 'GOOGLEFINANCE · AI', desde: 'finance', icono: GS}]},
          {en: 'excel#2', tipo: 'lista', titulo: 'Solo en Excel', items: [{texto: 'TOMAR · AGRUPARPOR', desde: 'tomar', icono: XL}, {texto: 'PIVOTARPOR · TEXTOANTES', desde: 'pivotar', icono: XL}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'EXCEL', color: 'blanco', tamano: 190}, {texto: 'VS', color: 'amarillo', tamano: 150}, {texto: 'SHEETS', color: 'blanco', tamano: 190}],
    fondo: 'oscuro',
    apoyoA: 'der',
    insignia: '17 FÓRMULAS',
    sticker: '450 ≠ 150',
    marco: '#1E9E4A',
    formula: '=ORDENAR(…;4;-1)',
    filas: [['Misma fórmula', 'Resultado'], ['Excel', '450 ✓'], ['Google Sheets', '150 ✗']],
    resaltarFila: 2,
  },
};
