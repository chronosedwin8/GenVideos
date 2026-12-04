import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/excel-no-es-base-datos/manifest.json';
import m1 from '../../../public/edwin-o/excel-no-es-base-datos/short-1/manifest.json';
import m2 from '../../../public/edwin-o/excel-no-es-base-datos/short-2/manifest.json';
import {aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales: canales/edwin-o/episodios/excel-no-es-base-datos/codigo/resultados_com.txt (Excel 365 por COM y SQLite con Python) */
const DB = 'fluent-emoji:card-file-box';

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'excel-no-es-base-datos',
  id: 'EdwinO-NoEsBaseDatos',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cifra', valor: '1.100.000', texto: 'ventas en el archivo', color: 'azul'},
        {en: 'cincuenta', tipo: 'cifra', valor: '−51.425', texto: 'ventas que Excel dejó por fuera', color: 'rojo', sfx: 'sfx:error'},
        {en: 'pruebas', capa: true, tipo: 'pildora', texto: '🧪 Excel vs base de datos, con pruebas', abajo: true},
      ],
    },
    '02': presentacion(29, {titulo: 'Quédate hasta el final', texto: 'Una base de datos gratuita que cargó todo en 6 segundos.', icono: DB}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:laboratorio-pipeta', titulo: 'Inglaterra · octubre de 2020', texto: '15.841 casos de covid no incluidos en los reportes diarios (25 sep–2 oct)', lado: 'izq'},
        {en: 'antiguo', tipo: 'cifra', valor: '≈ 65.000', texto: 'filas: el límite del formato antiguo de Excel', color: 'rojo'},
        {en: 'grande', capa: true, tipo: 'pildora', texto: 'No fue una fórmula: fue usar Excel para algo que le quedaba grande', abajo: true},
      ],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Funciona… hasta que no', items: [
        {icono: 'fluent-emoji:chart-increasing', texto: 'Cada mes, más filas', desde: 'filas'},
        {icono: 'fluent-emoji:busts-in-silhouette', texto: 'Más personas escribiendo', desde: 'personas'},
        {icono: 'fluent-emoji:file-folder', texto: 'Copias «final_v3»', desde: 'copias'},
      ]}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: '1,1 millones de ventas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'ventas_1100000.csv', hoja: 'ventas', columnas: 3, anchos: {A: 220, B: 160, C: 140}, filas: 7, altoFila: 32,
          celdas: tabla('A1', [['Venta', 'Zona', 'Monto'], ['V-0000000', 'Norte', 10], ['V-0000001', 'Sur', 47], ['V-0000002', 'Centro', 84], ['…', '…', '…'], ['V-1099999', 'Norte', 773]], {derecha: [2]})}},
        {en: 'abrelo', capa: true, tipo: 'pildora', texto: '«Ábrelo en Excel y dime cuánto vendimos por zona»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Tres pruebas', items: [
        {texto: 'Abrir 1,1 millones de filas en Excel', desde: 'abrir', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Guardar 70.000 ventas en .xls', desde: 'guardar', icono: 'fluent-emoji:keycap-2'},
        {texto: 'Lo mismo en SQLite (gratuita)', desde: 'sqlite', icono: 'fluent-emoji:keycap-3'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'El límite de filas'},
      bloques: [
        {en: 0, tipo: 'cifra', valor: '1.048.576', texto: 'filas por hoja: el límite de Excel', color: 'azul'},
        {en: 'restantes', tipo: 'cifra', valor: '51.425', texto: 'ventas que no se cargaron · el total por zona queda incompleto', color: 'rojo'},
        {en: 'tardo', capa: true, tipo: 'pildora', texto: '⏱️ Más de 3 minutos para abrir', abajo: true},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'El formato antiguo'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:floppy-disk', titulo: 'Guardar como › Libro de Excel 97-2003 (.xls)', texto: '70.000 ventas', color: 'azul'},
        {en: 'volvi', tipo: 'cifra', valor: '65.535', texto: 'ventas al volver a abrir · se perdieron 4.465', color: 'rojo'},
        {en: 'limite', capa: true, tipo: 'pildora', texto: 'Límite del .xls: 65.536 filas (con el encabezado)', abajo: true},
      ],
    },
    '09': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'Una base de datos'},
      bloques: [
        {en: 0, tipo: 'terminal', titulo: 'SQLite', lineas: [
          {texto: 'CREATE TABLE ventas (venta TEXT PRIMARY KEY, zona TEXT, monto INTEGER)', desde: 0},
          {texto: '1.100.000 ventas cargadas en 6,2 s', desde: 'segundos', color: '#4ADE80'},
          {texto: 'SELECT zona, COUNT(*), SUM(monto) FROM ventas GROUP BY zona', desde: 'consulta'},
          {texto: 'Centro 366.666 · Norte 366.667 · Sur 366.667 · 1,1 s', desde: 'segundo', color: '#4ADE80'},
        ]},
      ],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'terminal', titulo: 'SQLite', lineas: [
          {texto: "INSERT INTO ventas VALUES ('V-0000001', 'Norte', 5)", desde: 'intente'},
          {texto: 'UNIQUE constraint failed: ventas.venta  → rechazada', desde: 'rechazo', color: '#FF6B6B'},
        ]},
        {en: 'excel', capa: true, tipo: 'pildora', texto: 'En Excel: la venta repetida entra sin aviso', abajo: true},
      ],
    },
    '11': {
      bloques: [{en: 0, tipo: 'comparar', titulo: 'Cada herramienta, su trabajo',
        izq: {titulo: 'Excel', icono: 'vscode-icons:file-type-excel', color: 'verde', items: [{texto: 'Analizar, explorar, calcular, presentar', desde: 'analizar', icono: '✓'}]},
        der: {titulo: 'Base de datos', icono: DB, color: 'azul', desde: 'guardar', items: [{texto: 'Guardar, proteger, muchos usuarios, millones de filas', desde: 'guardar', icono: '✓'}]}}],
    },
    '12': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: 'Excel: +3 min para abrir · SQLite: 6 s', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: '51.425 fuera · .xls: −4.465', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: 'La base rechazó un duplicado', icono: 'fluent-emoji:shield', desde: 'errores'},
        {titulo: 'Calidad', texto: 'Ya no era la herramienta correcta', icono: 'fluent-emoji:hammer-and-wrench', desde: 'calidad'},
      ]}],
    },
    '13': {
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:chart-increasing', titulo: 'Señal 1: el tamaño', texto: 'Cientos de miles de filas · minutos para abrir · «Excel no responde»', color: 'naranja'}],
    },
    '14': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Señales 2 a 5', items: [
        {texto: 'Varias personas escriben a la vez', desde: 'dos', icono: 'fluent-emoji:busts-in-silhouette'},
        {texto: 'Necesitas saber quién cambió qué', desde: 'tres', icono: 'fluent-emoji:detective'},
        {texto: 'Los datos alimentan otros sistemas', desde: 'cuatro', icono: 'fluent-emoji:gear'},
        {texto: 'Varias copias y ninguna es «la buena»', desde: 'cinco', icono: 'fluent-emoji:file-folder'},
      ]}],
    },
    '15': {
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:inbox-tray', titulo: 'El paso intermedio', texto: 'Power Query › Cargar en › Crear solo conexión + Agregar al modelo de datos → tablas dinámicas sobre millones de filas', color: 'azul'}],
    },
    '16': {
      bloques: [{en: 0, tipo: 'comparar', titulo: '¿SQL o Power BI?',
        izq: {titulo: 'SQL · base de datos', icono: DB, color: 'azul', items: [{texto: 'Guardar y consultar', desde: 'sql', icono: '✓'}, {texto: 'Gratis: SQLite', desde: 'sqlite', icono: '$0'}]},
        der: {titulo: 'Power BI', icono: 'fluent-emoji:bar-chart', color: 'naranja', desde: 'power', items: [{texto: 'Analizar y presentar tableros', desde: 'power', icono: '✓'}, {texto: 'Gratis: Power BI Desktop', desde: 'desktop', icono: '$0'}]}}],
    },
    '17': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Lo que te llevas de Excel', items: [
        {texto: 'Power Query: el mismo en Power BI', desde: 'mismo', icono: 'fluent-emoji:inbox-tray'},
        {texto: 'Tablas dinámicas → tableros', desde: 'dinamicas', icono: 'fluent-emoji:counterclockwise-arrows-button'},
        {texto: 'Una fila por registro, una columna por dato', desde: 'registro', icono: 'fluent-emoji:straight-ruler'},
      ]}],
    },
    '18': aporte('A veces no se arregla: se migra', 'Cuando un Excel ya no abre, a veces la mejor solución es pasar los datos a una base de datos y dejar Excel para el análisis.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Excel para analizar', desde: 'analizar'}, {texto: 'Power Query y modelo de datos', desde: 'modelo'}, {texto: 'Pensar en tablas', desde: 'pensar'}],
          [{texto: 'Una hoja como base de datos gigante', desde: 'hoja'}, {texto: 'Guardar en .xls', desde: 'guardar'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Tu archivo más grande: ¿cuántas filas? ¿cuántas personas lo editan? ¿cuántas copias hay?', color: 'magenta'}],
    },
    '21': debate('¿Cuántas filas tiene tu archivo más grande?'),
    '22': canalYTienda('noche'),
    '23': cierre('Procesos que deberían estar automatizados'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: '−51.425', color: 'amarillo', tamano: 200}, {texto: 'VENTAS', color: 'blanco', tamano: 180}], 'vscode-icons:file-type-excel', 'que Excel dejó por fuera'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: '1.048.576', texto: 'filas por hoja: el límite de Excel', icono: 'vscode-icons:file-type-excel'},
          {en: 'sqlite', tipo: 'cifra', valor: '6 s', texto: 'SQLite cargó el 1,1 millón completo', icono: DB},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: '70.000', color: 'blanco', tamano: 200}, {texto: '→ 65.535', color: 'amarillo', tamano: 190}], 'fluent-emoji:floppy-disk', 'Guardé en .xls'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: '65.536', texto: 'filas: el límite del formato .xls', icono: 'fluent-emoji:floppy-disk'},
          {en: 'inglaterra', tipo: 'cifra', valor: '15.841', texto: 'casos de covid sin reportar (Inglaterra, 2020)', icono: 'fluent-emoji:warning'},
          {en: 'siempre', capa: true, tipo: 'pildora', texto: 'Guarda siempre en .xlsx', abajo: true},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'EXCEL', color: 'blanco', tamano: 190}, {texto: 'NO ES UNA', color: 'blanco', tamano: 150}, {texto: 'BASE DE DATOS', color: 'amarillo', tamano: 140}],
    fondo: 'noche',
    apoyoA: 'der',
    insignia: '1,1 MILLONES DE FILAS',
    sticker: '−51.425 ventas',
    marco: '#E53935',
    figura: 'fluent-emoji:card-file-box',
  },
};
