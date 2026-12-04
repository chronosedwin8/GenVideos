import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/python-con-ia/manifest.json';
import m1 from '../../../public/edwin-o/python-con-ia/short-1/manifest.json';
import m2 from '../../../public/edwin-o/python-con-ia/short-2/manifest.json';
import {ROJO, aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Experimento real (28 nov 2026): canales/edwin-o/episodios/python-con-ia/codigo/ — scripts de ChatGPT ejecutados tal cual */
const OPENAI = 'logos:openai-icon';
const PY = 'logos:python';
const V1 = `import pandas as pd
from pathlib import Path
carpeta = Path("ventas")
archivos = []
for archivo in carpeta.glob("*.xlsx"):
    if archivo.name == "resumen.xlsx":
        continue
    df = pd.read_excel(archivo, sheet_name="Datos")
    df["Archivo"] = archivo.name
    df["Total"] = df["Cantidad"] * df["Precio"]
    archivos.append(df)
ventas = pd.concat(archivos, ignore_index=True)
resumen = ventas.groupby("Producto", as_index=False)["Total"].sum()
with pd.ExcelWriter("resumen.xlsx") as writer:
    resumen.to_excel(writer, index=False)
print("Proceso completado. Archivo resumen.xlsx generado correctamente.")`;
const REV = `for archivo in Path("ventas").glob("*.xlsx"):
    if archivo.name.startswith("~$"):
        continue
    ...
ventas["Precio"] = pd.to_numeric(ventas["Precio"], errors="coerce")
sin_precio = ventas[ventas["Precio"].isna()]
if not sin_precio.empty:
    print(f"⚠ {len(sin_precio)} ventas sin precio válido:")
    print(sin_precio[["Archivo", "Fecha", "Producto", "Cantidad"]])`;

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'python-con-ia',
  id: 'EdwinO-PythonConIA',
  manifest: manifest as Manifest,
  fondoBase: 'indigo',
  escenas: {
    '01': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'terminal', titulo: 'Terminal', lineas: [{texto: '$ python script_chatgpt.py', desde: 0.3}, {texto: 'Proceso completado. Archivo resumen.xlsx generado correctamente.', desde: 'correctamente', color: '#7CE38B'}]},
        {en: 'problema', tipo: 'titulo', lineas: [{texto: '¿PYTHON', color: 'blanco', tamano: 170}, {texto: 'SIN APRENDER?', color: 'amarillo', tamano: 170}], sub: 'No era cierto'},
      ],
    },
    '02': presentacion(15, {titulo: 'Quédate hasta el final', texto: 'Qué parte de Python ya no necesitas memorizar… y cuál es más importante que nunca.', icono: PY}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cifra', valor: 'vibe coding', texto: 'Palabra del año 2025 del diccionario Collins', fuente: 'Collins, 6 nov 2025', color: 'amarillo'},
        {en: 'explicas', tipo: 'tarjeta', icono: 'fluent-emoji:speech-balloon', titulo: 'Programar con «vibras»', texto: 'Le explicas a la IA lo que quieres, en tu idioma, y ella escribe el código.', color: 'azul'},
        {en: 'karpathy', capa: true, tipo: 'pildora', texto: 'Término popularizado por Andrej Karpathy (2025)', abajo: true},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Antes', icono: 'fluent-emoji:books', items: [{texto: 'Memorizar cada instrucción', desde: 'memorizar'}]},
          der: {titulo: 'Ahora', icono: OPENAI, desde: 'ahora', items: [{texto: 'Describir lo que quieres', desde: 'describir'}]}},
        {en: 'pena', tipo: 'titulo', lineas: [{texto: '¿Todavía vale la pena', color: 'blanco', tamano: 110}, {texto: 'APRENDER PYTHON?', color: 'amarillo', tamano: 150}]},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Una carpeta de ventas'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: '📁 ventas', items: [
          {texto: 'ventas_enero.xlsx', desde: 'carpeta', icono: 'vscode-icons:file-type-excel'},
          {texto: 'ventas_febrero.xlsx', desde: 'carpeta+0.3', icono: 'vscode-icons:file-type-excel'},
          {texto: 'ventas_marzo.xlsx', desde: 'carpeta+0.6', icono: 'vscode-icons:file-type-excel'},
        ]},
        {en: 'pedido', capa: true, tipo: 'pildora', texto: '«Total por producto… y que sirva para los próximos meses»', abajo: true},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Dos trampas de la vida real', items: [
          {titulo: '~$ventas_marzo.xlsx', texto: 'El archivo temporal que Excel crea cuando el libro está abierto', icono: 'fluent-emoji:ghost', desde: 'primera'},
          {titulo: 'Precio = "N/A"', texto: '13 cafés en marzo, sin precio', icono: 'fluent-emoji:white-question-mark', desde: 'segunda'},
        ]},
      ],
    },
    '07': {
      bloques: [...chatReal('chatgpt.com · plan gratuito', [{rol: 'yo', texto: 'Escribe un script de Python que una todos los archivos de Excel de la carpeta ventas (hoja Datos: Fecha, Producto, Cantidad, Precio), agregue el nombre del archivo, calcule el total y guarde un resumen por producto en resumen.xlsx. Dame solo el código.', desde: 'pedi', duracion: 3}])],
    },
    '08': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'codigo', archivo: 'script_chatgpt.py (resumido)', codigo: V1, velocidad: 180, tamano: 26, ancho: 1500},
        {en: 'principiante', capa: true, tipo: 'pildora', texto: 'En segundos · limpio y comentado', abajo: true},
      ],
    },
    '09': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'terminal', titulo: 'Primera ejecución', lineas: [
          {texto: '$ python script_chatgpt.py', desde: 0.3},
          {texto: 'ValueError: Excel file format cannot be determined, you must specify an engine manually.', desde: 'fallo', color: '#FF6B6B'},
          {texto: '# Leyó ~$ventas_marzo.xlsx, el archivo temporal', desde: 'temporal', color: '#999'},
        ]},
        {en: 'fallo', capa: true, tipo: 'pildora', texto: '💥 Error ruidoso', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '10': {
      bloques: [
        ...chatReal('Le pego el error', [
          {rol: 'yo', texto: 'Me salió este error: ValueError: Excel file format cannot be determined… ¿Qué pasa y cómo lo arreglo?', desde: 'pegue', duracion: 2},
          {rol: 'ia', texto: 'Hay archivos temporales de Excel que comienzan con ~$… Prueba esta versión corregida que ignora archivos temporales.', desde: 'error#2', duracion: 3},
        ]),
        {en: 'corregida', capa: true, tipo: 'pildora', texto: '✅ Diagnóstico correcto', abajo: true},
      ],
    },
    '11': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'terminal', titulo: 'Segunda ejecución', lineas: [
          {texto: 'Procesando: ventas_enero.xlsx', desde: 0.3}, {texto: 'Procesando: ventas_febrero.xlsx', desde: 0.6}, {texto: 'Procesando: ventas_marzo.xlsx', desde: 0.9},
          {texto: '¡Proceso completado!', desde: 'completado', color: '#7CE38B'},
        ]},
        {en: 'resumen', tipo: 'hoja', hoja: {archivo: 'resumen.xlsx', hoja: 'Resumen_Productos', columnas: 2, anchos: {A: 280, B: 220}, filas: 6,
          celdas: [...tabla('A1', [['Producto', 'Total'], ['Café', 3510], ['Chocolate', 1980], ['Té', '1662,5'], ['Galletas', 715]], {derecha: [1]}), {ref: 'A6', valor: 'Total', desde: 'siete', negrita: true}, {ref: 'B6', valor: '7867,5', desde: 'siete', alinear: 'right'}]}},
      ],
    },
    '12': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'ventas_marzo.xlsx', hoja: 'Datos', columnas: 5, anchos: {A: 220, B: 200, C: 160, D: 160, E: 200}, filas: 3,
          celdas: [...tabla('A1', [['Fecha', 'Producto', 'Cantidad', 'Precio', 'Total']]), {ref: 'A2', valor: '05/03/2026', desde: 0}, {ref: 'B2', valor: 'Café', desde: 0}, {ref: 'C2', valor: 13, desde: 0, alinear: 'right'}, {ref: 'D2', valor: 'N/A', desde: 0, ...ROJO}, {ref: 'E2', valor: '(vacío)', desde: 'vacio', ...ROJO}],
          globos: [{a: 'E2', texto: '13 × vacío = vacío', desde: 'multiplicar'}]}},
        {en: 'trece#2', tipo: 'cifra', valor: '−234', texto: '13 cafés desaparecieron del total sin aviso · real: 8.101,5', color: 'rojo', sfx: 'sfx:error'},
      ],
    },
    '13': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'codigo', archivo: 'script_chatgpt_v2.py', codigo: `    try:\n        df = pd.read_excel(archivo, sheet_name="Datos", engine="openpyxl")\n        ...\n    except Exception as e:\n        print(f"Error en {archivo.name}: {e}")`, velocidad: 200, tamano: 30, ancho: 1500,
          resaltar: [{lineas: [4, 5], desde: 'imprime'}]},
        {en: 'silencio', capa: true, tipo: 'pildora', texto: 'Un libro dañado desaparece con una línea que nadie lee', abajo: true},
      ],
    },
    '14': {
      fondo: 'oscuro',
      paso: {n: 'REVISADO', prefijo: '✅', texto: '19 líneas'},
      bloques: [
        {en: 0, tipo: 'codigo', archivo: 'script_revisado.py (fragmento)', codigo: REV, velocidad: 180, tamano: 26, ancho: 1100,
          resaltar: [{lineas: [5, 6, 7, 8, 9], desde: 'tres'}],
          salida: [{texto: '$ python script_revisado.py', desde: 'ejecutarla'}, {texto: '⚠ 1 ventas sin precio válido:', desde: 'mostro', color: '#FFE500'}, {texto: 'ventas_marzo.xlsx  Café  13', desde: 'mostro+0.4'}], tituloSalida: 'Terminal'},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
          {titulo: 'Tiempo', texto: 'IA: código en segundos', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
          {titulo: 'Precisión', texto: 'Resumen bonito… e incompleto', icono: 'fluent-emoji:bullseye', desde: 'precision'},
          {titulo: 'Errores', texto: '1 ruidoso (fácil) · 1 silencioso', icono: 'fluent-emoji:warning', desde: 'errores'},
        ]},
        {en: 'ojo', capa: true, tipo: 'pildora', texto: 'Nadie le dijo que los datos venían sucios · nadie revisó el total', abajo: true},
      ],
    },
    '16': {
      paso: {n: 'TRUCO', prefijo: '💡', texto: 'Pídelo mejor'},
      bloques: [...chatReal('El mensaje recomendado', [{rol: 'yo', texto: '…ignora los archivos temporales, avísame si hay precios o cantidades que no son números y muestra cuántas filas leíste de cada archivo.', desde: 'vigilar', duracion: 3}])],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Lo que sí debes aprender', items: [
          {icono: 'fluent-emoji:input-numbers', texto: 'Tipos de datos', desde: 'tipos'},
          {icono: 'fluent-emoji:white-large-square', texto: 'Valores vacíos', desde: 'vacios'},
          {icono: 'fluent-emoji:file-folder', texto: 'Rutas y archivos', desde: 'rutas'},
          {icono: 'fluent-emoji:warning', texto: 'Leer un error', desde: 'error'},
          {icono: 'fluent-emoji:balance-scale', texto: 'Verificar totales', desde: 'verificar'},
        ]},
      ],
    },
    '18': aporte('Lo que les digo a mis estudiantes', 'La IA es un asistente rápido y muy seguro de sí mismo: le delegas el trabajo, no la responsabilidad.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Leer código', desde: 'leer'}, {texto: 'Conocer tus datos', desde: 'datos'}, {texto: 'Verificar totales', desde: 'verificar'}],
          [{texto: 'Memorizar sintaxis', desde: 'memorizar'}, {texto: 'Escribir todo desde cero', desde: 'cero'}], 'dejar'), en: 0},
        {en: 'responde', capa: true, tipo: 'pildora', texto: 'La IA escribe. Tú respondes por el resultado.', abajo: true},
      ],
    },
    '20': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Aprender Python en 2027', items: [
        {texto: '1. Pide el código', desde: 'pide', icono: OPENAI},
        {texto: '2. Pide que lo explique línea por línea', desde: 'explique', icono: 'fluent-emoji:speech-balloon'},
        {texto: '3. Ejecútalo con datos difíciles', desde: 'ejecutalo', icono: 'fluent-emoji:test-tube'},
        {texto: '4. Compara el total con Excel', desde: 'compara', icono: 'vscode-icons:file-type-excel'},
      ]}],
    },
    '21': debate('¿Revisas el código que te da la IA?'),
    '22': canalYTienda('oscuro'),
    '23': cierre('Deja de hacer esto en Excel'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'oscuro',
      escenas: {
        '01': gancho([{texto: '«CORRECTAMENTE»', color: 'blanco', tamano: 130}, {texto: 'NO ERA CIERTO', color: 'amarillo', tamano: 150}], PY),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'ventas_marzo.xlsx', anchos: [260, 250, 320], filas: 3, celdas: [...tablaV('A1', [['Producto', 'Cantidad', 'Precio']]), {ref: 'A2', valor: 'Café'}, {ref: 'B2', valor: 13, alinear: 'right'}, {ref: 'C2', valor: 'N/A', ...ROJO}],
            notas: [{texto: 'Python lo leyó como vacío', desde: 'vacio', color: '#B3261E'}, {texto: '13 cafés fuera del total, sin aviso', desde: 'desaparecio', color: '#B3261E'}, {texto: 'Revisar el total es tu trabajo ✓', desde: 'revisar', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('indigo'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'indigo',
      escenas: {
        '01': gancho([{texto: 'EL ARCHIVO', color: 'blanco', tamano: 160}, {texto: 'QUE ROMPE', color: 'amarillo', tamano: 160}, {texto: 'TU SCRIPT', color: 'blanco', tamano: 160}], 'fluent-emoji:ghost'),
        '02': escenaV([
          {en: 0, tipo: 'icono', icono: 'fluent-emoji:ghost', texto: '~$ventas_marzo.xlsx', sub: 'Excel lo crea cuando el libro está abierto'},
          {en: 'falla', tipo: 'pildora', texto: '💥 Tu programa intenta abrirlo… y falla'},
          {en: 'solucion', tipo: 'formula', titulo: 'La solución: una línea', formula: 'if archivo.name.startswith("~$"): continue'},
        ]),
        '03': ctaV('oscuro'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿PYTHON', color: 'blanco', tamano: 150}, {texto: 'SIN', color: 'amarillo', tamano: 170}, {texto: 'APRENDER?', color: 'blanco', tamano: 150}],
    fondo: 'indigo',
    apoyoA: 'der',
    insignia: 'CÓDIGO DE IA · PRUEBA REAL',
    sticker: '«correctamente» ✗',
    marco: '#FFE500',
    figura: PY,
  },
};
