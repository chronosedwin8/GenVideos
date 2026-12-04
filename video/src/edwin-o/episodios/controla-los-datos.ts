import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/controla-los-datos/manifest.json';
import m1 from '../../../public/edwin-o/controla-los-datos/short-1/manifest.json';
import m2 from '../../../public/edwin-o/controla-los-datos/short-2/manifest.json';
import {AMARILLO, ROJO, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales en Excel 365 (COM + teclado real): canales/edwin-o/episodios/controla-los-datos/codigo/resultados_com.txt */
const ENC = ['Código', 'Cliente', 'Zona', 'Cantidad'];
const BASE = tabla('A1', [ENC, ['C-01', 'Ana', 'Norte', 5], ['C-02', 'Luis', 'Sur', 12]], {derecha: [3]});
const H = {archivo: 'Pedidos.xlsx', hoja: 'Plantilla', columnas: 6, anchos: {A: 150, B: 190, C: 200, D: 160, E: 40, F: 220}, filas: 9, altoFila: 30};
const ZONAS_PREVIAS = tabla('A1', [['Zona'], ['Norte'], ['norte '], ['Nrte'], ['Sur']]);
const HZ = {archivo: 'Pedidos.xlsx', hoja: 'Zonas', columnas: 3, anchos: {A: 260, B: 300, C: 300}, filas: 7, altoFila: 34};

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'controla-los-datos',
  id: 'EdwinO-ValidacionDatos',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...BASE, {ref: 'C4', valor: 'Nortee', desde: 'copia', ...ROJO}],
          menu: [{ancla: 'C4', items: ['Norte', 'Sur', 'Centro'], desde: 0, hasta: 'copia'}]}},
        {en: 'desaparece', capa: true, tipo: 'pildora', texto: '⚠️ Entró igual… y la regla desapareció', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '02': presentacion(21, {titulo: 'Quédate hasta el final', texto: 'Cómo encontrar en dos clics los datos inválidos de tu archivo.', icono: 'fluent-emoji:red-circle'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:seul-ciudad', titulo: 'Samsung Securities · abril de 2018', texto: '≈ 2.800 millones de acciones que no existían · más de 100.000 millones de dólares', lado: 'izq'},
        {en: 'doce', tipo: 'cifra', valor: '≈ −12 %', texto: 'la acción, ese mismo día', color: 'rojo'},
        {en: 'excel', capa: true, tipo: 'pildora', texto: 'No fue Excel: un sistema aceptó un dato absurdo sin preguntar', abajo: true},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HZ, celdas: [{ref: 'A1', valor: 'Zona', negrita: true}, {ref: 'A2', valor: 'Norte', desde: 'manera'}, {ref: 'A3', valor: 'norte ', desde: 'espacio', ...AMARILLO}, {ref: 'A4', valor: 'Nrte', desde: 'espacio', ...AMARILLO}],
          globos: [{a: 'A3', texto: 'Para Excel: tres zonas distintas', desde: 'cuadra'}]}},
        {en: 'evitar', capa: true, tipo: 'pildora', texto: 'La validación existe para evitarlo… ¿lo evita?', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'La plantilla de pedidos'},
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Tres reglas de validación', items: [
          {titulo: 'Zona', texto: 'Lista: Norte · Sur · Centro', icono: 'fluent-emoji:world-map', desde: 'desplegable'},
          {titulo: 'Cantidad', texto: 'Número entero entre 1 y 100', icono: 'fluent-emoji:input-numbers', desde: 'entero'},
          {titulo: 'Código', texto: 'Sin repetidos (fórmula con CONTAR.SI)', icono: 'fluent-emoji:label', desde: 'personalizada'},
        ]},
        {en: 'perfecto', capa: true, tipo: 'pildora', texto: '«Con esas reglas, nadie se puede equivocar»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Cinco formas de meter un dato', items: [
        {texto: 'Escribirlo', desde: 'escribiendolo', icono: 'fluent-emoji:keyboard'},
        {texto: 'Copiar y pegar (Ctrl+V)', desde: 'copiando', icono: 'fluent-emoji:clipboard'},
        {texto: 'Pegado especial › Valores', desde: 'valores', icono: 'fluent-emoji:memo'},
        {texto: 'En una hoja protegida', desde: 'protegida', icono: 'fluent-emoji:locked'},
        {texto: 'Datos que ya estaban', desde: 'antes', icono: 'fluent-emoji:card-file-box'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'Escribir'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: BASE, escritura: [{celda: 'C4', texto: 'Nortee', desde: 'escribe', duracion: 1, enter: 'detiene'}]}},
        {en: 'mensaje', tipo: 'tarjeta', icono: 'fluent-emoji:cross-mark', titulo: 'Microsoft Excel', texto: 'Este valor no coincide con las restricciones de validación de datos definidas para esta celda.  [Reintentar]  [Cancelar]', color: 'rojo'},
        {en: 'advertencia', capa: true, tipo: 'pildora', texto: 'Estilo Advertencia o Información: se acepta con un clic', abajo: true},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'Copiar y pegar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...BASE, {ref: 'F1', valor: 'Nortee', desde: 'escribi', ...AMARILLO}, {ref: 'C4', valor: 'Nortee', desde: 'pegue', ...ROJO}, {ref: 'D4', valor: 5000, desde: 'cinco', alinear: 'right' as const, ...ROJO}],
          globos: [{a: 'C4', texto: 'Validación: ninguna', desde: 'regla', color: '#E5197F'}]}},
        {en: 'pegue', capa: true, tipo: 'pildora', texto: '⌨️ Ctrl+V → entra sin aviso', abajo: true, sfx: false},
      ],
    },
    '09': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'Pegar solo valores'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...BASE, {ref: 'C4', valor: 'Nortee', desde: 'igual', ...ROJO}],
          menu: [{ancla: 'C4', items: ['Norte', 'Sur', 'Centro'], desde: 'regla#2', hasta: 'teclado'}],
          globos: [{a: 'C4', texto: 'La regla sigue… y el dato no la cumple', desde: 'adentro'}]}},
        {en: 'teclado', capa: true, tipo: 'pildora', texto: 'Solo revisa lo que se escribe, no lo que se pega', abajo: true},
      ],
    },
    '10': {
      paso: {n: 4, prefijo: 'PRUEBA', texto: 'Hoja protegida'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...BASE, {ref: 'D4', valor: 5000, desde: 'pegue', alinear: 'right' as const, ...ROJO}],
          globos: [{a: 'D4', texto: 'Regla: entero 1–100 · dato: 5000', desde: 'adentro'}]}},
        {en: 'protejo', capa: true, tipo: 'pildora', texto: '🔒 Revisar › Proteger hoja (celdas de entrada desbloqueadas)', abajo: true, sfx: false},
      ],
    },
    '11': {
      paso: {n: 5, prefijo: 'PRUEBA', texto: 'Lo que ya estaba'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HZ, celdas: ZONAS_PREVIAS, menu: [{ancla: 'A3', items: ['Norte', 'Sur', 'Centro'], desde: 'cree', hasta: 'nada'}]}},
        {en: 'nada', capa: true, tipo: 'pildora', texto: 'Excel no dijo nada', abajo: true},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HZ, celdas: ZONAS_PREVIAS, resaltes: [{rango: 'A3', desde: 'circulos', color: '#E53935'}, {rango: 'A4', desde: 'circulos', color: '#E53935'}],
          globos: [{a: 'A4', texto: '2 círculos rojos', desde: 'circulos', color: '#E53935'}]}},
        {en: 'opcion', capa: true, tipo: 'pildora', texto: 'Datos › Validación de datos › Rodear con un círculo datos no válidos', abajo: true},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'El resultado: 1 de 5', items: [
          {titulo: 'Escribir', texto: 'Bloqueado ✓', icono: 'fluent-emoji:check-mark-button', desde: 'escribirlo'},
          {titulo: 'Ctrl+V', texto: 'Entra y borra la regla ✗', icono: 'fluent-emoji:cross-mark', desde: 'otras'},
          {titulo: 'Pegar valores · hoja protegida', texto: 'Entra ✗', icono: 'fluent-emoji:cross-mark', desde: 'otras'},
          {titulo: 'Datos previos', texto: 'Sin aviso ✗', icono: 'fluent-emoji:cross-mark', desde: 'otras'},
        ]},
        {en: 'calidad', capa: true, tipo: 'pildora', texto: 'Una ayuda, no una garantía', abajo: true},
      ],
    },
    '14': {
      paso: {n: 1, prefijo: 'SOLUCIÓN', texto: 'Listas que crecen'},
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Se agrega «Oeste» a la tabla TZonas',
          izq: {titulo: '=Listas!$A$2:$A$4', icono: 'fluent-emoji:cross-mark', color: 'rojo', items: [{texto: '«Oeste» no vale', desde: 'reconocio', icono: '✗'}]},
          der: {titulo: '=INDIRECTO("TZonas[Zonas]")', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'indirecto', items: [{texto: '«Oeste» sí vale', desde: 'indirecto', icono: '✓'}]}},
      ],
    },
    '15': {
      paso: {n: 2, prefijo: 'SOLUCIÓN', texto: 'Columna de control'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=SI(CONTAR.SI(TZonas[Zonas];C2)=0;"Revisar zona";"")',
          celdas: [...tabla('A1', [[...ENC, null, 'Control'], ['C-01', 'Ana', 'Norte', 5, null, null], ['C-02', 'Luis', 'Sur', 12, null, null], ['C-03', 'Marta', 'Nortee', 8, null, null], ['C-04', 'Pedro', 'Centro', 3, null, null]], {derecha: [3]}),
            {ref: 'F4', valor: 'Revisar zona', desde: 'revisar', ...AMARILLO}]}},
        {en: 'detecta', capa: true, tipo: 'pildora', texto: 'Detecta lo que se pegó · se filtra y se cuenta', abajo: true},
      ],
    },
    '16': {
      paso: {n: 3, prefijo: 'SOLUCIÓN', texto: 'Otra forma de capturar'},
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Que nadie escriba directo en tu base', items: [
        {icono: 'fluent-emoji:clipboard', texto: 'Formulario (p. ej., Microsoft Forms)', desde: 'forms'},
        {icono: 'vscode-icons:file-type-excel', texto: 'Respuestas en Excel, revisadas', desde: 'respuestas'},
        {icono: 'fluent-emoji:gear', texto: 'Macros: otro video', desde: 'macros'},
      ]}],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'La revisión semanal', items: [
          {texto: 'Rodear con un círculo datos no válidos', desde: 'rodear', icono: 'fluent-emoji:red-circle'},
          {texto: 'Filtrar la columna de control', desde: 'filtrar', icono: 'lucide:filter'},
          {texto: 'Lista de zonas con UNICOS', desde: 'unicos', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
        ]},
        {en: 'minutos', capa: true, tipo: 'pildora', texto: '⏱️ 3 minutos por semana', abajo: true},
      ],
    },
    '18': aporte('El mensaje de entrada', 'En cada plantilla agrego un mensaje de entrada que explica qué se debe escribir.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Estilo Detener', desde: 'detener'}, {texto: 'Listas que salen de tablas', desde: 'tablas'}, {texto: 'Columna de control', desde: 'columna'}, {texto: 'Revisión con círculos', desde: 'circulos'}],
          [{texto: 'Creer que la lista lo detiene todo', desde: 'creer'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Abre una plantilla con validación y usa «Rodear con un círculo datos no válidos». ¿Cuántos círculos aparecen?', color: 'magenta'}],
    },
    '21': debate('¿Cuántos círculos te salieron?'),
    '22': canalYTienda('noche'),
    '23': cierre('Excel vs Google Sheets'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: 'NO DEJA', color: 'blanco', tamano: 170}, {texto: 'ESCRIBIRLO…', color: 'blanco', tamano: 150}, {texto: '¡PERO SÍ PEGARLO!', color: 'amarillo', tamano: 120}], 'fluent-emoji:clipboard'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Pedidos.xlsx', anchos: [330, 500], filas: 5,
            celdas: [...tablaV('A1', [['Cliente', 'Zona'], ['Ana', 'Norte'], ['Luis', 'Sur'], ['Marta', null]]), {ref: 'B4', valor: 'Nortee', desde: 'pegas', ...ROJO}],
            notas: [{texto: 'Ctrl+V: entra y borra la regla ✗', desde: 'pegas', color: '#B3261E'}, {texto: 'Pegar valores: entra igual ✗', desde: 'especial', color: '#B3261E'}, {texto: 'Rodear con un círculo datos no válidos ✓', desde: 'encontrarlos', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: 'DOS CLICS', color: 'amarillo', tamano: 180}, {texto: 'PARA ENCONTRAR', color: 'blanco', tamano: 120}, {texto: 'DATOS MALOS', color: 'blanco', tamano: 150}], 'fluent-emoji:red-circle'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Pedidos.xlsx', anchos: [830], filas: 6, celdas: tablaV('A1', [['Zona'], ['Norte'], ['norte '], ['Nrte'], ['Sur']]),
            resaltes: [{rango: 'A3', desde: 'marca', color: '#E53935'}, {rango: 'A4', desde: 'marca', color: '#E53935'}],
            notas: [{texto: 'Datos › Validación de datos', desde: 'menu'}, {texto: 'Rodear con un círculo datos no válidos', desde: 'elige', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'COPIAR Y PEGAR', color: 'blanco', tamano: 130}, {texto: 'SE SALTA', color: 'amarillo', tamano: 170}, {texto: 'TU VALIDACIÓN', color: 'blanco', tamano: 130}],
    fondo: 'noche',
    apoyoA: 'izq',
    insignia: 'PRUEBA REAL',
    sticker: '4 de 5 se colaron',
    marco: '#E5197F',
    filas: [['Zona', 'Cantidad'], ['Norte', '5'], ['Nortee ✗', '5000 ✗']],
    resaltarFila: 2,
  },
};
