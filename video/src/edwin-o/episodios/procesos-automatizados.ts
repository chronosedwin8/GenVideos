import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/procesos-automatizados/manifest.json';
import m1 from '../../../public/edwin-o/procesos-automatizados/short-1/manifest.json';
import m2 from '../../../public/edwin-o/procesos-automatizados/short-2/manifest.json';
import {aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, veredicto} from './sinfiltros/ayudas';

/* Prueba real en Excel 365 (COM, Power Query desde una carpeta): canales/edwin-o/episodios/procesos-automatizados/codigo/resultados_com.txt */
const MESES = ['01-ene', '02-feb', '03-mar', '04-abr', '05-may', '06-jun', '07-jul', '08-ago', '09-sep', '10-oct', '11-nov', '12-dic'];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'procesos-automatizados',
  id: 'EdwinO-Automatizar',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '96', color: 'amarillo', tamano: 260}, {texto: 'VS 1', color: 'blanco', tamano: 220}]},
        {en: 'conte', capa: true, tipo: 'pildora', texto: '96 acciones cada mes… o un solo clic', abajo: true},
      ],
    },
    '02': presentacion(30, {titulo: 'Quédate hasta el final', texto: 'Una fórmula sencilla para decidir qué automatizar primero.', icono: 'fluent-emoji:gear'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:books', titulo: 'McKinsey Global Institute · «A future that works» (ene 2017)', texto: '2.000 actividades · unas 800 ocupaciones', color: 'azul'},
        {en: 'sesenta', tipo: 'cifra', valor: '≈ 60 %', texto: 'de las ocupaciones: al menos 30 % de actividades automatizables', color: 'naranja'},
        {en: 'cinco', capa: true, tipo: 'pildora', texto: 'Menos del 5 %, por completo: se automatizan tareas, no personas', abajo: true},
      ],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Lo repetitivo', items: [
        {icono: 'fluent-emoji:repeat-button', texto: 'Cada semana, cada mes', desde: 'semana'},
        {icono: 'fluent-emoji:hourglass-not-done', texto: 'Roba tiempo', desde: 'tiempo'},
        {icono: 'fluent-emoji:warning', texto: 'Donde más nos equivocamos', desde: 'equivocamos'},
      ]}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: '12 archivos mensuales'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Carpeta ventas_mensuales', items: MESES.slice(0, 6).map((m, i) => ({texto: `ventas_${m}.xlsx · 1.500 ventas`, desde: i === 0 ? 0 : 'carpeta', icono: 'vscode-icons:file-type-excel'}))},
        {en: 'necesito', capa: true, tipo: 'pildora', texto: '«El consolidado del año para mañana temprano»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: 'Camino manual: contar cada acción', desde: 'manual', icono: 'fluent-emoji:raised-hand'},
        {texto: 'Camino automático: Power Query lee la carpeta', desde: 'automatico', icono: 'fluent-emoji:gear'},
        {texto: 'Comparar con el total real', desde: 'comparo', icono: 'fluent-emoji:balance-scale'},
        {texto: 'Y llega un archivo nuevo', desde: 'nuevo', icono: 'fluent-emoji:new-button'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'CAMINO', texto: 'A mano'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: '8 acciones por archivo', items: [
          {texto: 'Abrir · ir a la hoja · seleccionar · copiar', desde: 'abrirlo', icono: 'fluent-emoji:computer-mouse'},
          {texto: 'Cambiar · ir al final · pegar · cerrar', desde: 'cambiar', icono: 'fluent-emoji:clipboard'},
        ]},
        {en: 'doce', tipo: 'cifra', valor: '8 × 12 = 96', texto: 'acciones cada mes', color: 'rojo'},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'cifra', valor: '≈ 683.000', texto: 'lo que suma un mes: si te saltas un archivo, el total queda corto… sin aviso', color: 'rojo'},
        {en: 'profesional', capa: true, tipo: 'pildora', texto: 'Se ve igual de profesional. Solo que está mal.', abajo: true},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'CAMINO', texto: 'Automático'},
      bloques: [
        {en: 0, tipo: 'editorpq', consulta: 'Consolidado', anchos: [260, 200, 160],
          estados: [{desde: 0, columnas: ['Name', 'Extension'], filas: MESES.slice(0, 5).map((m) => [`ventas_${m}.xlsx`, '.xlsx'])},
            {desde: 'combino', columnas: ['Venta', 'Zona', 'Monto'], filas: [['01-ene-0000', 'Sur', 512], ['01-ene-0001', 'Norte', 98], ['01-ene-0002', 'Centro', 734], ['…', '…', '…']]}],
          pasos: [{texto: 'Origen = Folder.Files(carpeta)', desde: 'carpeta'}, {texto: 'Solo archivos .xlsx', desde: 'filtro'}, {texto: 'Hoja Ventas de cada archivo', desde: 'hoja'}, {texto: 'Combinado', desde: 'combino'}, {texto: 'Tipo cambiado', desde: 'tipo'}]},
        {en: 'nombre', capa: true, tipo: 'pildora', texto: 'Combina por nombre de columna, aunque cambien de orden', abajo: true},
      ],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'cifra', valor: '3,7 s', texto: '18.000 ventas de 12 archivos', color: 'verde'},
        {en: 'coincidio', tipo: 'cifra', valor: '8.183.143 ✓', texto: 'exactamente el total real', color: 'verde', sfx: 'sfx:exito'},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:new-button', titulo: 'ventas_13-ene-siguiente.xlsx', texto: 'Se guarda en la misma carpeta', color: 'azul'},
        {en: 'segundos', tipo: 'cifra', valor: '2,4 s', texto: '19.500 ventas · suma correcta · sin tocar la consulta', color: 'verde'},
      ],
    },
    '12': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: '96 acciones → 1 clic', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: 'Total exacto, al peso', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: 'Saltarse un mes: −683.000 sin aviso', icono: 'fluent-emoji:warning', desde: 'errores'},
        {titulo: 'Calidad', texto: 'Cada paso documentado', icono: 'fluent-emoji:memo', desde: 'calidad'},
      ]}],
    },
    '13': {
      bloques: [{en: 0, tipo: 'lista', titulo: '¿Por qué se sigue haciendo a mano?', items: [
        {texto: '«Siempre se ha hecho así»', desde: 'siempre', icono: 'fluent-emoji:repeat-button'},
        {texto: 'Nadie mide el tiempo', desde: 'mide', icono: 'fluent-emoji:stopwatch'},
        {texto: 'No saben que hay alternativa', desde: 'alternativa', icono: 'fluent-emoji:red-question-mark'},
        {texto: 'Miedo a dañar algo', desde: 'miedo', icono: 'fluent-emoji:fearful-face'},
        {texto: 'Quien sabe no tiene tiempo de enseñar', desde: 'ensenar', icono: 'fluent-emoji:man-teacher'},
      ]}],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: '¿Qué automatizar primero?', formula: '=Minutos_por_vez*Veces_al_año', partes: [{texto: 'Minutos_por_vez', nota: '45 minutos', desde: 'cuarenta'}, {texto: 'Veces_al_año', nota: '12 veces', desde: 'mes'}]},
        {en: 'quinientos', tipo: 'cifra', valor: '540 min', texto: '= 9 horas al año', color: 'naranja'},
      ],
    },
    '15': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: '¿Con qué automatizar?', items: [
        {titulo: 'Power Query', texto: 'Unir y limpiar sin código', icono: 'fluent-emoji:inbox-tray', desde: 'unir'},
        {titulo: 'Tablas y fórmulas', texto: 'Cálculos que se actualizan', icono: 'vscode-icons:file-type-excel', desde: 'calculos'},
        {titulo: 'Macros', texto: 'Acciones en Excel de escritorio', icono: 'fluent-emoji:gear', desde: 'macros'},
        {titulo: 'Power Automate', texto: 'Flujos entre aplicaciones', icono: 'fluent-emoji:robot', desde: 'automate'},
      ]}],
    },
    '16': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Empieza pequeño', items: [
        {texto: 'Una sola tarea', desde: 'sola', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Un mes de las dos formas', desde: 'formas', icono: 'fluent-emoji:keycap-2'},
        {texto: 'Comparar totales', desde: 'compara', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Documentar y soltar lo manual', desde: 'documenta', icono: 'fluent-emoji:keycap-4'},
        {texto: 'Copia de los originales', desde: 'copia', icono: 'fluent-emoji:floppy-disk'},
      ]}],
    },
    '17': {
      bloques: [{en: 0, tipo: 'comparar', titulo: '¿Qué automatizar?',
        izq: {titulo: 'Sí', icono: 'fluent-emoji:check-mark-button', color: 'verde', items: [{texto: 'Repetitivo, frecuente, con reglas claras', desde: 'ideal', icono: '✓'}]},
        der: {titulo: 'Todavía no', icono: 'fluent-emoji:hourglass-not-done', color: 'rojo', desde: 'cambia', items: [{texto: 'Cambia cada vez · necesita criterio · 5 min al año', desde: 'cambia', icono: '✗'}]}}],
    },
    '18': aporte('¿Qué haces igual cada mes?', 'En cada empresa pregunto qué se hace todos los meses de la misma forma. La primera respuesta casi siempre se puede automatizar.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Power Query para lo repetitivo', desde: 'repetitivo'}, {texto: 'Medir minutos × veces al año', desde: 'medir'}, {texto: 'Empezar por una tarea', desde: 'empezar'}],
          [{texto: 'Copiar y pegar archivos cada mes', desde: 'copiar'}, {texto: 'Confiar en que nadie se salta uno', desde: 'confiar'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: '3 tareas repetidas · minutos × veces al año · empieza por la mayor.', color: 'magenta'}],
    },
    '21': debate('¿Qué haces a mano cada mes?'),
    '22': canalYTienda('naranja'),
    '23': cierre('¿El fin de los cursos de Excel?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: '96', color: 'amarillo', tamano: 260}, {texto: 'ACCIONES', color: 'blanco', tamano: 170}, {texto: 'O 1 CLIC', color: 'blanco', tamano: 170}], 'fluent-emoji:gear'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: '8 × 12 = 96', texto: 'acciones a mano, cada mes', icono: 'fluent-emoji:computer-mouse'},
          {en: 'carpeta', tipo: 'cifra', valor: '3,7 s', texto: 'Power Query leyó la carpeta · total exacto', icono: 'fluent-emoji:check-mark-button'},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: '¿QUÉ', color: 'blanco', tamano: 190}, {texto: 'AUTOMATIZAR', color: 'amarillo', tamano: 140}, {texto: 'PRIMERO?', color: 'blanco', tamano: 170}], 'fluent-emoji:thinking-face'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'La cuenta', formula: '=Minutos_por_vez*Veces_al_año', partes: [{texto: 'Minutos_por_vez', nota: '45 min', desde: 'cuarenta'}, {texto: 'Veces_al_año', nota: '12', desde: 'mes'}]},
          {en: 'quinientos', tipo: 'cifra', valor: '540 min', texto: '= 9 horas al año', icono: 'fluent-emoji:stopwatch'},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '96', color: 'amarillo', tamano: 240}, {texto: 'ACCIONES', color: 'blanco', tamano: 150}, {texto: 'O 1 CLIC', color: 'blanco', tamano: 160}],
    fondo: 'naranja',
    apoyoA: 'der',
    insignia: 'PRUEBA REAL',
    sticker: '3,7 s ✅',
    marco: '#1E9E4A',
    figura: 'fluent-emoji:gear',
  },
};
