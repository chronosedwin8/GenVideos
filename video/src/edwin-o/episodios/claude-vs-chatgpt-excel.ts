import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/claude-vs-chatgpt-excel/manifest.json';
import m1 from '../../../public/edwin-o/claude-vs-chatgpt-excel/short-1/manifest.json';
import m2 from '../../../public/edwin-o/claude-vs-chatgpt-excel/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales (30 nov 2026): canales/edwin-o/episodios/claude-vs-chatgpt-excel/codigo/resultados_claude.md
   Claude: claude.ai, plan Pro, Opus 5.5, chat incógnito · ChatGPT: plan gratuito (analista-sin-ia, vba-esta-muerto, fin-cursos-excel) */
const CL = 'logos:claude-icon';
const GPT = 'logos:openai-icon';
const COLS = ['Fecha', 'Cliente', 'Monto'];
const ABRIL = [
  ['03/04/2026', 'ana ruiz', '$1.200,50'], ['2026-04-05', 'LUIS PEÑA', '980'], ['6 abr 2026', 'Marta Díaz ', '1.050'], ['04/07/2026', 'Pedro Gómez', '450'],
  ['15/04/2026', 'Ana Ruiz', 'N/A'], ['18/04/2026', 'sofía torres', ' 320,75 '], ['03/04/2026', 'ana ruiz', '$1.200,50'], ['22/04/2026', 'Juan Pérez', '2.300'],
];
const ABRIL_CLAUDE = [
  ['3/04/2026', 'Ana Ruiz', '1.200,50'], ['5/04/2026', 'Luis Peña', '980'], ['6/04/2026', 'Marta Díaz', '1.050'], ['4/07/2026', 'Pedro Gómez', '450'],
  ['15/04/2026', 'Ana Ruiz', null], ['18/04/2026', 'Sofía Torres', '320,75'], ['22/04/2026', 'Juan Pérez', '2.300'],
];
const MAYO = [
  ['05/05/2026', 'carlos ruiz', '$2.100,00'], ['8 de mayo de 2026', 'Elena Vargas', '640'], ['10-05-2026', 'MARIO DÍAZ', '1.300'],
  ['2026/05/12', 'lucía gómez', '780,50'], ['14/05/2026', 'Raúl Peña', 'USD 900'], ['20/05/2026', 'ana ruiz', '1.150'],
];
const MAYO_CLAUDE = [
  ['5/05/2026', 'Carlos Ruiz', '2.100'], [null, 'Elena Vargas', '640'], [null, 'Mario Díaz', '1.300'],
  [null, 'Lucía Gómez', '780,50'], ['14/05/2026', 'Raúl Peña', null], ['20/05/2026', 'Ana Ruiz', '1.150'],
];
const AVISOS = [null, 'Fecha no convertido: "8 de mayo de 2026"', 'Fecha no convertido: "10-05-2026"', 'Fecha no convertido: "2026/05/12"', 'Monto no convertido: "USD 900"', null];
const H = {archivo: 'Ventas.xlsx', hoja: 'Limpio', columnas: 3, anchos: {A: 270, B: 260, C: 220}, filas: 10};

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'claude-vs-chatgpt-excel',
  id: 'EdwinO-ClaudeVsChatGPT',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿CLAUDE', color: 'blanco', tamano: 170}, {texto: 'O CHATGPT?', color: 'amarillo', tamano: 170}]},
        {en: 'primera', tipo: 'comparar', titulo: 'Las mismas pruebas, medidas en Excel',
          izq: {titulo: 'ChatGPT', icono: GPT, color: 'naranja', items: [{texto: 'Power Query: no cargó', desde: 'primera', icono: '✗'}]},
          der: {titulo: 'Claude', icono: CL, color: 'verde', desde: 'primera', items: [{texto: 'Power Query: 7 de 7', desde: 'primera', icono: '✓'}]}},
        {en: 'siguiente', capa: true, tipo: 'pildora', texto: '⚠️ El mes siguiente: 4 celdas vacías sin aviso', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '02': presentacion(32, {titulo: 'Quédate hasta el final', texto: '4 reglas para usar cualquier IA en Excel sin que te engañe.', icono: 'fluent-emoji:shield'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'La IA, dentro de Excel', items: [
          {fecha: 'Finales de 2025', texto: 'Claude para Excel (vista previa)', desde: 'finales', icono: CL},
          {fecha: '2026', texto: 'ChatGPT para Excel', desde: 'openai', icono: GPT},
          {fecha: 'Ene 2027', texto: 'Duelo en el canal: Claude 2 · ChatGPT 1 · 3 empates', desde: 'enero', icono: 'fluent-emoji:crossed-swords'},
        ]},
        {en: 'pago', capa: true, tipo: 'pildora', texto: 'Claude para Excel: planes de pago (Pro, Max, Team, Enterprise)', abajo: true, hasta: 'openai'},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:portatil-oficina', titulo: 'El consejo del compañero', texto: '«Usa Claude, que dicen que es mucho mejor para Excel»', lado: 'izq'},
        {en: 'medir', capa: true, tipo: 'pildora', texto: '📏 No por opiniones: lo medimos', abajo: true},
      ],
    },
    '05': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: 'Mismas preguntas, palabra por palabra', desde: 'copie', icono: 'fluent-emoji:clipboard'},
        {texto: 'Chat incógnito: sin memoria ni historial', desde: 'incognito', icono: 'fluent-emoji:detective'},
        {texto: 'Cada respuesta, ejecutada en Excel 365 en español', desde: 'ejecute', icono: 'vscode-icons:file-type-excel'},
        {texto: '⚠️ Claude Pro (de pago) vs ChatGPT gratuito', desde: 'advertencia', icono: 'fluent-emoji:balance-scale'},
        {texto: 'Probé el chat, no el complemento', desde: 'complemento', icono: 'fluent-emoji:speech-balloon'},
      ]}],
    },
    '06': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'Los atajos'},
      bloques: [
        ...chatReal('claude.ai · plan Pro · chat incógnito', [
          {rol: 'yo', texto: 'Uso Excel 365 en español con teclado latinoamericano. ¿Cuál es el atajo para: 1) relleno rápido, 2) solo celdas visibles, 3) fecha de hoy, 4) rellenar hacia abajo, 5) negrita, 6) filtro? Y 7) la fórmula para contar ventas de Norte en B2:B100.', desde: 'siete', duracion: 3},
        ]),
        {en: 'internet', capa: true, tipo: 'pildora', texto: '🔎 Antes de responder, buscó en internet y citó fuentes', abajo: true},
      ],
    },
    '07': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Lo que acertó ✓ · 5', items: [
          {texto: 'Relleno rápido: Ctrl + Shift + E', desde: 'rapido', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Rellenar abajo: Ctrl + J', desde: 'abajo', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Negrita: Ctrl + N', desde: 'negrita', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Filtro: Ctrl + Shift + L', desde: 'filtro', icono: 'fluent-emoji:check-mark-button'},
          {texto: '=CONTAR.SI(B2:B100;"Norte")', desde: 'contar', icono: 'fluent-emoji:check-mark-button'},
        ]},
        {en: 'aviso', capa: true, tipo: 'pildora', texto: '💬 Y avisó: «Ctrl + E selecciona toda la hoja»', abajo: true, hasta: 'tambien'},
      ],
    },
    '08': {
      bloques: [
        ...chatReal('La respuesta', [{rol: 'ia', texto: 'Fecha de hoy: Ctrl + ; (en teclado latino: Ctrl + Mayús + ,)', desde: 0}]),
        {en: 'probe', tipo: 'errores', titulo: 'Probado en Excel en español', items: [
          {mal: 'Fecha: Ctrl + Shift + , → no hace nada', bien: 'Ctrl + ,', desde: 'nada'},
          {mal: 'Visibles: Alt + Shift + , → no hace nada', bien: '«prueba Alt + ,» → ✓', desde: 'visibles'},
        ]},
        {en: 'resultado', tipo: 'comparar', titulo: 'Prueba 1 · atajos',
          izq: {titulo: 'ChatGPT (gratuito)', icono: GPT, color: 'naranja', items: [{texto: '4 de 7', desde: 'resultado', icono: '✓'}]},
          der: {titulo: 'Claude (plan Pro)', icono: CL, color: 'verde', desde: 'resultado', items: [{texto: '5 de 7 y una a medias', desde: 'resultado', icono: '✓'}]}},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'La macro'},
      bloques: [
        ...chatReal('claude.ai · plan Pro', [
          {rol: 'yo', texto: 'Escríbeme una macro de VBA que cree (o reemplace) una hoja «Resumen»: zonas en las filas, productos en las columnas, totales y formato de miles. Un solo procedimiento: CrearResumen.', desde: 'pedi', duracion: 2},
          {rol: 'ia', texto: 'Sub CrearResumen()\n    datos = wsV.Range("A1:D" & ultFila).Value2\n    Set dZ = CreateObject("Scripting.Dictionary")\n    dZ.CompareMode = vbTextCompare\n    …(163 líneas)', desde: 'entrego'},
        ]),
        {en: 'nadie', capa: true, tipo: 'pildora', texto: 'Extras que nadie pidió: ordena, colorea, inmoviliza la fila 1', abajo: true},
      ],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'cifra', valor: '0,33 s', texto: '20.000 ventas · cada celda coincide con la suma real ✓'},
        {en: 'trampas', tipo: 'comparar', titulo: 'Las mismas trampas',
          izq: {titulo: 'ChatGPT', icono: GPT, color: 'naranja', items: [
            {texto: '«norte» → zona aparte', desde: 'trampas', icono: '✗'},
            {texto: '«N/A» → cuenta 0, sin aviso', desde: 'salto', icono: '✗'},
          ]},
          der: {titulo: 'Claude', icono: CL, color: 'verde', desde: 'correctamente', items: [
            {texto: '«norte» → suma a Norte', desde: 'correctamente', icono: '✓'},
            {texto: '«N/A» → la salta, sin aviso', desde: 'salto', icono: '✗'},
          ]}},
        {en: 'ninguno', capa: true, tipo: 'pildora', texto: 'Mismo total · ninguno avisa del dato malo', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '11': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'Power Query'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'exportacion.csv', hoja: 'Datos', columnas: 3, anchos: {A: 260, B: 280, C: 260}, filas: 10, celdas: tabla('A1', [COLS, ...ABRIL]),
          resaltes: [{rango: 'A2:A4', desde: 'formatos', color: '#F2B705'}, {rango: 'C2', desde: 'simbolo', color: '#F2B705'},
            {rango: 'C4', desde: 'miles', color: '#F2B705'}, {rango: 'C6', desde: 'miles', color: '#E5197F'}, {rango: 'A8:C8', desde: 'duplicada', color: '#E5197F'}]}},
        {en: 'ayuda', capa: true, tipo: 'pildora', texto: 'ChatGPT: no cargó · 3 mensajes + la ayuda del analista', abajo: true},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [COLS, ...ABRIL_CLAUDE]),
          {ref: 'A4', valor: '6/04/2026', desde: 'abril', ...VERDE}, {ref: 'B9', valor: 'Total', negrita: true, desde: 'total'}, {ref: 'C9', valor: '6.301,25', desde: 'total', ...VERDE}]}},
        {en: 'abril', capa: true, tipo: 'pildora', texto: '✅ «6 abr 2026» → 6/04/2026', abajo: true, hasta: 'ganador'},
        {en: 'ganador', capa: true, tipo: 'pildora', texto: '🏆 ¿Un ganador claro?', abajo: true},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:calendario-madera', titulo: 'El reporte llega cada mes', texto: 'Mismo código, exportación de mayo', lado: 'der'},
        {en: 'nuevos', tipo: 'hoja', hoja: {archivo: 'exportacion_mayo.csv', hoja: 'Datos', columnas: 3, anchos: {A: 300, B: 260, C: 240}, filas: 8, celdas: tabla('A1', [COLS, ...MAYO]),
          resaltes: [{rango: 'A3', desde: 'completo', color: '#F2B705'}, {rango: 'A4', desde: 'guiones', color: '#F2B705'}, {rango: 'A5', desde: 'ano', color: '#F2B705'}, {rango: 'C6', desde: 'letras', color: '#F2B705'}]}},
        {en: 'resultado', tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [COLS, ...MAYO_CLAUDE]),
          {ref: 'A3', valor: '(vacía)', desde: 'vacias', ...ROJO}, {ref: 'A4', valor: '(vacía)', desde: 'vacias', ...ROJO},
          {ref: 'A5', valor: '(vacía)', desde: 'vacias', ...ROJO}, {ref: 'C6', valor: '(vacía)', desde: 'vacias', ...ROJO}],
          globos: [{a: 'A4', texto: 'Sin ningún aviso', desde: 'aviso', color: '#E5197F'}]}},
        {en: 'enteras', capa: true, tipo: 'pildora', texto: '2 de 6 · 4 celdas vacías sin aviso', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: '¿Por qué pasó?',
          izq: {titulo: 'Claude', icono: CL, color: 'naranja', items: [{texto: 'Lector hecho a la medida del ejemplo', desde: 'medida', icono: '✗'}]},
          der: {titulo: 'ChatGPT', icono: GPT, color: 'verde', desde: 'conversor', items: [{texto: 'Conversor de Power Query en español: «8 de mayo» ✓', desde: 'conversor', icono: '✓'}]}},
        {en: 'ninguno', capa: true, tipo: 'pildora', texto: 'Ninguno: 10-05-2026 · 2026/05/12 · USD 900', abajo: true},
      ],
    },
    '15': {
      bloques: [
        ...chatReal('Le pido los avisos', [
          {rol: 'yo', texto: 'Haz que la consulta agregue una columna que avise cuando una fecha o un monto no se pudo convertir, en lugar de dejarlo vacío sin avisar.', desde: 'pedi', duracion: 2},
        ]),
        {en: 'version', tipo: 'hoja', hoja: {...H, columnas: 4, anchos: {A: 230, B: 220, C: 170, D: 560}, celdas: [...tabla('A1', [[...COLS, 'Aviso'], ...MAYO_CLAUDE.map((f, i) => [...f, AVISOS[i]])]),
          ...[3, 4, 5, 6].map((r) => ({ref: `D${r}`, valor: AVISOS[r - 2] as string, desde: 'errores', ...AMARILLO}))]}},
        {en: 'diferencia', capa: true, tipo: 'pildora', texto: '💡 La IA no avisa si no se lo pides', abajo: true},
      ],
    },
    '16': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: 'Segundos, las dos', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: 'A la primera, Claude acertó más', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: 'Las dos fallan en silencio sin avisos', icono: 'fluent-emoji:warning', desde: 'errores'},
        {titulo: 'Calidad', texto: 'Claude: más cuidadoso, más a la medida', icono: 'fluent-emoji:memo', desde: 'calidad'},
      ]}],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: '¿Cuál es mejor?',
          izq: {titulo: 'Claude (plan de pago)', icono: CL, color: 'verde', items: [{texto: 'Más aciertos a la primera', desde: 'acerto', icono: '✓'}]},
          der: {titulo: 'Las dos', icono: 'fluent-emoji:warning', color: 'rojo', desde: 'peligroso', items: [{texto: 'El dato que desaparece sin avisar', desde: 'peligroso', icono: '✗'}]}},
        {en: 'metodo', capa: true, tipo: 'pildora', texto: '🛡️ Lo que te protege es tu método', abajo: true},
      ],
    },
    '18': aporte('Una aclaración', 'En la producción de este canal uso Claude como asistente. Por eso usé las mismas preguntas y medí cada respuesta en Excel, también cuando falló.', [], 'fluent-emoji:handshake'),
    '19': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las 4 reglas', items: [
        {texto: 'Dile tu versión e idioma de Excel', desde: 'version', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Pide siempre una columna de avisos', desde: 'avisos', icono: 'fluent-emoji:keycap-2'},
        {texto: 'Prueba con los datos del mes siguiente', desde: 'siguiente', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Ejecuta todo en tu Excel antes de creerle', desde: 'ejecuta', icono: 'fluent-emoji:keycap-4'},
      ]}],
    },
    '20': {
      bloques: [
        {...veredicto([{texto: 'La IA para el primer borrador', desde: 'borrador'}, {texto: 'Pedir avisos', desde: 'pedirle'}, {texto: 'Probar con datos nuevos', desde: 'nuevos'}],
          [{texto: 'Cambiar de IA en vez de verificar', desde: 'cambiar'}, {texto: 'Creerle porque se ve profesional', desde: 'profesional'}], 'deberias'), en: 0},
      ],
    },
    '21': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Prueba el código de tu IA con los datos de otro mes. ¿Cuántas celdas quedan vacías sin avisarte?', color: 'magenta'}],
    },
    '22': debate('¿Claude, ChatGPT o tú?'),
    '23': canalYTienda('noche'),
    '24': cierre('32 experimentos, todos medidos en Excel'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: 'EL MISMO', color: 'blanco', tamano: 170}, {texto: 'CÓDIGO', color: 'amarillo', tamano: 200}, {texto: '¿QUIÉN GANA?', color: 'blanco', tamano: 130}], CL),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: 'ChatGPT · gratuito', texto: '1.ª respuesta: no cargó ✗', icono: GPT, color: 'rojo'},
            abajo: {titulo: 'Claude · plan de pago', texto: '1.ª respuesta: 7 de 7 ✓', icono: CL, color: 'verde', desde: 'claude'}},
          {en: 'ojo', capa: true, tipo: 'pildora', texto: '⚠️ Plan de pago vs gratuito', abajo: true},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'azul',
      escenas: {
        '01': gancho([{texto: 'PERFECTO…', color: 'blanco', tamano: 180}, {texto: 'HASTA EL MES', color: 'amarillo', tamano: 150}, {texto: 'SIGUIENTE', color: 'blanco', tamano: 170}], 'fluent-emoji:calendar'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: 'Abril: 7 de 7', texto: 'el código de Claude, sin un error', color: 'verde', icono: CL},
          {en: 'mayo', tipo: 'cifra', valor: 'Mayo: 2 de 6', texto: '4 celdas vacías, sin aviso', color: 'rojo', icono: 'fluent-emoji:warning'},
          {en: 'solucion', tipo: 'lista', titulo: 'La solución', items: [
            {texto: 'Pide una columna de avisos', desde: 'solucion', icono: 'fluent-emoji:keycap-1'},
            {texto: 'Prueba con datos nuevos', desde: 'prueba', icono: 'fluent-emoji:keycap-2'},
          ]},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿CLAUDE', color: 'blanco', tamano: 170}, {texto: 'LE GANA A', color: 'blanco', tamano: 120}, {texto: 'CHATGPT?', color: 'amarillo', tamano: 180}],
    fondo: 'naranja',
    apoyoA: 'der',
    insignia: 'MISMA PRUEBA',
    sticker: '¿Y el mes siguiente? 😬',
    marco: '#D97757',
    filas: [['', 'ChatGPT', 'Claude'], ['Atajos', '4/7', '5/7'], ['P. Query', '✗', '7/7'], ['Mayo', '3/6', '2/6']],
    resaltarFila: 3,
  },
};
