import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/nombres-y-let/manifest.json';
import m1 from '../../../public/edwin-o/nombres-y-let/short-1/manifest.json';
import m2 from '../../../public/edwin-o/nombres-y-let/short-2/manifest.json';
import {AMARILLO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales en Excel 365 (COM, 20.000 filas): canales/edwin-o/episodios/nombres-y-let/codigo/resultados_com.txt */
const LARGA = '=SI(BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)*D2*1,19>5000;BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)*D2*1,19*0,9;BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)*D2*1,19)';
const CONLET = '=LET(precio;BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4);total;precio*D2*1,19;SI(total>5000;total*0,9;total))';
const NOMBRES = '=LET(precio;BUSCARX(C2;Productos;Precios);total;precio*D2*IVA;SI(total>5000;total*0,9;total))';
const H = {archivo: 'Ventas.xlsx', hoja: 'Ventas', columnas: 5, anchos: {A: 150, B: 120, C: 130, D: 120, E: 200}, filas: 7, altoFila: 32};
const DATOS = tabla('A1', [['Venta', 'Zona', 'Producto', 'Cantidad', 'Total'], ['V-00000', 'Sur', 'Café', 227, null], ['V-00001', 'Norte', 'Té', 477, null], ['V-00002', 'Centro', 'Pan', 778, null]], {derecha: [3]});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'nombres-y-let',
  id: 'EdwinO-NombresLET',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'azul',
      bloques: [
        {en: 0, tipo: 'formula', titulo: '¿Qué hace esta fórmula? (181 caracteres)', formula: LARGA},
        {en: 'ahora', tipo: 'formula', titulo: 'Lo mismo, en 93 caracteres', formula: NOMBRES},
        {en: 'prueba', capa: true, tipo: 'pildora', texto: '🧪 Puesto a prueba con 20.000 filas', abajo: true},
      ],
    },
    '02': presentacion(26, {titulo: 'Quédate hasta el final', texto: 'Cambiar un valor en 20.000 fórmulas tocando una sola celda.', icono: 'fluent-emoji:label'}),
    '03': {
      bloques: [{en: 0, tipo: 'cronologia', titulo: 'Dos herramientas para leer fórmulas', items: [
        {fecha: 'Hace décadas', texto: 'Nombres definidos', desde: 'nombres', icono: 'fluent-emoji:label'},
        {fecha: 'Nov 2020', texto: 'LET para todos en Microsoft 365', desde: 'noviembre', icono: 'vscode-icons:file-type-excel'},
        {fecha: 'Hoy', texto: 'Excel 2021, 2024 y 365', desde: 'hoy', icono: 'fluent-emoji:check-mark-button'},
      ]}],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Una fórmula se escribe una vez y se lee muchas', items: [
        {icono: 'fluent-emoji:hourglass-not-done', texto: 'Tú, en seis meses', desde: 'seis'},
        {icono: 'fluent-emoji:handshake', texto: 'El compañero que la hereda', desde: 'hereda'},
        {icono: 'fluent-emoji:magnifying-glass-tilted-left', texto: 'Quien revisa por qué no cuadra', desde: 'revisar'},
      ]}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: '20.000 ventas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: DATOS}},
        {en: 'regla', tipo: 'tarjeta', icono: 'fluent-emoji:receipt', titulo: 'La regla', texto: 'Precio × cantidad × IVA 19 % · si pasa de 5.000, 10 % de descuento', color: 'azul'},
        {en: 'entiendo', capa: true, tipo: 'pildora', texto: '«No entiendo nada. ¿Y si el IVA cambia?»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: 'Tres versiones de la misma fórmula', desde: 'tres', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Mismos resultados en 20.000 filas', desde: 'resultados', icono: 'fluent-emoji:check-mark-button'},
        {texto: 'Caracteres y tiempo de cálculo', desde: 'caracteres', icono: 'fluent-emoji:stopwatch'},
        {texto: 'Y al final, cambiar el IVA', desde: 'iva', icono: 'fluent-emoji:counterclockwise-arrows-button'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'VERSIÓN', texto: 'La tradicional'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Versión 1 · 181 caracteres', formula: LARGA, partes: [
          {texto: 'BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)', nota: 'Búsqueda 1', desde: 'buscar'},
          {texto: 'BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)', nota: 'Búsqueda 2 (la misma)', desde: 'vuelve', ocurrencia: 2},
          {texto: 'BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)', nota: 'Búsqueda 3 (otra vez)', desde: 'tercera', ocurrencia: 3},
        ]},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'VERSIÓN', texto: 'Con LET'},
      bloques: [{en: 0, tipo: 'formula', titulo: 'Versión 2 · 112 caracteres', formula: CONLET, partes: [
        {texto: 'precio;BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)', nota: 'precio = la búsqueda (una sola vez)', desde: 'primero'},
        {texto: 'total;precio*D2*1,19', nota: 'total = precio × cantidad × 1,19', desde: 'luego'},
        {texto: 'SI(total>5000;total*0,9;total)', nota: 'La decisión', desde: 'decision'},
      ]}],
    },
    '09': {
      paso: {n: 3, prefijo: 'VERSIÓN', texto: 'LET + nombres'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas.xlsx', hoja: 'Tarifas', columnas: 4, anchos: {A: 200, B: 160, C: 40, D: 160}, filas: 6, altoFila: 34,
          celdas: [...tabla('A1', [['Producto', 'Precio'], ['Café', 12.5], ['Té', 8], ['Pan', 3.2]], {derecha: [1]}), {ref: 'D1', valor: 'IVA', negrita: true}, {ref: 'D2', valor: 1.19, alinear: 'right' as const, ...AMARILLO}],
          resaltes: [{rango: 'A2:A4', desde: 'productos', color: '#2B7FFF'}, {rango: 'B2:B4', desde: 'precios', color: '#1E9E4A'}, {rango: 'D2', desde: 'iva', color: '#E5197F'}]}},
        {en: 'dice', tipo: 'formula', titulo: 'Versión 3 · 93 caracteres', formula: NOMBRES, partes: [{texto: 'BUSCARX(C2;Productos;Precios)', nota: 'Se lee como una frase', desde: 'dice'}, {texto: 'IVA', nota: 'Una celda con nombre', desde: 'iva#3'}]},
      ],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, columnas: 6, anchos: {A: 130, B: 120, C: 120, D: 160, E: 160, F: 180}, celdas: [
          ...tabla('A1', [['Producto', 'Cantidad', 'Tradicional', 'Con LET', 'LET + nombres'], ['Café', 227, '3.377,70', '3.377,70', '3.377,70'], ['Té', 477, '4.541,04', '4.541,04', '4.541,04'], ['Pan', 778, '2.960,12', '2.960,12', '2.960,12']], {derecha: [1, 2, 3, 4]}),
        ]}},
        {en: 'identico', capa: true, tipo: 'pildora', texto: '✓ Idénticas en las 20.000 filas', abajo: true},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Recalcular 20.000 filas (milisegundos)', items: [{etiqueta: 'Tradicional', valor: 14}, {etiqueta: 'Con LET', valor: 56}, {etiqueta: 'LET + nombres', valor: 10}]},
        {en: 'centesimas', capa: true, tipo: 'pildora', texto: 'Todo en centésimas: aquí la velocidad no decide', abajo: true},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas.xlsx', hoja: 'Tarifas', columnas: 4, anchos: {A: 200, B: 160, C: 40, D: 160}, filas: 6, altoFila: 34,
          celdas: [...tabla('A1', [['Producto', 'Precio'], ['Café', 12.5], ['Té', 8], ['Pan', 3.2]], {derecha: [1]}), {ref: 'D1', valor: 'IVA', negrita: true},
            {ref: 'D2', valor: 1.19, alinear: 'right' as const, hasta: 'cambie'}, {ref: 'D2', valor: 1.16, alinear: 'right' as const, desde: 'cambie', ...VERDE}]}},
        {en: 'instante', tipo: 'cifra', valor: '3.377,70 → 3.292,54', texto: '20.000 fórmulas actualizadas al instante', color: 'verde'},
        {en: 'sesenta', capa: true, tipo: 'pildora', texto: 'Versión tradicional: 3 × 20.000 = 60.000 números que cambiar', abajo: true},
      ],
    },
    '13': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: 'Prácticamente igual', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: 'Idéntica', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: '60.000 lugares vs 1 celda', icono: 'fluent-emoji:warning', desde: 'errores'},
        {titulo: 'Calidad', texto: '181 → 93 caracteres', icono: 'fluent-emoji:sparkles', desde: 'calidad'},
      ]}],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas.xlsx', hoja: 'Tarifas', columnas: 4, anchos: {A: 200, B: 160, C: 40, D: 160}, filas: 5, altoFila: 34, fx: '1,19',
          celdas: [{ref: 'D1', valor: 'IVA', negrita: true}, {ref: 'D2', valor: 1.19, alinear: 'right' as const}], seleccion: [{celda: 'D2', desde: 'selecciona'}]}},
        {en: 'cuadro', hasta: 'administrador', capa: true, tipo: 'pildora', texto: 'Cuadro de nombres (izquierda de la barra de fórmulas) → IVA → Enter', abajo: true},
        {en: 'administrador', capa: true, tipo: 'pildora', texto: 'Fórmulas › Administrador de nombres', abajo: true},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La estructura de LET', formula: '=LET(nombre1; valor1; nombre2; valor2; resultado)', partes: [{texto: 'resultado', nota: 'Siempre al final', desde: 'final'}]},
        {en: 'alt', tipo: 'teclas', teclas: ['Alt', 'Enter'], texto: 'Un renglón por paso en la barra de fórmulas'},
      ],
    },
    '16': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Buenas prácticas', items: [
        {texto: 'Nombres cortos y claros', desde: 'cortos', icono: 'fluent-emoji:check-mark-button'},
        {texto: 'Sin espacios: Tasa_IVA', desde: 'espacios', icono: 'fluent-emoji:check-mark-button'},
        {texto: 'Nada que parezca una celda (IVA1, A2)', desde: 'parezcan', icono: 'fluent-emoji:cross-mark'},
        {texto: 'Revisar el administrador de nombres', desde: 'administrador', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
      ]}],
    },
    '17': {
      bloques: [{en: 0, tipo: 'comparar', titulo: '¿Cuándo usarlos?',
        izq: {titulo: 'No hace falta', icono: 'fluent-emoji:white-circle', color: 'azul', items: [{texto: 'Una suma o un promedio sencillo', desde: 'suma', icono: '·'}]},
        der: {titulo: 'Sí conviene', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'usalos', items: [{texto: 'Cálculos repetidos', desde: 'repite', icono: '✓'}, {texto: 'Tasas y porcentajes fijos', desde: 'tasas', icono: '✓'}, {texto: 'Otra persona la va a leer', desde: 'persona', icono: '✓'}]}}],
    },
    '18': aporte('Constantes en celdas con nombre', 'Tasas, porcentajes y metas van en celdas con nombre: el cliente las cambia sin tocar una fórmula.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Nombres para las constantes', desde: 'constantes'}, {texto: 'LET para fórmulas largas', desde: 'largas'}, {texto: 'Alt+Enter para ordenarlas', desde: 'alt'}],
          [{texto: 'Números fijos dentro de las fórmulas', desde: 'numeros'}, {texto: 'Repetir el mismo cálculo', desde: 'repetir'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Tu fórmula más larga, reescrita con LET. Cuenta los caracteres antes y después.', color: 'magenta'}],
    },
    '21': debate('¿Usas nombres o LET?'),
    '22': canalYTienda('azul'),
    '23': cierre('¿Basta con Excel básico?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'azul',
      escenas: {
        '01': gancho([{texto: '181', color: 'blanco', tamano: 220}, {texto: '→ 93', color: 'amarillo', tamano: 220}], 'fluent-emoji:scissors', 'caracteres, mismo resultado'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'Con LET', formula: '=LET(precio;BUSCARX(…);total;precio*D2*IVA;SI(total>5000;total*0,9;total))', partes: [
            {texto: 'precio;BUSCARX(…)', nota: 'La búsqueda, una sola vez', desde: 'precio', color: '#1E9E4A'},
            {texto: 'total;precio*D2*IVA', nota: 'El total con nombre', desde: 'total'},
            {texto: 'SI(total>5000;total*0,9;total)', nota: 'La decisión', desde: 'final'},
          ]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: '20.000', color: 'amarillo', tamano: 200}, {texto: 'FÓRMULAS', color: 'blanco', tamano: 170}, {texto: '1 CELDA', color: 'blanco', tamano: 190}], 'fluent-emoji:label'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Tarifas', anchos: [430, 400], filas: 4, celdas: tablaV('A1', [['Nombre', 'Valor'], ['IVA', 1.19]]),
            notas: [{texto: 'Cuadro de nombres → IVA', desde: 'cuadro'}, {texto: 'Fórmulas: …*IVA', desde: 'dicen'}, {texto: 'Cambias 1 celda → todo se actualiza ✓', desde: 'cambia', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'FÓRMULAS', color: 'blanco', tamano: 170}, {texto: 'QUE SE', color: 'blanco', tamano: 140}, {texto: 'ENTIENDEN', color: 'amarillo', tamano: 180}],
    fondo: 'azul',
    apoyoA: 'izq',
    insignia: 'NOMBRES · LET',
    sticker: '181 → 93',
    marco: '#F2B705',
    formula: '=LET(precio;…;total;precio*D2*IVA;…)',
    filas: [['Fórmula', 'Caracteres'], ['Sin LET', '181'], ['Con LET', '93']],
    resaltarFila: 2,
  },
};
