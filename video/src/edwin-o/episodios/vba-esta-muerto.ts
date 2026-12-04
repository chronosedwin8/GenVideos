import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/vba-esta-muerto/manifest.json';
import m1 from '../../../public/edwin-o/vba-esta-muerto/short-1/manifest.json';
import m2 from '../../../public/edwin-o/vba-esta-muerto/short-2/manifest.json';
import {ROJO, VERDE, aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt y codigo/resultados_macro.txt · macro de ChatGPT: codigo/macro_chatgpt.bas */
const LENTA = `For i = 2 To 20001
    If Cells(i, 4).Value > 500 Then
        Cells(i, 5).Value = "Alta"
    Else
        Cells(i, 5).Value = "Normal"
    End If
Next i`;
const RAPIDA = `datos = Range("D2:D20001").Value
ReDim res(1 To 20000, 1 To 1)
For i = 1 To 20000
    If datos(i, 1) > 500 Then res(i, 1) = "Alta" Else res(i, 1) = "Normal"
Next i
Range("F2:F20001").Value = res`;
const RES = [['Zona', 'Pan', 'Té', 'Café', 'Total'], ['Sur', '1.013.109', '1.031.786', '987.975', '3.032.870'], ['Centro', '1.007.144', '1.000.264', '973.357', '2.980.765'],
  ['Norte', '1.004.378', '1.043.277', '1.001.719', '3.049.374'], ['Total', '3.024.631', '3.075.327', '2.963.051', '9.063.009']];
const RES2 = [['Zona', 'Pan', 'Té', 'Café', 'Total'], ['Sur', '1.014.309', '1.031.786', '987.975', '3.034.070'], ['Centro', '1.007.144', '1.000.264', '973.357', '2.980.765'],
  ['Norte', '1.004.378', '1.043.277', '1.001.719', '3.049.374'], ['norte', '0', '0', '500', '500'], ['Total', '3.025.831', '3.075.327', '2.963.551', '9.064.709']];
const H = {archivo: 'Ventas.xlsm', hoja: 'Resumen', columnas: 5, anchos: {A: 170, B: 180, C: 180, D: 180, E: 200}, filas: 8, altoFila: 32};

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'vba-esta-muerto',
  id: 'EdwinO-VBAMuerto',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿VBA ESTÁ', color: 'blanco', tamano: 170}, {texto: 'MUERTO?', color: 'amarillo', tamano: 210}]},
        {en: 'ejecute', capa: true, tipo: 'pildora', texto: '🧪 Macros reales · una escrita por ChatGPT · tiempos medidos', abajo: true},
      ],
    },
    '02': presentacion(25, {titulo: 'Quédate hasta el final', texto: 'El cambio que hizo una macro 41 veces más rápida.', icono: 'fluent-emoji:rocket'}),
    '03': {
      bloques: [{en: 0, tipo: 'cronologia', titulo: 'Automatizar Excel', items: [
        {fecha: 'Años 90', texto: 'VBA llega a Excel', desde: 'noventa', icono: 'vscode-icons:file-type-excel'},
        {fecha: '2022', texto: 'Macros de internet bloqueadas por defecto', desde: 'veintidos', icono: 'fluent-emoji:shield'},
        {fecha: 'Hoy', texto: 'Office Scripts · Power Query · Python · IA', desde: 'alternativas', icono: 'fluent-emoji:sparkles'},
      ]}],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Lo que está en juego', items: [
        {icono: 'fluent-emoji:file-folder', texto: 'Archivos con macros críticas', desde: 'archivos'},
        {icono: 'fluent-emoji:hammer-and-wrench', texto: '¿Rehacerlos?', desde: 'rehacer'},
        {icono: 'fluent-emoji:books', texto: '¿Vale la pena aprender VBA?', desde: 'vale'},
      ]}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: '20.000 ventas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, hoja: 'Ventas', columnas: 4, anchos: {A: 180, B: 160, C: 160, D: 140}, celdas: tabla('A1', [['Venta', 'Zona', 'Producto', 'Monto'], ['V-00000', 'Sur', 'Pan', 512], ['V-00001', 'Norte', 'Té', 98], ['V-00002', 'Centro', 'Café', 734], ['…', '…', '…', '…']], {derecha: [3]})}},
        {en: 'boton', capa: true, tipo: 'pildora', texto: '«Un botón que me arme el resumen por zona y producto»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Tres pruebas', items: [
        {texto: '¿VBA sigue funcionando en Excel 365?', desde: 'comprobar', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Macro mal escrita vs bien escrita', desde: 'comparar', icono: 'fluent-emoji:keycap-2'},
        {texto: 'Macro de ChatGPT con datos limpios y con trampas', desde: 'pedirle', icono: 'fluent-emoji:keycap-3'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: '¿Sigue vivo?'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'vscode-icons:file-type-excel', titulo: 'Excel para Microsoft 365 · versión 16.0', texto: 'Módulo de VBA creado y ejecutado el 30/11/2026 ✓', color: 'verde'},
        {en: 'sano', capa: true, tipo: 'pildora', texto: 'Vivo… pero ¿sano?', abajo: true},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'La macro lenta'},
      bloques: [{en: 0, tipo: 'codigo', archivo: 'Módulo1 · CeldaPorCelda', codigo: LENTA, velocidad: 160, tamano: 32, ancho: 1150,
        salida: [{texto: '20.000 filas → 2,50 s', desde: 'tardo', color: '#FF6B6B'}], tituloSalida: 'Tiempo'}],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'codigo', archivo: 'Módulo1 · ConMatriz', codigo: RAPIDA, velocidad: 160, tamano: 30, ancho: 1150,
          salida: [{texto: '0,061 s (×41)', desde: 'milesimas', color: '#4ADE80'}, {texto: 'Mismos resultados ✓', desde: 'exactamente', color: '#4ADE80'}], tituloSalida: 'Tiempo'},
        {en: 'problema', capa: true, tipo: 'pildora', texto: 'El problema nunca fue VBA: fue cómo se escribe', abajo: true},
      ],
    },
    '10': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'La macro de ChatGPT'},
      bloques: [
        ...chatReal('chatgpt.com · plan gratuito', [
          {rol: 'yo', texto: 'En la hoja «Ventas» (Venta, Zona, Producto, Monto; unas 20.000 filas) escríbeme una macro que cree una hoja «Resumen» con zonas en filas, productos en columnas, totales y formato de miles. Procedimiento: CrearResumen.', desde: 'pedi', duracion: 3},
          {rol: 'ia', texto: 'Sub CrearResumen()\n    …\n    datos = wsDatos.Range("A1:D" & ultimaFila).Value\n    Set zonas = CreateObject("Scripting.Dictionary")\n    …(155 líneas)\nEnd Sub', desde: 'segundos'},
        ]),
        {en: 'revise', capa: true, tipo: 'pildora', texto: '✓ Matrices en memoria y diccionarios: la forma rápida', abajo: true},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: tabla('A1', RES, {desde: 'tabla', derecha: [1, 2, 3, 4]})}},
        {en: 'coincidieron', capa: true, tipo: 'pildora', texto: '✅ 0,23 s · todas las celdas coinciden con la suma real', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Tres filas trampa', items: [
          {texto: 'Zona «norte» en minúscula', desde: 'minuscula', icono: 'fluent-emoji:warning'},
          {texto: 'Monto «N/A»', desde: 'dice', icono: 'fluent-emoji:warning'},
          {texto: 'Monto «1.200» como texto', desde: 'doscientos', icono: 'fluent-emoji:warning'},
        ]},
        {en: 'resultado', tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', RES2, {derecha: [1, 2, 3, 4]}), ...tabla('A6', [['norte', '0', '0', '500', '500']], {sinEnc: true, desde: 'creo', derecha: [1, 2, 3, 4], estilo: () => ROJO})],
          globos: [{a: 'A6', texto: 'Zona nueva, aparte de «Norte»', desde: 'separada', color: '#E5197F'}]}},
        {en: 'cero', capa: true, tipo: 'pildora', texto: '«N/A» contado como 0, sin aviso', abajo: true},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'La IA escribe VBA… y tú lo revisas',
          izq: {titulo: 'Lo que hizo la IA', icono: 'logos:openai-icon', color: 'verde', items: [{texto: 'Estructura, velocidad, formato', desde: 'escribe', icono: '✓'}]},
          der: {titulo: 'Lo que faltó', icono: 'fluent-emoji:man-teacher', color: 'rojo', desde: 'conoce', items: [{texto: 'Diccionario que no distinga mayúsculas', desde: 'diccionario', icono: '✗'}, {texto: 'Avisar si un monto no es número', desde: 'avise', icono: '✗'}]}},
      ],
    },
    '14': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: '¿Vive?', texto: 'Sí, en Excel de escritorio', icono: 'fluent-emoji:beating-heart', desde: 'vivo'},
        {titulo: 'Tiempo', texto: '×41 bien escrita', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: 'Exacta con datos limpios', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: '2 de 3 trampas sin aviso', icono: 'fluent-emoji:warning', desde: 'errores'},
      ]}],
    },
    '15': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Dónde VBA sí está en riesgo', items: [
        {texto: 'No funciona en Excel para la web ni en el celular', desde: 'web', icono: 'fluent-emoji:globe-with-meridians'},
        {texto: 'Macros de internet: bloqueadas por defecto', desde: 'bloqueados', icono: 'fluent-emoji:shield'},
        {texto: 'Empresas que desactivan las macros', desde: 'desactivan', icono: 'fluent-emoji:no-entry'},
      ]}],
    },
    '16': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'Las alternativas', items: [
        {titulo: 'Power Query', texto: 'Traer y limpiar datos sin código', icono: 'fluent-emoji:inbox-tray', desde: 'power'},
        {titulo: 'Fórmulas modernas', texto: 'AGRUPARPOR, FILTRAR…', icono: 'vscode-icons:file-type-excel', desde: 'agrupar'},
        {titulo: 'Office Scripts', texto: 'Excel en la nube (cuentas de trabajo o estudio)', icono: 'fluent-emoji:cloud', desde: 'scripts'},
        {titulo: 'Python en Excel', texto: 'Análisis', icono: 'logos:python', desde: 'python'},
      ]}],
    },
    '17': {
      bloques: [{en: 0, tipo: 'lista', titulo: '¿Qué aprender en 2027?', items: [
        {texto: 'Power Query y fórmulas modernas', desde: 'primero', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Leer VBA, aunque lo escriba la IA', desde: 'leer', icono: 'fluent-emoji:keycap-2'},
        {texto: 'Office Scripts, si trabajas en la nube', desde: 'nube', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Pedirle a la IA cambios concretos', desde: 'concretos', icono: 'fluent-emoji:keycap-4'},
      ]}],
    },
    '18': aporte('Primero sin código', 'Antes de escribir una macro, me pregunto si Power Query o una fórmula lo resuelven sin código.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'VBA en Excel de escritorio', desde: 'escritorio'}, {texto: 'Leer y revisar código', desde: 'revisar'}, {texto: 'Macros que trabajan en memoria', desde: 'memoria'}],
          [{texto: 'Macros celda por celda', desde: 'celda'}, {texto: 'Código de IA sin probar con datos reales', desde: 'usar'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Pídele a la IA una macro para tu informe y pruébala con 3 filas trampa: una minúscula, un texto y una celda vacía.', color: 'magenta'}],
    },
    '21': debate('¿Sigues usando macros?'),
    '22': canalYTienda('noche'),
    '23': cierre('Nombres y LET'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: '2,5 s', color: 'blanco', tamano: 200}, {texto: '→ 0,06 s', color: 'amarillo', tamano: 190}], 'fluent-emoji:rocket', 'La misma macro'),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: 'Celda por celda', texto: '20.000 filas: 2,50 s', icono: 'fluent-emoji:snail', color: 'rojo'},
            abajo: {titulo: 'Matriz en memoria', texto: '0,061 s · ×41 · mismos resultados', icono: 'fluent-emoji:rocket', color: 'verde', desde: 'segunda'}},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: 'LA MACRO', color: 'blanco', tamano: 170}, {texto: 'DE CHATGPT', color: 'amarillo', tamano: 150}, {texto: '¿FUNCIONA?', color: 'blanco', tamano: 160}], 'logos:openai-icon'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Resumen', anchos: [380, 450], filas: 6,
            celdas: [...tablaV('A1', [['Zona', 'Total'], ['Sur', '3.034.070'], ['Centro', '2.980.765'], ['Norte', '3.049.374']]), {ref: 'A5', valor: 'norte', desde: 'minuscula', ...ROJO}, {ref: 'B5', valor: '500', desde: 'minuscula', ...ROJO}],
            notas: [{texto: 'Datos limpios: exacta ✓', desde: 'limpios', color: '#1E9E4A'}, {texto: '«norte» = zona nueva ✗', desde: 'minuscula', color: '#B3261E'}, {texto: '«N/A» = 0, sin aviso ✗', desde: 'cero', color: '#B3261E'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿VBA', color: 'blanco', tamano: 200}, {texto: 'ESTÁ', color: 'blanco', tamano: 160}, {texto: 'MUERTO?', color: 'amarillo', tamano: 200}],
    fondo: 'noche',
    apoyoA: 'der',
    insignia: 'PRUEBA REAL 2027',
    sticker: '×41 más rápida',
    marco: '#7C3AED',
    codigo: 'Sub CrearResumen()\n  datos = Range("A1:D…").Value\n  …\nEnd Sub',
  },
};
