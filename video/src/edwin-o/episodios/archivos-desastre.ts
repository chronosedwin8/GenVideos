import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/archivos-desastre/manifest.json';
import m1 from '../../../public/edwin-o/archivos-desastre/short-1/manifest.json';
import m2 from '../../../public/edwin-o/archivos-desastre/short-2/manifest.json';
import {ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, veredicto} from './sinfiltros/ayudas';

/* Mediciones reales en Excel 365 (COM): canales/edwin-o/episodios/archivos-desastre/codigo/resultados_com.txt (20.000 ventas; mediana de 5 ediciones) */
const MUESTRA = tabla('A1', [['Venta', 'Zona', 'Producto', 'Monto', 'Acumulado'], ['V-00000', 'Sur', 'Café', 512, 512], ['V-00001', 'Norte', 'Té', 98, 610], ['V-00002', 'Centro', 'Pan', 734, 1344], ['V-00003', 'Sur', 'Té', 251, 1595]], {derecha: [3, 4]});
const H = {archivo: 'Ventas 2027.xlsx', hoja: 'Datos', columnas: 6, anchos: {A: 160, B: 130, C: 130, D: 120, E: 160, F: 120}, filas: 8, altoFila: 30};

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'archivos-desastre',
  id: 'EdwinO-ArchivosDesastre',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿POR QUÉ ES', color: 'blanco', tamano: 150}, {texto: 'TAN LENTO?', color: 'amarillo', tamano: 190}]},
        {en: 'cuatro', tipo: 'cifra', valor: '4.438 ms', texto: 'al escribir en una celda que nadie usa', color: 'rojo'},
        {en: 'seis', tipo: 'cifra', valor: '6 ms', texto: 'el mismo archivo, con otra fórmula', color: 'verde'},
      ],
    },
    '02': presentacion(23, {titulo: 'Quédate hasta el final', texto: 'El botón que Excel agregó para limpiar archivos pesados.', icono: 'fluent-emoji:broom'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:escritorio-desordenado', titulo: 'Raymond Panko · Universidad de Hawái', texto: 'Auditorías de hojas de cálculo, 1995–2007', lado: 'izq'},
        {en: 'ochenta', tipo: 'cifra', valor: '88 %', texto: 'de 113 hojas auditadas tenía al menos un error', color: 'rojo'},
        {en: 'desordenado', capa: true, tipo: 'pildora', texto: 'Más desorden → más fácil que un error se esconda', abajo: true},
      ],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'El desorden se acumula', items: [
        {icono: 'fluent-emoji:artist-palette', texto: 'Un formato por aquí', desde: 'formato'},
        {icono: 'fluent-emoji:triangular-ruler', texto: 'Una fórmula por allá', desde: 'formula'},
        {icono: 'fluent-emoji:page-facing-up', texto: 'La hoja auxiliar que nadie borra', desde: 'auxiliar'},
        {icono: 'fluent-emoji:snail', texto: 'Un día: lento, pesado e intocable', desde: 'tarda'},
      ]}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: '20.000 ventas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: MUESTRA.filter((c) => !c.ref.startsWith('E'))}},
        {en: 'pesa', capa: true, tipo: 'pildora', texto: '535 KB · Ctrl+Fin → D20001', abajo: true},
        {en: 'abria', tipo: 'tarjeta', icono: 'fluent-emoji:man-office-worker', titulo: 'El jefe', texto: '«Antes abría rápido. Ahora cada vez que escribo algo se congela.»', color: 'azul'},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: '4 hábitos comunes, uno por uno', desde: 'habitos', icono: 'fluent-emoji:repeat-button'},
        {texto: 'Peso del archivo (KB)', desde: 'peso', icono: 'fluent-emoji:balance-scale'},
        {texto: 'Tiempo de recálculo al escribir', desde: 'tiempo', icono: 'fluent-emoji:stopwatch'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'HÁBITO', texto: 'Funciones volátiles'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=SUMA($D$2:D2)', celdas: MUESTRA, seleccion: [{celda: 'E3', desde: 'acumulados'}]}},
        {en: 'indirecto', tipo: 'formula', titulo: 'El mismo resultado… con INDIRECTO', formula: '=SUMA(INDIRECTO("D2:D"&FILA()))', partes: [{texto: 'INDIRECTO', nota: 'Función volátil', desde: 'indirecto'}]},
        {en: 'misma', tipo: 'barras', titulo: 'Escribir en una celda cualquiera (ms)', items: [{etiqueta: 'SUMA($D$2:D2)', valor: 6}, {etiqueta: 'INDIRECTO', valor: 4438}]},
        {en: 'ochocientas', capa: true, tipo: 'pildora', texto: '⚠️ Más de 800 veces más lento', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Funciones volátiles', items: [
          {titulo: 'INDIRECTO', texto: 'Se recalcula con cualquier cambio', icono: 'fluent-emoji:high-voltage', desde: 'indirecto'},
          {titulo: 'DESREF · HOY · AHORA · ALEATORIO', texto: 'También volátiles', icono: 'fluent-emoji:high-voltage', desde: 'desref'},
          {titulo: 'Con fórmulas sencillas', texto: 'DESREF 21 ms · HOY 14 ms', icono: 'fluent-emoji:check-mark-button', desde: 'sencillas'},
        ]},
        {en: 'pesados', capa: true, tipo: 'pildora', texto: 'El problema: volátil + cálculo pesado + miles de filas', abajo: true},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'HÁBITO', texto: 'Formato por todas partes'},
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Peso del archivo (KB)', items: [{etiqueta: 'Limpio', valor: 535}, {etiqueta: 'Columnas A:Z completas', valor: 544}, {etiqueta: 'Bloque 100.000 × 26', valor: 6950}]},
        {en: 'trece', capa: true, tipo: 'pildora', texto: '13 veces más pesado… sin un solo dato nuevo', abajo: true},
      ],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Cómo lo guarda Excel',
          izq: {titulo: 'Columna completa', icono: 'fluent-emoji:check-mark-button', color: 'verde', items: [{texto: 'Una sola instrucción para la columna', desde: 'instruccion', icono: '✓'}]},
          der: {titulo: 'Bloque de celdas', icono: 'fluent-emoji:cross-mark', color: 'rojo', desde: 'bloque', items: [{texto: 'Celda por celda', desde: 'celda', icono: '✗'}]}},
        {en: 'tabla', capa: true, tipo: 'pildora', texto: 'Mejor aún: una Tabla (formato solo donde hay datos)', abajo: true},
      ],
    },
    '11': {
      paso: {n: 3, prefijo: 'HÁBITO', texto: 'La celda olvidada'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, primeraCol: 'H', columnas: 2, anchos: {H: 260, I: 260}, filas: 4, celdas: [{ref: 'H1', valor: 'prueba', desde: 'palabra', hasta: 'borre'}],
          globos: [{a: 'H1', texto: 'Fila 1.048.000', desde: 'palabra'}]}},
        {en: 'fin', tipo: 'cifra', valor: 'Ctrl+Fin → H1048000', texto: 'aunque la celda está vacía', color: 'rojo'},
        {en: 'considera', capa: true, tipo: 'pildora', texto: 'Con un relleno blanco: rango usado A1:H1048000', abajo: true},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'El arreglo', items: [
          {texto: 'Selecciona las filas sobrantes, de la primera vacía al final', desde: 'selecciona', icono: 'fluent-emoji:keycap-1'},
          {texto: 'Clic derecho › Eliminar (no «Borrar»)', desde: 'eliminar', icono: 'fluent-emoji:keycap-2'},
          {texto: 'Igual con las columnas · Guardar', desde: 'columnas', icono: 'fluent-emoji:keycap-3'},
        ]},
        {en: 'volvio', capa: true, tipo: 'pildora', texto: '✅ Rango usado: A1:D20001 otra vez', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '13': {
      paso: {n: 4, prefijo: 'HÁBITO', texto: 'Nombres rotos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas 2027.xlsx', hoja: 'Administrador de nombres', columnas: 3, anchos: {A: 220, B: 260, C: 320}, filas: 7, altoFila: 32,
          celdas: [...tabla('A1', [['Nombre', 'Se refiere a', 'Fórmula que lo usa'], ['Tasa_0', '=#¡REF!$A$1', ''], ['Tasa_1', '=#¡REF!$A$1', ''], ['Tasa_2', '=#¡REF!$A$1', ''], ['Tasa_3', '=#¡REF!$A$1', '=Tasa_3*2'], ['… (25)', '', '']], {desde: 'borre'}),
            {ref: 'C5', valor: '#¡REF!', desde: 'referencia', ...ROJO}]}},
        {en: 'minas', capa: true, tipo: 'pildora', texto: '25 nombres rotos que siguen en el libro', abajo: true},
      ],
    },
    '14': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: 'INDIRECTO: ×800 al escribir', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Peso', texto: 'Formato en bloque: ×13', icono: 'fluent-emoji:balance-scale', desde: 'peso'},
        {titulo: 'Errores', texto: '25 nombres con #¡REF!', icono: 'fluent-emoji:warning', desde: 'errores'},
        {titulo: 'Calidad', texto: 'Ninguno muestra un aviso', icono: 'fluent-emoji:see-no-evil-monkey', desde: 'calidad'},
      ]}],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:broom', titulo: 'Revisar › Control de rendimiento', texto: 'Busca celdas vacías con formato y ofrece limpiarlas, hoja por hoja (Excel para Windows desde 2024).', color: 'azul'},
        {en: 'calma', capa: true, tipo: 'pildora', texto: '⚠️ También quita formatos puestos a propósito', abajo: true},
      ],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Limpiar nombres y volátiles', items: [
          {texto: 'Fórmulas › Administrador de nombres › Filtro › Nombres con errores', desde: 'administrador', icono: 'fluent-emoji:label'},
          {texto: 'Seleccionar todos › Eliminar', desde: 'seleccionas', icono: 'fluent-emoji:wastebasket'},
          {texto: 'Buscar y seleccionar: INDIRECTO y DESREF', desde: 'buscar', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
          {texto: 'Cambiarlas por INDICE, tablas o FILTRAR', desde: 'reemplazar', icono: 'fluent-emoji:counterclockwise-arrows-button'},
        ]},
      ],
    },
    '17': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Prevenir es más fácil', items: [
        {texto: 'Datos en tablas', desde: 'tablas', icono: 'vscode-icons:file-type-excel'},
        {texto: 'No pintar bloques vacíos', desde: 'pintes', icono: 'fluent-emoji:no-entry'},
        {texto: 'Hojas auxiliares: documentar o borrar', desde: 'auxiliar', icono: 'fluent-emoji:memo'},
        {texto: 'Ctrl+Fin una vez al mes', desde: 'mes', icono: 'fluent-emoji:calendar'},
      ]}],
    },
    '18': aporte('El primer minuto', 'Ante un archivo lento, lo primero que hago es presionar Ctrl+Fin en cada hoja.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Tablas y formato bien aplicado', desde: 'tablas'}, {texto: 'Control de rendimiento', desde: 'rendimiento'}, {texto: 'Revisar Ctrl+Fin', desde: 'revisar'}],
          [{texto: 'INDIRECTO en miles de filas', desde: 'indirecto'}, {texto: 'Pintar bloques vacíos', desde: 'pintar'}, {texto: 'Dejar nombres rotos', desde: 'nombres'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Tu archivo más pesado: Ctrl+Fin en cada hoja, nombres con errores y Control de rendimiento. ¿Cuánto bajó?', color: 'magenta'}],
    },
    '21': debate('¿Cuánto pesa tu archivo más grande?'),
    '22': canalYTienda('noche'),
    '23': cierre('Deja de usar el mouse'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: '4 SEGUNDOS', color: 'amarillo', tamano: 170}, {texto: 'POR CADA', color: 'blanco', tamano: 150}, {texto: 'CELDA', color: 'blanco', tamano: 190}], 'fluent-emoji:snail'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'La culpable', formula: '=SUMA(INDIRECTO("D2:D"&FILA()))', partes: [{texto: 'INDIRECTO', nota: 'Volátil: se recalcula con cualquier cambio', desde: 'volatil', color: '#B3261E'}]},
          {en: 'normal', tipo: 'cifra', valor: '×800', texto: '4.438 ms con INDIRECTO · 6 ms con una suma normal', icono: 'fluent-emoji:check-mark-button'},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: '535 KB', color: 'blanco', tamano: 180}, {texto: '→ 6.950 KB', color: 'amarillo', tamano: 170}], 'fluent-emoji:balance-scale', 'Sin agregar un solo dato'),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: 'Bloque de 100.000 filas', texto: 'Relleno y bordes: ×13 de peso ✗', icono: 'fluent-emoji:cross-mark', color: 'rojo'},
            abajo: {titulo: 'Columnas completas', texto: 'Apenas +9 KB ✓', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'cambio'}},
          {en: 'limpiar', capa: true, tipo: 'pildora', texto: 'Revisar › Control de rendimiento', abajo: true},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'TU EXCEL', color: 'blanco', tamano: 170}, {texto: 'ES UN', color: 'blanco', tamano: 140}, {texto: 'DESASTRE', color: 'amarillo', tamano: 190}],
    fondo: 'noche',
    apoyoA: 'der',
    insignia: 'LO MEDÍ',
    sticker: '×800 más lento',
    marco: '#F2B705',
    figura: 'img:escritorio-desordenado',
  },
};
