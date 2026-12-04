import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/analista-sin-ia/manifest.json';
import m1 from '../../../public/edwin-o/analista-sin-ia/short-1/manifest.json';
import m2 from '../../../public/edwin-o/analista-sin-ia/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Experimento real (28 nov 2026): canales/edwin-o/episodios/analista-sin-ia/codigo/ — cada código M se ejecutó en Power Query (COM) */
const COLS = ['Fecha', 'Cliente', 'Monto'];
const SUCIO = [
  ['03/04/2026', 'ana ruiz', '$1.200,50'], ['2026-04-05', 'LUIS PEÑA', '980'], ['6 abr 2026', 'Marta Díaz ', '1.050'], ['04/07/2026', 'Pedro Gómez', '450'],
  ['15/04/2026', 'Ana Ruiz', 'N/A'], ['18/04/2026', 'sofía torres', ' 320,75 '], ['03/04/2026', 'ana ruiz', '$1.200,50'], ['22/04/2026', 'Juan Pérez', '2.300'],
];
const SIN_IA = [
  ['3/04/2026', 'Ana Ruiz', '1.200,50'], ['5/04/2026', 'Luis Peña', '980'], ['Error', 'Marta Díaz', '1.050'], ['4/07/2026', 'Pedro Gómez', '450'],
  ['15/04/2026', 'Ana Ruiz', null], ['18/04/2026', 'Sofía Torres', '320,75'], ['22/04/2026', 'Juan Pérez', '2.300'],
];
const H = {archivo: 'Ventas.xlsx', hoja: 'Limpio', columnas: 4, anchos: {A: 230, B: 260, C: 200, D: 300}, filas: 10};

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'analista-sin-ia',
  id: 'EdwinO-AnalistaSinIA',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿QUIÉN SE QUEDA', color: 'blanco', tamano: 140}, {texto: 'ATRÁS?', color: 'amarillo', tamano: 220}]},
        {en: 'peor', capa: true, tipo: 'pildora', texto: '⚠️ El que peor terminó usó la IA… sin revisar', abajo: true},
      ],
    },
    '02': presentacion(17, {titulo: 'Quédate hasta el final', texto: 'El detalle de Power Query que ni la IA conocía.', icono: 'fluent-emoji:magnifying-glass-tilted-left'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:portatil-oficina', titulo: 'Foro Económico Mundial · ene 2025', texto: 'Informe sobre el futuro del empleo · más de 1.000 empleadores', lado: 'izq'},
        {en: 'habilidad', tipo: 'tarjetas', titulo: 'Las dos habilidades', items: [
          {titulo: 'La que más crece', texto: 'IA y big data', icono: 'fluent-emoji:robot', desde: 'habilidad'},
          {titulo: 'Sigue entre las más importantes', texto: 'Pensamiento analítico', icono: 'fluent-emoji:brain', desde: 'pensamiento'},
        ]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'El trabajo que casi nadie ve', items: [
          {icono: 'fluent-emoji:bar-chart', texto: 'Gráficos e informes', desde: 'grafico'},
          {icono: 'fluent-emoji:broom', texto: 'Limpiar los datos', desde: 'limpiar'},
          {icono: 'fluent-emoji:warning', texto: 'Si falla, todo falla', desde: 'falla'},
        ]},
        {en: 'tarea', capa: true, tipo: 'pildora', texto: 'La prueba: limpiar una exportación real', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'La exportación desordenada'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'exportacion.csv', hoja: 'Datos', columnas: 3, anchos: {A: 260, B: 280, C: 260}, filas: 10, celdas: tabla('A1', [COLS, ...SUCIO]),
          resaltes: [{rango: 'A3', desde: 'formato', color: '#F2B705'}, {rango: 'A4', desde: 'letras', color: '#F2B705'}, {rango: 'C2', desde: 'pesos', color: '#F2B705'},
            {rango: 'C4', desde: 'miles', color: '#F2B705'}, {rango: 'C6', desde: 'numero', color: '#E5197F'}, {rango: 'A8:C8', desde: 'repetida', color: '#E5197F'}]}},
        {en: 'correcto', capa: true, tipo: 'pildora', texto: '✅ Lo correcto: 7 ventas · 6.301,25', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Tres caminos, los mismos datos', items: [
        {texto: 'Sin IA: botones de Power Query', desde: 'uno', icono: 'fluent-emoji:keyboard'},
        {texto: 'ChatGPT, copiar y pegar', desde: 'dos', icono: 'logos:openai-icon'},
        {texto: 'ChatGPT + revisión del analista', desde: 'tres', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
        {texto: 'Medimos: ¿carga? · filas bien · errores visibles o escondidos', desde: 'medimos', icono: 'fluent-emoji:straight-ruler'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'CAMINO', texto: 'Sin IA'},
      bloques: [
        {en: 0, tipo: 'editorpq', consulta: 'Exportación', anchos: [220, 240, 200],
          estados: [{desde: 0, columnas: COLS, filas: SUCIO}, {desde: 'seis', columnas: COLS, filas: SIN_IA, resaltarFila: [2]}],
          pasos: [{texto: 'Origen', desde: 0}, {texto: 'Texto recortado', desde: 'recortar'}, {texto: 'Poner En Mayúsculas Cada Palabra', desde: 'mayusculas'},
            {texto: 'Valor reemplazado ($ y N/A)', desde: 'reemplazar'}, {texto: 'Tipo cambiado con configuración regional', desde: 'regional'}, {texto: 'Duplicados quitados', desde: 'duplicados'}]},
        {en: 'rojo', capa: true, tipo: 'pildora', texto: '⚠️ «6 abr 2026» → Error (visible)', abajo: true},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'CAMINO', texto: 'IA, copiar y pegar'},
      bloques: [
        ...chatReal('chatgpt.com · plan gratuito', [
          {rol: 'yo', texto: 'Tengo una tabla llamada Datos (Fecha, Cliente, Monto; todo texto)… Necesito el código M completo de Power Query para limpiarla: fecha día/mes/año, nombre propio, monto decimal, sin duplicados.', desde: 'pegue', duracion: 3},
          {rol: 'ia', texto: 'let\n    Origen = Excel.CurrentWorkbook(){[Name="Datos"]}[Content],\n    // Limpiar espacios y caracteres invisibles\n    LimpiarTexto = Table.TransformColumns(…)\n    …(unas 60 líneas)', desde: 'segundos'},
        ]),
        {en: 'resultado', tipo: 'terminal', titulo: 'Excel · Cerrar y cargar', lineas: [{texto: "[DataFormat.Error] We couldn't parse the input provided as a Date value.", desde: 'resultado', color: '#FF6B6B'}], sfx: 'sfx:error'},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Lo que hacía su código con «1.050»', formula: 'Number.FromText("1.050", "en-US")', partes: [{texto: '"en-US"', nota: 'Estados Unidos: el punto es decimal', desde: 'estados'}]},
        {en: 'probe', tipo: 'tarjetas', titulo: 'Probado en Power Query', items: [
          {titulo: '1.050 → 1,05', texto: 'mil veces menos', icono: 'fluent-emoji:cross-mark', desde: 'probe'},
          {titulo: '2.300 → 2,3', texto: 'mil veces menos', icono: 'fluent-emoji:cross-mark', desde: 'trescientos'},
        ]},
      ],
    },
    '10': {
      bloques: [
        ...chatReal('Le pego el error', [
          {rol: 'yo', texto: "Al cargar la consulta me sale este error: [DataFormat.Error] We couldn't parse the input provided as a Date value. Corrígelo y dame el código completo.", desde: 'pegue', duracion: 2},
          {rol: 'ia', texto: '6 abr 2026 → 06/04/2026.\n1.050 → 1050.\nLos valores que no puedan convertirse se quedan como null en lugar de generar un error que interrumpa toda la consulta.', desde: 'respondio'},
        ]),
        {en: 'carga', tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [COLS, ...SIN_IA.map((f) => f.map((v) => (v === 'Error' ? null : v)))]),
          {ref: 'A4', valor: '(vacía)', desde: 'marta', ...ROJO}, {ref: 'B9', valor: 'Total', negrita: true, desde: 'exacto'}, {ref: 'C9', valor: '6.301,25', desde: 'exacto', ...VERDE}],
          globos: [{a: 'A4', texto: 'Sin fecha y sin aviso', desde: 'aviso', color: '#E5197F'}]}},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'codigo', archivo: 'Editor avanzado · v2', codigo: 'try Date.FromText(Texto, [Culture="es-ES"])\n    otherwise null', velocidad: 120, tamano: 40, ancho: 1300,
          resaltar: [{lineas: [2], desde: 'vacio'}]},
        {en: 'problema', tipo: 'comparar', titulo: 'Total correcto, informe incorrecto',
          izq: {titulo: 'Total general', icono: 'fluent-emoji:check-mark-button', color: 'verde', items: [{texto: '6.301,25 ✓ (cuadra)', desde: 'total', icono: '✓'}]},
          der: {titulo: 'Ventas de abril', icono: 'fluent-emoji:cross-mark', color: 'rojo', desde: 'mes', items: [{texto: 'Falta Marta Díaz: 1.050', desde: 'abril', icono: '✗'}]}},
        {en: 'dicho', capa: true, tipo: 'pildora', texto: '💬 ChatGPT había dicho que esa fecha sí se convertiría', abajo: true},
      ],
    },
    '12': {
      paso: {n: 3, prefijo: 'CAMINO', texto: 'IA + revisión'},
      bloques: [
        ...chatReal('Le digo lo que revisé', [
          {rol: 'yo', texto: 'Revisé el resultado: la fecha de Marta Díaz quedó vacía… Haz que la consulta agregue una columna que avise cuando una fecha o un monto no se pudo convertir.', desde: 'dije', duracion: 2},
          {rol: 'ia', texto: 'Agregamos una columna llamada Observaciones que identifica los errores de conversión.', desde: 'tercera'},
        ]),
        {en: 'fila', tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [[...COLS, 'Observaciones'], ...SIN_IA.map((f, i) => [f[0] === 'Error' ? null : f[0], f[1], f[2], i === 2 ? null : i === 4 ? 'Monto no disponible (N/A)' : 'OK'])]),
          {ref: 'D4', valor: 'Fecha no convertible', desde: 'fila', ...AMARILLO}]}},
        {en: 'detalle', tipo: 'comparar', titulo: 'Su «resultado esperado» vs. su código',
          izq: {titulo: 'Lo que dijo', icono: 'logos:openai-icon', color: 'rojo', items: [{texto: 'Marta: 06/04/2026 · OK', desde: 'marta', icono: '✗'}, {texto: 'Pedro: 07/04/2026', desde: 'pedro', icono: '✗'}]},
          der: {titulo: 'Lo que hizo', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'julio', items: [{texto: 'Marta: fecha no convertible', desde: 'julio', icono: '✓'}, {texto: 'Pedro: 4 de julio (día/mes)', desde: 'julio', icono: '✓'}]}},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: '«6 abr 2026» en Power Query', items: [
          {titulo: 'es-ES · España', texto: 'Error', icono: 'fluent-emoji:cross-mark', desde: 'espana'},
          {titulo: 'es-CO · Colombia', texto: 'Error', icono: 'fluent-emoji:cross-mark', desde: 'colombia'},
          {titulo: 'es-MX · México', texto: 'Error', icono: 'fluent-emoji:cross-mark', desde: 'mexico'},
        ]},
        {en: 'causa', tipo: 'formula', titulo: 'La causa', formula: 'Date.FromText("6 abr. 2026", [Culture="es-ES"])', partes: [{texto: 'abr.', nota: 'Con punto: 6/04/2026 ✓', desde: 'punto'}]},
        {en: 'perfectas', capa: true, tipo: 'pildora', texto: '✅ Con el arreglo: 7 de 7 filas', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
          {titulo: 'Sin IA', texto: '6 de 7 · error visible', icono: 'fluent-emoji:keyboard', desde: 'precision'},
          {titulo: 'IA sin revisar', texto: 'No carga → 6 de 7 con error escondido', icono: 'fluent-emoji:warning', desde: 'despues'},
          {titulo: 'IA + revisión', texto: '7 de 7', icono: 'fluent-emoji:trophy', desde: 'revisando'},
        ]},
        {en: 'calidad', capa: true, tipo: 'pildora', texto: 'Velocidad de la IA + criterio del analista', abajo: true},
      ],
    },
    '15': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Lo que la IA hizo bien', items: [
        {texto: 'Código por pasos, con comentarios', desde: 'organizo', icono: 'fluent-emoji:check-mark-button'},
        {texto: 'Espacios y nombres', desde: 'limpio', icono: 'fluent-emoji:check-mark-button'},
        {texto: 'Detectó el N/A', desde: 'detecto', icono: 'fluent-emoji:check-mark-button'},
        {texto: 'Quitó la fila repetida', desde: 'quito', icono: 'fluent-emoji:check-mark-button'},
        {texto: 'La columna Observaciones', desde: 'observaciones', icono: 'fluent-emoji:light-bulb'},
      ]}],
    },
    '16': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Lo que puso el analista', items: [
        {texto: '04/07/2026 = 4 de julio', desde: 'julio', icono: 'fluent-emoji:calendar'},
        {texto: 'El punto: ¿de miles o decimal?', desde: 'decimal', icono: 'fluent-emoji:input-numbers'},
        {texto: 'Revisar fila por fila, no solo el total', desde: 'revisar', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
        {texto: 'Investigar por qué fallaba una fecha', desde: 'investigar', icono: 'fluent-emoji:man-detective'},
      ]}],
    },
    '17': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjetas', titulo: '¿Quién se queda atrás?', items: [
        {titulo: 'Sin IA', texto: 'Más lento, pero ve sus errores', icono: 'fluent-emoji:turtle', desde: 'lento'},
        {titulo: 'IA sin criterio', texto: 'Rápido y peligroso', icono: 'fluent-emoji:warning', desde: 'peligroso'},
        {titulo: 'IA con criterio', texto: 'Rápido y confiable', icono: 'fluent-emoji:trophy', desde: 'confiable'},
      ]}],
    },
    '18': aporte('Una fila al azar', 'No miro primero el total: sigo una fila desde el archivo original hasta el informe.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Entender tus datos', desde: 'entender'}, {texto: 'Revisar fila por fila', desde: 'fila'}, {texto: 'Conocer bien Power Query', desde: 'conocer'}],
          [{texto: 'Escribir todo el código desde cero', desde: 'escribir'}, {texto: 'Pegar código de IA sin probarlo', desde: 'pegar'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Pídele a la IA el código para limpiar una exportación tuya. Compara 3 filas con el original y pide una columna de avisos.', color: 'magenta'}],
    },
    '21': debate('¿Usas IA para limpiar datos?'),
    '22': canalYTienda('naranja'),
    '23': cierre('3 funciones que reemplazan decenas de fórmulas'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: 'EL TOTAL', color: 'blanco', tamano: 170}, {texto: 'CUADRABA…', color: 'amarillo', tamano: 170}, {texto: 'Y ESTABA MAL', color: 'blanco', tamano: 130}], 'fluent-emoji:warning'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Ventas.xlsx', anchos: [470, 360], filas: 6,
            celdas: [...tablaV('A1', [['Cliente', 'Fecha'], ['Ana Ruiz', '3/04/2026'], ['Luis Peña', '5/04/2026'], ['Marta Díaz', null], ['Pedro Gómez', '4/07/2026']]), {ref: 'B4', valor: '(vacía)', desde: 'paso', ...ROJO}],
            notas: [{texto: 'La IA prometió: «6 abr → 06/04»', desde: 'prometia'}, {texto: 'Quedó vacía, sin aviso ✗', desde: 'paso', color: '#B3261E'}, {texto: 'Pide una columna de avisos ✓', desde: 'solucion', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: '6 ABR 2026', color: 'amarillo', tamano: 170}, {texto: 'ROMPE', color: 'blanco', tamano: 170}, {texto: 'POWER QUERY', color: 'blanco', tamano: 140}], 'fluent-emoji:calendar'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: '«6 abr 2026»', items: [{texto: 'España (es-ES) ✗', desde: 'espana', icono: 'fluent-emoji:cross-mark'}, {texto: 'Colombia (es-CO) ✗', desde: 'colombia', icono: 'fluent-emoji:cross-mark'}, {texto: 'México (es-MX) ✗', desde: 'mexico', icono: 'fluent-emoji:cross-mark'}]},
          {en: 'causa', tipo: 'formula', titulo: 'La causa', formula: 'Date.FromText("6 abr. 2026", [Culture="es-ES"])', partes: [{texto: 'abr.', nota: 'Con punto: sí funciona ✓', desde: 'punto', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿SE QUEDA', color: 'blanco', tamano: 160}, {texto: 'ATRÁS', color: 'amarillo', tamano: 200}, {texto: 'SIN IA?', color: 'blanco', tamano: 160}],
    fondo: 'noche',
    apoyoA: 'der',
    insignia: 'PRUEBA REAL',
    sticker: '7 de 7 ✅',
    marco: '#2B7FFF',
    filas: [['Cliente', 'Fecha'], ['Ana Ruiz', '3/04/2026'], ['Marta Díaz', '(vacía)'], ['Pedro Gómez', '4/07/2026']],
    resaltarFila: 2,
  },
};
