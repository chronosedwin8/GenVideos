import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/usas-mal-excel/manifest.json';
import m1 from '../../../public/edwin-o/usas-mal-excel/short-1/manifest.json';
import m2 from '../../../public/edwin-o/usas-mal-excel/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas en Excel 365 real (COM): canales/edwin-o/episodios/usas-mal-excel/codigo/resultados_com.txt */
const EXCEL = 'vscode-icons:file-type-excel';
const UNA = [['Mes', 'Vendedor', 'Monto'], ['Enero', 'Ana', 500], ['Enero', 'Luis', 300], ['Enero', 'Ana', 200], ['Febrero', 'Luis', 450], ['Febrero', 'Ana', 350],
  ['Marzo', 'Ana', 600], ['Marzo', 'Marta', 250], ['Marzo', 'Luis', 100]];
const MES = (nombre: string, filas: (string | number)[][]) => ({archivo: 'Libro_A.xlsx', hoja: nombre, columnas: 3, anchos: {A: 260, B: 220, C: 200}, filas: 6,
  hojas: ['Enero', 'Febrero', 'Marzo', 'Resumen'], celdas: tabla('A1', [['Vendedor', 'Monto'], ...filas], {derecha: [1]})});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'usas-mal-excel',
  id: 'EdwinO-UsasMalExcel',
  manifest: manifest as Manifest,
  fondoBase: 'coral',
  escenas: {
    '01': {
      fondo: 'cuadricula',
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Sabes de todo…', items: [
          {icono: 'fluent-emoji:magnifying-glass-tilted-left', texto: 'BUSCARX', desde: 'buscar'},
          {icono: 'fluent-emoji:bar-chart', texto: 'Tablas dinámicas', desde: 'dinamicas'},
          {icono: 'fluent-emoji:keyboard', texto: 'Atajos', desde: 'atajos'},
        ]},
        {en: 'mal', tipo: 'titulo', lineas: [{texto: '¿USAS MAL', color: 'blanco', tamano: 180}, {texto: 'EXCEL?', color: 'amarillo', tamano: 230}]},
        {en: 'organizas', capa: true, tipo: 'pildora', texto: 'No son las fórmulas: es cómo organizas los datos', abajo: true},
      ],
    },
    '02': presentacion(6, {titulo: 'Quédate hasta el final', texto: 'El quinto error no tiene nada que ver con fórmulas… y lo cometes hoy.', icono: 'fluent-emoji:file-folder'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'Excel cumplió 40 años', items: [
          {fecha: '30 sep 1985', texto: 'Nace Excel, para el Macintosh', desde: 'macintosh', icono: 'fluent-emoji:desktop-computer'},
          {fecha: '2025', texto: '40 años: tablas, fórmulas dinámicas, Power Query, Python, IA', desde: 'llegaron', icono: EXCEL},
        ]},
        {en: 'papel', tipo: 'foto', src: 'img:carpetas-papel', titulo: 'Pero los archivos…', texto: 'se siguen organizando como hojas de papel', lado: 'der'},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:robot', titulo: '2027', texto: 'La IA, las tablas dinámicas y Power Query trabajan mejor con datos ordenados.', color: 'azul'},
        {en: 'confunde', capa: true, tipo: 'pildora', texto: '😵 Un archivo desordenado también confunde a la IA', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Dos libros, los mismos datos'},
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Libro A', icono: 'fluent-emoji:file-folder', items: [{texto: 'Como lo hace mucha gente', desde: 'gente'}]},
          der: {titulo: 'Libro B', icono: EXCEL, desde: 'bien', items: [{texto: 'Organizado bien', desde: 'bien'}]}},
        {en: 'jefe', tipo: 'foto', src: 'img:estantes-oficina', titulo: 'La pregunta del jefe', texto: '«¿Cuánto vendió Ana en el trimestre y en cada mes?»', lado: 'der'},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'ERROR', texto: 'Una hoja por mes'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...MES('Enero', [['Ana', 500], ['Luis', 300], ['Ana', 200]]), hojaActiva: [{nombre: 'Enero', desde: 0}, {nombre: 'Resumen', desde: 'intento'}]}, hasta: 'intento'},
        {en: 'intento', tipo: 'hoja', hoja: {archivo: 'Libro_A.xlsx', hoja: 'Resumen', columnas: 2, anchos: {A: 360, B: 300}, filas: 4, hojas: ['Enero', 'Febrero', 'Marzo', 'Resumen'], hojaActiva: [{nombre: 'Resumen', desde: 0}],
          celdas: [{ref: 'A1', valor: 'Ana en el trimestre', desde: 0, negrita: true}, {ref: 'B1', valor: '#¡VALOR!', desde: 'valor', ...ROJO}],
          escritura: [{celda: 'B1', texto: '=SUMAR.SI(Enero:Marzo!A2:A10;"Ana";Enero:Marzo!B2:B10)', desde: 'intento', duracion: 2.5, enter: 'valor'}], seleccion: [{celda: 'B1', desde: 0}]}},
        {en: 'trabaja', capa: true, tipo: 'pildora', texto: 'SUMAR.SI no trabaja con varias hojas', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '07': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La salida difícil', formula: '=SUMAR.SI(Enero!A:A;"Ana";Enero!B:B)+SUMAR.SI(Febrero!A:A;"Ana";Febrero!B:B)+SUMAR.SI(Marzo!A:A;"Ana";Marzo!B:B)', partes: [{texto: '+', nota: 'Una por hoja… = 1.650', desde: 'funciona'}]},
        {en: 'imagina', tipo: 'titulo', lineas: [{texto: '¿Y con 12 meses?', color: 'blanco', tamano: 130}, {texto: '¿Y CON 3 AÑOS?', color: 'amarillo', tamano: 150}]},
      ],
    },
    '08': {
      paso: {n: 1, prefijo: 'SOLUCIÓN', texto: 'Una sola tabla'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Libro_B.xlsx', hoja: 'Ventas', columnas: 6, anchos: {A: 180, B: 170, C: 140, D: 60, E: 260, F: 160}, filas: 10,
          celdas: [...tabla('A1', UNA, {derecha: [2]}), {ref: 'E1', valor: 'Ana en el trimestre', desde: 'formula', negrita: true}, {ref: 'F1', valor: 1650, desde: 'cincuenta', alinear: 'right', ...VERDE}],
          fx: '=SUMAR.SI(TVentas[Vendedor];"Ana";TVentas[Monto])', seleccion: [{celda: 'F1', desde: 0}], resaltes: [{rango: 'A2:A9', desde: 'columna', color: '#3DD6C8'}]}},
        {en: 'pivotar', tipo: 'hoja', hoja: {archivo: 'Libro_B.xlsx', hoja: 'Resumen', columnas: 5, anchos: {A: 180, B: 170, C: 170, D: 170, E: 170}, filas: 6,
          celdas: [...tabla('A1', [['', 'Enero', 'Febrero', 'Marzo', 'Total'], ['Ana', 700, 350, 600, 1650], ['Luis', 300, 450, 100, 850], ['Marta', '', '', 250, 250], ['Total', 1000, 800, 950, 2750]], {derecha: [1, 2, 3, 4]})],
          fx: '=PIVOTARPOR(TVentas[Vendedor];TVentas[Mes];TVentas[Monto];SUMA)', seleccion: [{celda: 'A1', desde: 0}], resaltes: [{rango: 'A2:E2', desde: 'setecientos', color: '#1E9E4A'}]}},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'ERROR', texto: 'No usar tablas'},
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Rango suelto', icono: 'fluent-emoji:cross-mark', items: [{texto: 'La fila nueva queda por fuera', desde: 'fuera'}, {texto: '`=SUMA(B2:B1000)`', desde: 'ampliarlos'}]},
          der: {titulo: 'Tabla (Ctrl+T)', icono: 'fluent-emoji:check-mark-button', desde: 'control', items: [{texto: 'Todo crece solo', desde: 'crece'}, {texto: '`=SUMA(Ventas[Monto])`', desde: 'leen'}]}},
        {en: 'regalos', tipo: 'lista', titulo: 'Y trae regalos', items: [
          {texto: 'Filtros puestos', desde: 'filtros', icono: 'fluent-emoji:wrapped-gift'},
          {texto: 'Formato en cada fila nueva', desde: 'formato', icono: 'fluent-emoji:wrapped-gift'},
          {texto: 'Fila de totales con una casilla', desde: 'totales', icono: 'fluent-emoji:wrapped-gift'},
        ]},
      ],
    },
    '10': {
      paso: {n: 3, prefijo: 'ERROR', texto: 'Subtotales dentro de los datos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Libro_A.xlsx', hoja: 'Impreso', columnas: 2, anchos: {A: 300, B: 220}, filas: 10,
          celdas: [...tabla('A1', [['Vendedor', 'Monto'], ['Ana', 500], ['Luis', 300], ['Ana', 200]], {derecha: [1]}),
            {ref: 'A5', valor: 'Subtotal enero', desde: 0, ...AMARILLO}, {ref: 'B5', valor: 1000, desde: 0, alinear: 'right', ...AMARILLO},
            {ref: 'A6', valor: 'Luis', desde: 0}, {ref: 'B6', valor: 450, desde: 0, alinear: 'right'}, {ref: 'A7', valor: 'Ana', desde: 0}, {ref: 'B7', valor: 350, desde: 0, alinear: 'right'},
            {ref: 'A8', valor: 'Subtotal febrero', desde: 0, ...AMARILLO}, {ref: 'B8', valor: 800, desde: 0, alinear: 'right', ...AMARILLO},
            {ref: 'A10', valor: 'SUMA de la columna', desde: 'suma', negrita: true}, {ref: 'B10', valor: 3600, desde: 'duplicado', alinear: 'right', ...ROJO}],
          globos: [{a: 'B10', texto: 'Real: 1.800 (¡duplicado!)', desde: 'duplicado'}]}},
        {en: 'vacias', capa: true, tipo: 'pildora', texto: 'Las filas vacías cortan filtros, orden y tablas dinámicas', abajo: true},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'UNA FILA,', color: 'amarillo', tamano: 190}, {texto: 'UN REGISTRO', color: 'blanco', tamano: 170}]},
        {en: 'resumenes', tipo: 'comparar', izq: {titulo: 'Los datos', icono: 'fluent-emoji:card-index-dividers', items: [{texto: 'Sin subtotales ni filas vacías', desde: 'titulos', icono: '✓'}]},
          der: {titulo: 'El informe', icono: 'fluent-emoji:bar-chart', desde: 'aparte', items: [{texto: 'Aparte: tabla dinámica o fórmulas', desde: 'dinamica'}]}},
      ],
    },
    '12': {
      paso: {n: 4, prefijo: 'ERROR', texto: 'Colores como datos'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:resaltadores', titulo: 'Pagadas en amarillo · vencidas en rojo', lado: 'izq'},
        {en: 'preguntale', tipo: 'hoja', hoja: {archivo: 'Facturas.xlsx', hoja: 'Abril', columnas: 2, anchos: {A: 260, B: 200}, filas: 7,
          celdas: [...tabla('A1', [['Factura', 'Valor']]), ...[['F-101', 300, AMARILLO], ['F-102', 450, ROJO], ['F-103', 200, AMARILLO], ['F-104', 520, ROJO], ['F-105', 180, AMARILLO]].flatMap(([f, v, c], i) => [
            {ref: `A${i + 2}`, valor: f as string, desde: 0, ...(c as object)}, {ref: `B${i + 2}`, valor: v as number, desde: 0, alinear: 'right' as const, ...(c as object)}])],
          globos: [{a: 'B3', texto: '¿Cuánto está pagado? No hay función', desde: 'existe'}]}},
      ],
    },
    '13': {
      paso: {n: 4, prefijo: 'SOLUCIÓN', texto: 'El dato en una columna'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Facturas.xlsx', hoja: 'Abril', columnas: 4, anchos: {A: 200, B: 160, C: 200, D: 320}, filas: 7,
          celdas: [...tabla('A1', [['Factura', 'Valor', 'Estado'], ['F-101', 300, 'Pagada'], ['F-102', 450, 'Vencida'], ['F-103', 200, 'Pagada'], ['F-104', 520, 'Vencida'], ['F-105', 180, 'Pagada']], {derecha: [1]}),
            {ref: 'D2', valor: 'Total pagado', desde: 'sumar', negrita: true}, {ref: 'D3', valor: 680, desde: 'segundos', alinear: 'right', ...VERDE}],
          fx: '=SUMAR.SI(C2:C6;"Pagada";B2:B6)', seleccion: [{celda: 'D3', desde: 0}], resaltes: [{rango: 'C2:C6', desde: 'estado', color: '#3DD6C8'}]}},
        {en: 'colores', capa: true, tipo: 'pildora', texto: '🎨 Los colores, que los ponga el formato condicional', abajo: true},
      ],
    },
    '14': {
      paso: {n: 5, prefijo: 'ERROR', texto: 'Final, final, versión tres'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: '📁 Mis documentos', items: [
          {texto: 'Informe_final.xlsx', desde: 'final', icono: EXCEL},
          {texto: 'Informe_final2.xlsx', desde: 'dos', icono: EXCEL},
          {texto: 'Informe_FINAL_ahora_sí.xlsx', desde: 'ahora', icono: EXCEL},
        ]},
        {en: 'onedrive', tipo: 'tarjeta', icono: 'fluent-emoji:cloud', titulo: 'Archivo › Información › Historial de versiones', texto: 'En OneDrive o SharePoint, Excel guarda cada versión solo.', color: 'azul'},
      ],
    },
    '15': {
      paso: {n: 'BONUS', prefijo: '🎁', texto: 'Arreglar el libro A'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Junta las hojas en una lista', formula: '=APILARV(Enero:Marzo!A2:B10)', partes: [{texto: 'Enero:Marzo!', nota: 'Las tres hojas, una debajo de la otra', desde: 'junta'}]},
        {en: 'filtrar', tipo: 'formula', titulo: 'Y otra vez: 1.650', formula: '=SUMA(FILTRAR(APILARV(Enero:Marzo!B2:B10);APILARV(Enero:Marzo!A2:A10)="Ana"))'},
        {en: 'puente', capa: true, tipo: 'pildora', texto: '🌉 Un puente útil… la solución de fondo: una sola tabla', abajo: true},
      ],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'El resultado', izq: {titulo: 'Libro A', icono: 'fluent-emoji:cross-mark', items: [
          {texto: 'Fórmula natural: #¡VALOR!', desde: 'natural'}, {texto: 'Una fórmula por mes', desde: 'alternativa'}, {texto: 'Totales duplicados', desde: 'duplicaron'}, {texto: 'Colores sin cálculo', desde: 'colores'}]},
          der: {titulo: 'Libro B', icono: 'fluent-emoji:check-mark-button', desde: 'libro#2', items: [{texto: '2 fórmulas, 2 respuestas', desde: 'respondieron'}, {texto: 'La próxima fila entra sola', desde: 'llegue'}]}},
      ],
    },
    '17': aporte('Lo que veo en las empresas', 'Casi nunca el problema son las fórmulas: es la estructura.', [
      {en: 'sobran', capa: true, tipo: 'pildora', texto: 'Ordenas los datos… y la mitad de las fórmulas sobran', abajo: true},
    ]),
    '18': {
      bloques: [
        {...veredicto([{texto: 'Una sola tabla (Ctrl+T)', desde: 'tabla'}, {texto: 'Una fila por registro', desde: 'registro'}, {texto: 'Datos en columnas, no en colores', desde: 'columnas'}, {texto: 'Un archivo con historial', desde: 'historial'}],
          [{texto: 'Diseñar los datos para imprimir', desde: 'disenar'}], 'dejar'), en: 0},
      ],
    },
    '19': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Abre tu archivo más usado y cuenta cuántos de los 5 errores tiene.', color: 'magenta'},
        {en: 'cero', tipo: 'comparar', izq: {titulo: '0 errores', icono: 'fluent-emoji:party-popper', items: [{texto: '¡Felicitaciones!', desde: 'felicitaciones', icono: '✓'}]},
          der: {titulo: '3 o más', icono: 'fluent-emoji:construction', desde: 'tres', items: [{texto: 'Empieza esta semana', desde: 'semana'}]}},
      ],
    },
    '20': debate('¿Cuántos archivos «final» tienes ahora mismo?'),
    '21': canalYTienda('cuadricula'),
    '22': cierre('¿Excel, Python o Power BI?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'coral',
      escenas: {
        '01': gancho([{texto: 'NO USES', color: 'blanco', tamano: 170}, {texto: 'COLORES', color: 'amarillo', tamano: 200}, {texto: 'COMO DATOS', color: 'blanco', tamano: 140}], 'fluent-emoji:artist-palette'),
        '02': escenaV([
          {en: 0, tipo: 'icono', icono: 'fluent-emoji:cross-mark', texto: 'No hay función', sub: 'para sumar por color'},
          {en: 'solucion', tipo: 'hoja', archivo: 'Facturas.xlsx', anchos: [260, 250, 320], filas: 5,
            celdas: tablaV('A1', [['Factura', 'Valor', 'Estado'], ['F-101', 300, 'Pagada'], ['F-102', 450, 'Vencida'], ['F-103', 200, 'Pagada']], {derecha: [1]}),
            fx: '=SUMAR.SI(C2:C4;"Pagada";B2:B4)',
            notas: [{texto: 'Total pagado: 500 ✓', desde: 'segundos', color: '#1E9E4A'}, {texto: 'Colores: formato condicional', desde: 'colores'}]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: 'UNA HOJA', color: 'blanco', tamano: 170}, {texto: 'POR MES', color: 'amarillo', tamano: 190}, {texto: '= ERROR', color: 'rojo', tamano: 170}], 'fluent-emoji:spiral-calendar'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'A través de 3 hojas', formula: '=SUMAR.SI(Enero:Marzo!A2:A10;"Ana";…)', partes: [{texto: 'Enero:Marzo!', nota: '#¡VALOR!', desde: 'valor', color: '#B3261E'}]},
          {en: 'tabla', tipo: 'cifra', valor: '1.650', texto: 'Una sola tabla + columna Mes: una fórmula', color: 'verde', icono: 'fluent-emoji:check-mark-button'},
          {en: 'pivotar', tipo: 'lista', titulo: 'Y con PIVOTARPOR', items: [{texto: 'Vendedor × mes', desde: 'pivotar', icono: 'fluent-emoji:bar-chart'}, {texto: 'En un segundo', desde: 'segundo', icono: 'fluent-emoji:stopwatch'}]},
        ]),
        '03': ctaV('coral'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿USAS', color: 'blanco', tamano: 160}, {texto: 'MAL', color: 'rojo', tamano: 200}, {texto: 'EXCEL?', color: 'amarillo', tamano: 170}],
    fondo: 'coral',
    apoyoA: 'der',
    insignia: 'CASI TODOS LOS COMETEN',
    sticker: 'final_final2.xlsx 😅',
    marco: '#1F6FEB',
    filas: [['Mes', 'Vendedor', 'Monto'], ['Enero', 'Ana', 500], ['Subtotal', '', '1.000'], ['Febrero', 'Luis', 450]],
    resaltarFila: 2,
  },
};
