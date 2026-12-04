import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/excel-python-powerbi/manifest.json';
import m1 from '../../../public/edwin-o/excel-python-powerbi/short-1/manifest.json';
import m2 from '../../../public/edwin-o/excel-python-powerbi/short-2/manifest.json';
import {aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV} from './sinfiltros/ayudas';

/* Reto real: Excel por COM (probar_excel.py) y Python ejecutado (analisis.py): canales/edwin-o/episodios/excel-python-powerbi/codigo/ */
const EXCEL = 'vscode-icons:file-type-excel';
const PY = 'logos:python';
const PBI = 'logos:microsoft-power-bi';
const FORMULA = '=LET(d;APILARV(Centro:Sur!A2:D41);PIVOTARPOR(INDICE(d;;2);MES(INDICE(d;;1));INDICE(d;;3)*INDICE(d;;4);SUMA))';
const CODIGO = `import pandas as pd, glob
partes = []
for archivo in glob.glob("ventas_*.csv"):
    df = pd.read_csv(archivo, sep=";", decimal=",", parse_dates=["Fecha"])
    df["Sucursal"] = archivo[7:-4].title()
    partes.append(df)
ventas = pd.concat(partes)
ventas["Total"] = ventas["Cantidad"] * ventas["Precio"]
ventas["Mes"] = ventas["Fecha"].dt.month
resumen = ventas.pivot_table(index="Producto", columns="Mes", values="Total", aggfunc="sum")
print(resumen)
print(ventas.groupby("Sucursal")["Total"].sum())`;
const MATRIZ = [['Producto', 'Ene', 'Feb', 'Mar', 'Total'], ['Café', 1224, 1980, 1332, 4536], ['Chocolate', 1524, 2124, 2148, 5796], ['Galletas', '500,5', 572, '435,5', 1508],
  ['Té', '1225,5', '1016,5', '731,5', '2973,5'], ['Total', 4474, '5692,5', 4647, '14813,5']];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'excel-python-powerbi',
  id: 'EdwinO-ExcelPythonPowerBI',
  manifest: manifest as Manifest,
  fondoBase: 'azul',
  escenas: {
    '01': {
      fondo: 'verde',
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: '¿Qué aprender primero?', items: [
          {icono: EXCEL, texto: 'Excel', desde: 'excel'}, {icono: PY, texto: 'Python', desde: 'python'}, {icono: PBI, texto: 'Power BI', desde: 'power'},
        ]},
        {en: 'opinar', tipo: 'titulo', lineas: [{texto: 'EL MISMO RETO', color: 'amarillo', tamano: 160}, {texto: 'a las tres', color: 'blanco', tamano: 120}]},
      ],
    },
    '02': presentacion(7, {titulo: 'Quédate hasta el final', texto: 'Una ruta concreta según lo que quieras hacer.', icono: 'fluent-emoji:world-map'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'Las tres se están mezclando', items: [
          {fecha: 'Power Query', texto: 'El mismo motor en Excel y en Power BI', desde: 'query', icono: 'fluent-emoji:gear'},
          {fecha: 'Sep 2024', texto: 'Python dentro de Excel (cuentas empresariales)', desde: 'septiembre', icono: PY},
          {fecha: '2026', texto: 'La IA escribe fórmulas y código', desde: 'inteligencia', icono: 'fluent-emoji:robot'},
        ]},
        {en: 'bando', capa: true, tipo: 'pildora', texto: 'Ya no se trata de elegir un bando', abajo: true},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'En una frase', items: [
          {titulo: 'Excel', texto: 'La hoja de cálculo que casi todas las empresas tienen', icono: EXCEL, desde: 'excel'},
          {titulo: 'Python', texto: 'Lenguaje gratuito para análisis y automatización', icono: PY, desde: 'python'},
          {titulo: 'Power BI', texto: 'Tableros interactivos para compartir', icono: PBI, desde: 'power'},
        ]},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Tres sucursales, tres archivos'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:tienda-frutas', titulo: 'Una cadena con tres sucursales', texto: 'Centro · Norte · Sur', lado: 'izq'},
        {en: 'archivo', tipo: 'lista', titulo: '📁 Ventas del primer trimestre', items: [
          {texto: 'ventas_centro.csv', desde: 'archivo', icono: 'fluent-emoji:page-facing-up'},
          {texto: 'ventas_norte.csv', desde: 'archivo+0.4', icono: 'fluent-emoji:page-facing-up'},
          {texto: 'ventas_sur.csv', desde: 'archivo+0.8', icono: 'fluent-emoji:page-facing-up'},
        ]},
        {en: 'repite', capa: true, tipo: 'pildora', texto: '🔁 No es un informe: es un informe que se repite', abajo: true},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: '4 criterios', items: [
          {texto: 'Preparar', desde: 'prepararlo', icono: 'fluent-emoji:hammer-and-wrench'},
          {texto: 'Repetir el mes siguiente', desde: 'repetirlo', icono: 'fluent-emoji:repeat-button'},
          {texto: 'Compartir', desde: 'compartirlo', icono: 'fluent-emoji:outbox-tray'},
          {texto: 'Aprender', desde: 'aprender', icono: 'fluent-emoji:graduation-cap'},
        ]},
        {en: 'instalado', capa: true, tipo: 'pildora', texto: 'ℹ️ Power BI: según la documentación oficial (no instalado aquí)', abajo: true},
      ],
    },
    '07': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'Excel: una sola fórmula'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Una fórmula para todo', formula: FORMULA, escribir: true, partes: [
          {texto: 'APILARV(Centro:Sur!A2:D41)', nota: 'Junta las tres hojas', desde: 'apilados'},
          {texto: 'PIVOTARPOR(', nota: 'Productos × meses', desde: 'pivotar'},
          {texto: 'INDICE(d;;3)*INDICE(d;;4)', nota: 'Cantidad × precio', desde: 'cantidad'},
        ]},
      ],
    },
    '08': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'Excel: el resultado'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Sucursales.xlsx', hoja: 'Resumen', columnas: 5, anchos: {A: 240, B: 170, C: 170, D: 170, E: 200}, filas: 7, hojas: ['Centro', 'Norte', 'Sur', 'Resumen'],
          hojaActiva: [{nombre: 'Resumen', desde: 0}], celdas: tabla('A1', MATRIZ, {derecha: [1, 2, 3, 4]}), fx: FORMULA, seleccion: [{celda: 'A1', desde: 0}],
          resaltes: [{rango: 'A2:E2', desde: 'cafe', hasta: 'chocolate', color: '#3DD6C8'}, {rango: 'A3:E3', desde: 'chocolate', color: '#1E9E4A'}, {rango: 'E6', desde: 'catorce', color: '#FFE500'}]}},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:warning', titulo: 'El punto débil', texto: 'El mes que viene: pegar los datos nuevos y ampliar el rango.', color: 'magenta'},
        {en: 'evitar', tipo: 'tarjeta', icono: 'fluent-emoji:gear', titulo: 'Datos › Obtener datos › Desde carpeta', texto: 'Power Query conecta Excel a la carpeta de archivos.', color: 'azul'},
      ],
    },
    '10': {
      fondo: 'oscuro',
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'Python: doce líneas'},
      bloques: [
        {en: 0, tipo: 'codigo', archivo: 'analisis.py', codigo: CODIGO, velocidad: 160, tamano: 26, ancho: 1080,
          salida: [{texto: '$ python analisis.py', desde: 'ejecute'}, {texto: 'Producto   1       2       3', desde: 'ejecute+0.5'}, {texto: 'Café       1224.0  1980.0  1332.0', desde: 'cafe', color: '#7CE38B'},
            {texto: 'Chocolate  1524.0  2124.0  2148.0', desde: 'cafe+0.3'}, {texto: '…', desde: 'cafe+0.5'}, {texto: 'Total: 14813.5 ✓', desde: 'catorce', color: '#FFE500'}], tituloSalida: 'Terminal'},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'La ventaja', icono: 'fluent-emoji:check-mark-button', items: [{texto: '4 o 40 sucursales: mismo programa', desde: 'cuarenta', icono: '✓'}, {texto: 'Sin tocar nada', desde: 'tocar', icono: '✓'}]},
          der: {titulo: 'El costo', icono: 'fluent-emoji:money-with-wings', desde: 'costo', items: [{texto: 'Instalar Python', desde: 'instalar', icono: '✗'}, {texto: 'Entender los errores', desde: 'error', icono: '✗'}, {texto: 'Un compañero no lo puede ajustar', desde: 'ajustar', icono: '✗'}]}},
      ],
    },
    '12': {
      paso: {n: 3, prefijo: 'POWER BI', texto: 'Según la documentación oficial'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Así se haría (no ejecutado)', items: [
          {texto: 'Obtener datos › Carpeta (Power Query)', desde: 'carpeta', icono: PBI},
          {texto: 'Medida DAX: `Total = SUMX(Ventas; Ventas[Cantidad]*Ventas[Precio])`', desde: 'medida', icono: 'fluent-emoji:abacus'},
          {texto: 'Matriz Producto × Mes + gráficos con filtros', desde: 'matriz', icono: 'fluent-emoji:bar-chart'},
        ]},
        {en: 0.4, capa: true, tipo: 'pildora', texto: '📖 Recreación según la documentación de Microsoft', abajo: true, sfx: false},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:tablero-graficos', titulo: 'Tableros interactivos', texto: 'Se actualizan con un clic', lado: 'izq'},
        {en: 'gratuito', tipo: 'comparar', izq: {titulo: 'Power BI Desktop', icono: 'fluent-emoji:check-mark-button', items: [{texto: 'Gratuito', desde: 'gratuito', icono: '✓'}]},
          der: {titulo: 'Compartir en la nube', icono: 'fluent-emoji:credit-card', desde: 'publicar', items: [{texto: 'Licencia de pago', desde: 'licencia', icono: '!'}, {texto: 'Aprender DAX', desde: 'dax', icono: '!'}]}},
      ],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Comparacion.xlsx', hoja: 'Criterios', columnas: 4, anchos: {A: 260, B: 330, C: 330, D: 360}, filas: 5,
          celdas: [...tabla('A1', [['Criterio', 'Excel', 'Python', 'Power BI']]),
            ...[['Preparar', 'Una fórmula', '12 líneas', 'Pasos guiados', 'preparar'], ['Repetir', 'Pegar y ampliar', 'Correr otra vez ✓', 'Actualizar ✓', 'repetir'],
              ['Compartir', 'Archivo que todos abren ✓', 'Requiere Python', 'Tableros ✓ (licencia)', 'compartir'], ['Aprender', 'El más rápido ✓', 'Programar', 'Power Query + DAX', 'aprender']]
              .flatMap(([c, a, b, d, cue], i) => [{ref: `A${i + 2}`, valor: c, desde: cue, negrita: true}, {ref: `B${i + 2}`, valor: a, desde: cue}, {ref: `C${i + 2}`, valor: b, desde: cue}, {ref: `D${i + 2}`, valor: d, desde: cue}])]}},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Lo que aprendes en Excel', color: 'blanco', tamano: 110}, {texto: 'NO SE PIERDE', color: 'amarillo', tamano: 180}]},
        {en: 'query', tipo: 'cuadricula', items: [
          {icono: 'fluent-emoji:gear', texto: 'Power Query: igual en Excel y Power BI', desde: 'query'},
          {icono: 'fluent-emoji:card-index-dividers', texto: 'Tablas, filas y columnas = pandas', desde: 'pandas'},
          {icono: PY, texto: 'Python dentro de Excel', desde: 'funciona'},
        ]},
        {en: 'logica', tipo: 'lista', titulo: 'La misma lógica en las tres', items: [
          {texto: 'Juntar los datos', desde: 'juntar', icono: 'fluent-emoji:link'},
          {texto: 'Calcular el total', desde: 'calcular', icono: 'fluent-emoji:abacus'},
          {texto: 'Resumir por producto y mes', desde: 'resumir', icono: 'fluent-emoji:bar-chart'},
        ]},
      ],
    },
    '16': aporte('Lo que veo en mis estudiantes', 'Quienes llegan a Python sabiendo Excel aprenden mucho más rápido: ya piensan en datos.'),
    '17': {
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'La ruta', items: [
          {fecha: 'Paso 1', texto: 'Excel moderno: tablas, fórmulas dinámicas y Power Query', desde: 'moderno', icono: EXCEL},
          {fecha: 'Paso 2a', texto: 'Power BI, si presentas informes a otras personas', desde: 'presentar', icono: PBI},
          {fecha: 'Paso 2b', texto: 'Python, si automatizas o vas hacia ciencia de datos', desde: 'automatizar', icono: PY},
        ]},
        {en: 'dejar', capa: true, tipo: 'pildora', texto: '✗ Deja de aprender las tres a la vez sin un problema real', abajo: true},
        {en: 'problema#2', tipo: 'titulo', lineas: [{texto: 'El problema te dirá', color: 'blanco', tamano: 120}, {texto: 'QUÉ HERRAMIENTA NECESITAS', color: 'amarillo', tamano: 110}]},
      ],
    },
    '18': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:robot', titulo: '¿Y la IA?', texto: 'Escribe la fórmula, el código o la medida. Tú decides qué pedir y revisas el resultado.', color: 'azul'},
        {en: 'resolviendo', capa: true, tipo: 'pildora', texto: 'Se aprende resolviendo problemas, no copiando respuestas', abajo: true},
      ],
    },
    '19': debate('¿Con cuál empezaste tú?'),
    '20': canalYTienda('verde'),
    '21': cierre('El error de Excel que puede hacerte perder mucho dinero'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'azul',
      escenas: {
        '01': gancho([{texto: '1 FÓRMULA', color: 'amarillo', tamano: 170}, {texto: 'VS', color: 'blanco', tamano: 130}, {texto: '12 LÍNEAS', color: 'amarillo', tamano: 170}], PY),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Sucursales.xlsx', anchos: [250, 200, 200, 210], filas: 5,
            celdas: tablaV('A1', [['Producto', 'Ene', 'Feb', 'Mar'], ['Café', 1224, 1980, 1332], ['Chocolate', 1524, 2124, 2148], ['Té', '1225,5', '1016,5', '731,5']], {derecha: [1, 2, 3]}),
            fx: '=LET(d;APILARV(…);PIVOTARPOR(…))', notas: [{texto: 'Python con pandas: los mismos números ✓', desde: 'resultado', color: '#1E9E4A'}]},
          {en: 'diferencia', tipo: 'comparar', arriba: {titulo: 'Python', texto: 'El mes que viene: correr otra vez', icono: PY}, abajo: {titulo: 'Excel', texto: 'Lo usa cualquiera en la oficina', icono: EXCEL, desde: 'oficina'}},
        ]),
        '03': ctaV('verde'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'verde',
      escenas: {
        '01': gancho([{texto: '¿EXCEL, PYTHON', color: 'blanco', tamano: 130}, {texto: 'O POWER BI?', color: 'amarillo', tamano: 160}], 'fluent-emoji:world-map'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'La ruta', items: [
            {texto: '1. Excel moderno', desde: 'primero', icono: EXCEL},
            {texto: '2a. Power BI si presentas informes', desde: 'presentas', icono: PBI},
            {texto: '2b. Python si automatizas', desde: 'repites', icono: PY},
          ]},
          {en: 'problema', tipo: 'gancho', lineas: [{texto: 'EL PROBLEMA', color: 'amarillo', tamano: 150}, {texto: 'ELIGE LA HERRAMIENTA', color: 'blanco', tamano: 110}], icono: 'fluent-emoji:compass'},
        ]),
        '03': ctaV('azul'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿EXCEL, PYTHON', color: 'blanco', tamano: 110}, {texto: 'O POWER BI?', color: 'amarillo', tamano: 140}, {texto: '¿CUÁL PRIMERO?', color: 'blanco', tamano: 100}],
    fondo: 'azul',
    apoyoA: 'izq',
    insignia: 'PRUEBA REAL',
    sticker: '1 fórmula vs 12 líneas',
    marco: '#1E9E4A',
    figura: PY,
  },
};
