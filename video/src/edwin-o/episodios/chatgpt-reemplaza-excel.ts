import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/chatgpt-reemplaza-excel/manifest.json';
import m1 from '../../../public/edwin-o/chatgpt-reemplaza-excel/short-1/manifest.json';
import m2 from '../../../public/edwin-o/chatgpt-reemplaza-excel/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Experimento real del 28 nov 2026 (chatgpt.com, plan gratuito). Datos y resultados: canales/edwin-o/episodios/chatgpt-reemplaza-excel/codigo/ */
const EXCEL = 'vscode-icons:file-type-excel';
const OPENAI = 'logos:openai-icon';
const VENTAS = {archivo: 'Ventas.xlsx', hoja: 'Ventas', columnas: 7, anchos: {A: 160, B: 120, C: 190, D: 130, E: 170, F: 120, G: 120}};
const extracto = tabla('A1', [
  ['Fecha', 'Factura', 'Vendedor', 'Región', 'Producto', 'Cantidad', 'Precio'],
  ['08/01/2026', 'F-1001', 'Ana Ruiz', 'Norte', 'Chocolate', 22, 12000],
  ['15/01/2026', 'F-1013', 'Carlos Peña', 'Norte ', 'Chocolate', 29, 12000],
  ['06/02/2026', 'F-1031', 'Lucía Mora', 'Centro', 'Chocolate', 8, 12000],
  ['06/02/2026', 'F-1031', 'Lucía Mora', 'Centro', 'Chocolate', 8, 12000],
  ['11/03/2026', 'F-1060', 'Ana Ruiz', 'Norte', 'Azúcar 1 kg', -6, 4800],
  ['20/03/2026', 'F-1066', '', 'Sur', 'Chocolate', 20, 12000],
  ['30/03/2026', 'F-1078', 'Carlos Peña', 'Sur', 'Café 500 g', 27, 18000],
], {derecha: [5, 6]});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'chatgpt-reemplaza-excel',
  id: 'EdwinO-ChatGPTvsExcel',
  manifest: manifest as Manifest,
  fondoBase: 'indigo',
  escenas: {
    '01': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿EXCEL', color: 'blanco', tamano: 190}, {texto: 'ESTÁ ACABADO?', color: 'amarillo', tamano: 170}], sub: 'Lo dicen cada semana'},
        {en: 'opinar', tipo: 'comparar', titulo: 'El mismo trabajo para los dos', izq: {titulo: 'ChatGPT', icono: OPENAI, color: 'turquesa', items: [{texto: 'Mismo archivo', desde: 'trabajo', icono: '✓'}, {texto: 'Mismas preguntas', desde: 'trabajo+0.5', icono: '✓'}]},
          der: {titulo: 'Excel', icono: EXCEL, color: 'verde', desde: 'excel#2', items: [{texto: 'Con trampas escondidas', desde: 'trampas', icono: 'fluent-emoji:bomb'}]}},
        {en: 'gana', capa: true, tipo: 'pildora', texto: '🧪 Prueba real, no opinión', abajo: true},
      ],
    },
    '02': presentacion(1, {titulo: 'Quédate hasta el final', texto: 'ChatGPT cometió un error que no muestra ningún mensaje.', icono: 'fluent-emoji:warning'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '2026', color: 'amarillo', tamano: 220}, {texto: 'la IA entró a las hojas de cálculo', color: 'blanco', tamano: 80}]},
        {en: 'enero', tipo: 'cronologia', titulo: 'La IA dentro de Excel', items: [
          {fecha: 'Ene 2026', texto: 'Copilot con modo agente en Excel', desde: 'enero', icono: 'fluent-emoji:robot'},
          {fecha: 'Mar 2026', texto: 'ChatGPT para Excel (complemento)', desde: 'marzo', icono: OPENAI},
          {fecha: 'May 2026', texto: 'Disponible en todos los planes, incluido el gratuito', desde: 'mayo', icono: 'fluent-emoji:unlocked'},
        ]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'ChatGPT…', color: 'blanco', tamano: 150}, {texto: 'DENTRO DE EXCEL', color: 'amarillo', tamano: 170}]},
        {en: 'reemplazar', tipo: 'comparar', izq: {titulo: 'No construyeron', icono: 'fluent-emoji:cross-mark', color: 'rojo', items: [{texto: 'Algo para reemplazar a Excel', desde: 'reemplazar'}]},
          der: {titulo: 'Construyeron', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'construyo#2', items: [{texto: 'Algo para trabajar DENTRO de Excel', desde: 'dentro'}]}},
        {en: 'pista', capa: true, tipo: 'pildora', texto: '🔎 Una pista… pero vamos a comprobarlo', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Una distribuidora pequeña'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:caja-registradora', titulo: '79 ventas · enero a marzo', texto: '4 vendedores · 3 regiones · 5 productos', lado: 'izq'},
        {en: 'tipico', tipo: 'hoja', hoja: {...VENTAS, celdas: extracto, filas: 10}},
        {en: 'escondi', capa: true, tipo: 'pildora', texto: '💣 4 trampas escondidas', abajo: true},
      ],
    },
    '06': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Las trampas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...VENTAS, celdas: extracto, filas: 10,
          resaltes: [{rango: 'A4:G5', desde: 'primera', hasta: 'segunda', color: '#E5197F'}, {rango: 'F6', desde: 'segunda', hasta: 'tercera', color: '#E5197F'},
            {rango: 'C7', desde: 'tercera', hasta: 'cuarta', color: '#E5197F'}, {rango: 'D3', desde: 'cuarta', hasta: 'reglas', color: '#E5197F'}],
          globos: [{a: 'G5', texto: 'Factura repetida', desde: 'primera', hasta: 'segunda'}, {a: 'F6', texto: 'Devolución (−6)', desde: 'segunda', hasta: 'tercera'},
            {a: 'C7', texto: 'Sin vendedor', desde: 'tercera', hasta: 'cuarta'}, {a: 'D3', texto: '"Norte␣" ≠ "Norte"', desde: 'cuarta', hasta: 'reglas'}],
          zoom: [{a: 'D5', desde: 'primera', escala: 1.6}]}},
        {en: 'reglas', tipo: 'lista', titulo: 'Reglas del experimento', items: [
          {texto: 'El mismo mensaje para todos', desde: 'mismo', icono: 'fluent-emoji:envelope'},
          {texto: 'ChatGPT, plan gratuito', desde: 'plan', icono: OPENAI},
          {texto: 'Cada número se comprueba en Excel', desde: 'compruebo', icono: EXCEL},
        ]},
      ],
    },
    '07': {
      paso: {n: 1, prefijo: 'RONDA', texto: 'El análisis'},
      bloques: [
        ...chatReal('chatgpt.com · plan gratuito', [
          {rol: 'yo', texto: 'Te paso las ventas de enero a marzo. Necesito: 1. Total por región. 2. El vendedor que más vendió. 3. Total por mes con un gráfico. 4. Si ves algo raro, dímelo.', desde: 'pego', duracion: 3},
          {rol: 'ia', texto: 'Informe de ventas — Primer trimestre de 2026…', desde: 'respondio', duracion: 1.5},
        ]),
        {en: 'cuarenta', capa: true, tipo: 'pildora', texto: '⏱️ 42 segundos', abajo: true, sfx: 'sfx:ding'},
      ],
    },
    '08': {
      paso: {n: 1, prefijo: 'RONDA', texto: 'El análisis'},
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Total por región (ChatGPT)', items: [{etiqueta: 'Norte', valor: 5507500}, {etiqueta: 'Sur', valor: 3839800}, {etiqueta: 'Centro', valor: 2486400}]},
        {en: 'comprobe', capa: true, tipo: 'pildora', texto: '✅ Comprobado en Excel: correcto', abajo: true, sfx: 'sfx:exito'},
        ...chatReal('La trampa del espacio', [
          {rol: 'ia', texto: 'Encontré registros con el valor «Norte » (espacio al final). Los normalicé como «Norte» para evitar que se contabilicen como una región diferente.', desde: 'encontre', duracion: 2.5},
        ], 'mira'),
      ],
    },
    '09': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'cifra', valor: '4 de 4', texto: 'Trampas encontradas · 0 errores de cálculo', color: 'verde'},
        {en: 'supuso', tipo: 'tarjeta', icono: 'fluent-emoji:coin', titulo: 'Lo único raro', texto: 'Supuso una moneda que nunca le dije.', color: 'magenta'},
        {en: 'falta', capa: true, tipo: 'pildora', texto: '⚠️ Si le falta un dato, lo inventa con seguridad', abajo: true},
      ],
    },
    '10': {
      paso: {n: 2, prefijo: 'RONDA', texto: 'Llegan datos nuevos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas_abril.xlsx', hoja: 'Abril', columnas: 7, anchos: VENTAS.anchos, filas: 11,
          celdas: tabla('A1', [['Fecha', 'Factura', 'Vendedor', 'Región', 'Producto', 'Cantidad', 'Precio'],
            ['03/04/2026', 'F-1088', 'Ana Ruiz', 'Norte', 'Galletas', 12, 6500], ['06/04/2026', 'F-1081', 'Carlos Peña', 'Sur', 'Té verde', 6, 9500],
            ['07/04/2026', 'F-1084', 'Jorge Silva', 'Norte', 'Azúcar 1 kg', 20, 4800], ['07/04/2026', 'F-1085', 'Lucía Mora', 'Centro', 'Galletas', 29, 6500],
            ['13/04/2026', 'F-1080', 'Jorge Silva', 'Norte', 'Té verde', 21, 9500], ['13/04/2026', 'F-1089', 'Ana Ruiz', 'Norte', 'Chocolate', 19, 12000]], {derecha: [5, 6], desde: 'llegan'})}},
        {en: 'trece', tipo: 'barras', titulo: 'Total por región · enero a abril', items: [{etiqueta: 'Norte', valor: 6490600}, {etiqueta: 'Sur', valor: 4106400}, {etiqueta: 'Centro', valor: 2674900}]},
        {en: 'correcto', capa: true, tipo: 'pildora', texto: '✅ Correcto otra vez', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:repeat-button', titulo: 'Un error mío', texto: 'Le envié las mismas 10 filas dos veces.', color: 'magenta'},
        ...chatReal('La respuesta de ChatGPT', [{rol: 'ia', texto: 'Detecté que las 10 facturas (F-1080 a F-1089) coinciden con los registros ya procesados. Para evitar duplicar las ventas, no las he sumado nuevamente.', desde: 'detecte', duracion: 3}], 'respondio'),
        {en: 'punto', capa: true, tipo: 'pildora', texto: '🏅 Punto para ChatGPT', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '12': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Y el mes', color: 'blanco', tamano: 150}, {texto: 'QUE VIENE?', color: 'amarillo', tamano: 190}], sub: 'Cada mes: volver a pegar los datos'},
        ...chatReal('Ronda 3', [{rol: 'yo', texto: '¿Cómo hago para que este informe se actualice solo en Excel? Dame las fórmulas exactas para Excel en español.', desde: 'pregunte', duracion: 2.5}], 'pregunte'),
        {en: 'ironia', capa: true, tipo: 'pildora', texto: '😅 Para dejar de depender de él… fórmulas de Excel', abajo: true},
      ],
    },
    '13': {
      paso: {n: 3, prefijo: 'RONDA', texto: 'Lo que propuso'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'La propuesta de ChatGPT', items: [
          {texto: 'Tabla con Ctrl+T: `TablaVentas`', desde: 'control', icono: 'fluent-emoji:card-index-dividers'},
          {texto: 'Columna Total: `=[@Cantidad]*[@Precio]`', desde: 'columna', icono: 'fluent-emoji:plus'},
          {texto: '`SUMAPRODUCTO` + `ESPACIOS` por región', desde: 'producto', icono: 'fluent-emoji:broom'},
          {texto: '`SUMAR.SI.CONJUNTO` por mes', desde: 'conjunto', icono: 'fluent-emoji:calendar'},
          {texto: 'Control de facturas repetidas', desde: 'avisa', icono: 'fluent-emoji:police-car-light'},
        ]},
        {en: 'probe', capa: true, tipo: 'pildora', texto: '🧪 Probé cada fórmula en Excel', abajo: true},
      ],
    },
    '14': {
      fondo: 'coral',
      paso: {n: 'ERROR 1', prefijo: '❌', texto: 'La fórmula que Excel rechaza'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Sumar por vendedor', formula: '=SUMAR.SI(TablaVentas[Vendedor];D2#;TablaVentas[Cantidad]*TablaVentas[Precio])', escribir: true, partes: [
          {texto: 'TablaVentas[Cantidad]*TablaVentas[Precio]', nota: 'Una multiplicación… y SUMAR.SI exige un RANGO', desde: 'multiplicacion'},
        ]},
        {en: 'deja', capa: true, tipo: 'pildora', texto: '⛔ Excel no deja ni escribirla', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '15': {
      fondo: 'coral',
      paso: {n: 'ERROR 2', prefijo: '🤫', texto: 'El error silencioso'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Informe.xlsx', hoja: 'Informe', columnas: 3, anchos: {A: 220, B: 220, C: 200}, filas: 8,
          celdas: [...tabla('A1', [['Mes', 'Total vendido'], ['enero', 0], ['febrero', 0], ['marzo', 0], ['abril', 0], ['mayo', 0]], {derecha: [1], desde: 'genero'}).map((c) => (c.ref.startsWith('B') && c.ref !== 'B1' ? {...c, ...ROJO, hasta: 'funciona'} : c)),
            ...[4371800, 2749400, 4712500, 1438200, 0].map((v, i) => ({ref: `B${i + 2}`, valor: v, desde: 'funciona', alinear: 'right' as const, ...VERDE}))],
          fx: '=SUMAR.SI.CONJUNTO(TablaVentas[Total];TablaVentas[Fecha];">="&J2#;TablaVentas[Fecha];"<"&FECHA.MES(J2#;1))', seleccion: [{celda: 'B2', desde: 0}],
          globos: [{a: 'B3', texto: '¡Doce ceros! Sin ningún error', desde: 'ceros'}, {a: 'B4', texto: 'FECHA.MES(J2#+0;1) ✓', desde: 'funciona', color: '#1E9E4A'}]}},
        {en: 'sabes', capa: true, tipo: 'pildora', texto: '😬 Un informe en ceros… sin darte cuenta', abajo: true},
      ],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Cuatro criterios', items: [
          {titulo: 'Tiempo', texto: 'ChatGPT: < 1 min · Excel: se arma una vez y luego 0 s', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
          {titulo: 'Precisión', texto: 'Los mismos números', icono: 'fluent-emoji:bullseye', desde: 'precision'},
          {titulo: 'Errores', texto: 'Análisis: 0 · Fórmulas que dio: 2', icono: 'fluent-emoji:warning', desde: 'errores'},
        ]},
        {en: 'calidad', tipo: 'comparar', titulo: 'Calidad', izq: {titulo: 'ChatGPT', icono: OPENAI, color: 'turquesa', items: [{texto: 'Explica y recomienda', desde: 'explica', icono: '✓'}]},
          der: {titulo: 'Excel', icono: EXCEL, color: 'verde', desde: 'excel#2', items: [{texto: 'Deja ver cada cálculo', desde: 'calculo'}]}},
      ],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Quién gana… en qué', izq: {titulo: 'ChatGPT: el analista', icono: OPENAI, color: 'turquesa', items: [
          {texto: 'Analiza un lote rápido', desde: 'analizar', icono: '✓'}, {texto: 'Detecta cosas raras', desde: 'raras', icono: '✓'}]},
          der: {titulo: 'Excel: el sistema', icono: EXCEL, color: 'verde', desde: 'sistema', items: [
            {texto: 'Se actualiza solo', desde: 'actualiza'}, {texto: 'Se revisa celda por celda', desde: 'celda'}, {texto: 'Mañana, el mismo resultado', desde: 'manana'}]}},
        {en: 'ojo', capa: true, tipo: 'pildora', texto: '👀 2 errores que solo detecta quien sabe Excel', abajo: true},
      ],
    },
    '18': aporte('Años de profe y consultor', 'Quienes más aprovechan la IA no son los que menos saben de Excel: son los que más saben.', [
      {en: 'preguntar', capa: true, tipo: 'pildora', texto: 'Saben qué preguntar · notan cuando no cuadra', abajo: true},
    ]),
    '19': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'No reemplaza a Excel.', color: 'blanco', tamano: 110}, {texto: 'Reemplaza al que solo copia y pega', color: 'amarillo', tamano: 100}]},
        {...veredicto([{texto: 'Estructurar datos en tablas', desde: 'estructurar'}, {texto: 'Leer una fórmula', desde: 'leer'}, {texto: 'Comprobar un resultado', desde: 'comprobar'}],
          [{texto: 'Memorizar la sintaxis exacta', desde: 'memorizar'}], 'antigua'), en: 'valiendo'},
      ],
    },
    '20': debate('¿Entregarías un informe de ChatGPT sin revisar una sola fórmula?'),
    '21': canalYTienda('coral'),
    '22': cierre('Tu archivo puede estar mal aunque todo parezca correcto'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'coral',
      escenas: {
        '01': gancho([{texto: 'CHATGPT', color: 'blanco', tamano: 150}, {texto: '12 CEROS', color: 'amarillo', tamano: 190}, {texto: 'sin error', color: 'blanco', tamano: 110}], 'fluent-emoji:face-screaming-in-fear'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Informe.xlsx', anchos: [330, 360], filas: 7,
            celdas: [...tablaV('A1', [['Mes', 'Total'], ['enero', 0], ['febrero', 0], ['marzo', 0], ['abril', 0]], {derecha: [1]}).map((c) => (c.ref.startsWith('B') && c.ref !== 'B1' ? {...c, ...ROJO, hasta: 'funciona'} : c)),
              ...[4371800, 2749400, 4712500, 1438200].map((v, i) => ({ref: `B${i + 2}`, valor: v, desde: 'funciona', alinear: 'right' as const, ...VERDE}))],
            fx: '=SUMAR.SI.CONJUNTO(…;"<"&FECHA.MES(J2#;1))',
            notas: [{texto: 'Excel no se quejó: solo ceros', desde: 'quejo', hasta: 'razon'}, {texto: 'FECHA.MES no acepta el rango J2#', desde: 'razon', hasta: 'funciona'}, {texto: 'FECHA.MES(J2#+0;1) ✓', desde: 'funciona', color: '#1E9E4A'}]},
          {en: 'sabes', tipo: 'gancho', lineas: [{texto: 'SABER EXCEL', color: 'amarillo', tamano: 150}, {texto: 'TE SALVA', color: 'blanco', tamano: 150}], icono: 'fluent-emoji:shield'},
        ]),
        '03': ctaV('indigo'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'indigo',
      escenas: {
        '01': gancho([{texto: 'LE MANDÉ', color: 'blanco', tamano: 150}, {texto: 'LOS DATOS', color: 'blanco', tamano: 150}, {texto: '2 VECES', color: 'amarillo', tamano: 200}], OPENAI),
        '02': escenaV([
          {en: 0, tipo: 'icono', icono: 'fluent-emoji:repeat-button', texto: '10 ventas × 2', sub: '¿Las sumará dos veces?'},
          {en: 'detecte', tipo: 'lista', titulo: 'Respuesta real', items: [{texto: 'Detecté que las 10 facturas coinciden', desde: 'detecte', icono: OPENAI}, {texto: 'No las he sumado nuevamente', desde: 'sumado', icono: 'fluent-emoji:check-mark-button'}]},
          {en: 'analizar', tipo: 'comparar', arriba: {titulo: 'ChatGPT = el analista', texto: 'Analiza un lote de datos', icono: OPENAI}, abajo: {titulo: 'Excel = el sistema', texto: 'Se actualiza solo cada mes', icono: EXCEL, desde: 'sistema'}},
        ]),
        '03': ctaV('coral'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿EXCEL', color: 'blanco', tamano: 140}, {texto: 'ESTÁ', color: 'blanco', tamano: 140}, {texto: 'ACABADO?', color: 'amarillo', tamano: 170}],
    fondo: 'indigo',
    apoyoA: 'der',
    insignia: 'PRUEBA REAL',
    sticker: '4/4 … y 2 errores',
    marco: '#FFE500',
    figura: OPENAI,
  },
};
