import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-suma/manifest.json';
import m1 from '../../../public/edwin-o/funcion-suma/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-suma/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, escenaV, gancho, presentacion, reto, resumen, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-suma/ficha.md */
const GASTOS: [string, number][] = [['Lunes', 12], ['Martes', 8], ['Miércoles', 15], ['Jueves', 10], ['Viernes', 9], ['Sábado', 20], ['Domingo', 6]];
const HOJA = {archivo: 'Gastos.xlsx', hoja: 'Semana', columnas: 5, anchos: {A: 230, B: 170, C: 200, D: 120, E: 120}};
const gastos = (d: string | number = 0) => tabla('A1', [['Día', 'Gasto'], ...GASTOS], {desde: d, derecha: [1]});
const TRIM = {archivo: 'Ventas.xlsx', hoja: 'Trimestres', columnas: 6, anchos: {A: 220, B: 150, C: 150, D: 150, E: 150, F: 170}};
const trimestres = tabla('A1', [['Producto', 'T1', 'T2', 'T3', 'T4'], ['Café', 120, 150, 130, 160], ['Té', 80, 95, 70, 105], ['Chocolate', 200, 210, 190, 230]], {derecha: [1, 2, 3, 4]});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-suma',
  id: 'EdwinO-Suma',
  manifest: manifest as Manifest,
  fondoBase: 'verde',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:calculadora', titulo: '¿Todavía con calculadora?', texto: 'Sumas en el celular y copias el total a mano.'},
        {en: 'mira', tipo: 'hoja', hoja: {...HOJA, celdas: [...gastos(), {ref: 'A9', valor: 'Total', desde: 0, negrita: true},
          {ref: 'B9', valor: 80, desde: 'columna', hasta: 'corrige', alinear: der, ...VERDE}, {ref: 'B9', valor: 90, desde: 'corrige', alinear: der, ...VERDE},
          {ref: 'B7', valor: 20, desde: 0, hasta: 'cambias+0.3', alinear: der}, {ref: 'B7', valor: 30, desde: 'cambias+0.3', alinear: der, ...AMARILLO}],
          escritura: [{celda: 'B9', texto: '=SUMA(B2:B8)', desde: 'formula', duracion: 1, enter: 'columna'}],
          seleccion: [{celda: 'B9', desde: 'formula'}],
          zoom: [{a: 'B9', desde: 'columna', escala: 1.4}],
          globos: [{a: 'B9', texto: '¡Se corrige solo! ✨', desde: 'corrige'}]}},
      ],
    },
    '02': presentacion(1, 'SUMA', {titulo: 'Quédate hasta el final', texto: '12 hojas con una fórmula y 3 errores que dañan tu total.', icono: 'fluent-emoji:glowing-star'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:estadio-futbol', titulo: 'Mundial 2026', texto: 'El más goleador de la historia'},
        {en: 'trescientos', tipo: 'cifra', valor: '308 goles', texto: 'en 104 partidos · Mundial 2026', fuente: 'Crónica y Récord (MX), 20 jul 2026'},
        {en: 'anterior', tipo: 'barras', titulo: 'Goles en el torneo', items: [{etiqueta: 'Catar 2022', valor: 172}, {etiqueta: '2026', valor: 308}]},
        {en: 'imagina', tipo: 'hoja', hoja: {archivo: 'Mundial.xlsx', hoja: 'Partidos', columnas: 4, anchos: {A: 260, B: 160, C: 160, D: 160},
          celdas: [...tabla('A1', [['Partido (ejemplo)', 'Goles'], ['Partido 1', 3], ['Partido 2', 2], ['Partido 3', 4], ['…', '…'], ['Partido 104', 1]], {derecha: [1]}),
            {ref: 'A8', valor: 'Total', desde: 0, negrita: true}, {ref: 'B8', valor: '= SUMA', desde: 'funcion', alinear: der, ...AMARILLO}]}},
        {en: 'protagonista', tipo: 'titulo', lineas: [{texto: 'La protagonista:', color: 'blanco', tamano: 110}, {texto: 'SUMA', color: 'amarillo', tamano: 280}]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:abacus', titulo: 'SUMA', texto: 'Suma los números de un rango y te devuelve el total.', color: 'verde'},
        {en: 'ventaja', tipo: 'comparar', izq: {titulo: 'Calculadora', icono: 'fluent-emoji:mobile-phone', items: [{texto: 'El total queda suelto', desde: 'ventaja+0.5'}]},
          der: {titulo: 'SUMA', icono: 'fluent-emoji:high-voltage', desde: 'conectado', items: [{texto: 'Conectado a los datos', desde: 'conectado'}, {texto: 'Se actualiza solo', desde: 'actualiza'}]}},
        {en: 'bien', tipo: 'titulo', lineas: [{texto: 'Los totales', color: 'blanco', tamano: 120}, {texto: 'NUNCA A MANO', color: 'amarillo', tamano: 200}]},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=SUMA(número1;[número2];…)', escribir: true, partes: [
          {texto: 'número1', nota: 'Un rango: B2:B8', desde: 'rango'},
          {texto: '[número2]', nota: 'Más rangos o números (opcional)', desde: 'varios'},
          {texto: ';', nota: 'Separador: punto y coma', desde: 'ojo'},
        ]},
        {en: 'coma#3', capa: true, tipo: 'pildora', texto: '¿Tu Excel usa coma? Es la configuración regional', abajo: true},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'Gastos de la semana'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...gastos(), {ref: 'A9', valor: 'Total', desde: 'ubico', negrita: true},
          {ref: 'B9', valor: 80, desde: 'total', hasta: 'noventa', alinear: der, ...VERDE}, {ref: 'B9', valor: 90, desde: 'noventa', alinear: der, ...VERDE},
          {ref: 'B7', valor: 20, desde: 0, hasta: 'cambio+0.3', alinear: der}, {ref: 'B7', valor: 30, desde: 'cambio+0.3', alinear: der, ...AMARILLO}],
          escritura: [{celda: 'B9', texto: '=SUMA(B2:B8)', desde: 'igual', duracion: 1.6, enter: 'total'}],
          seleccion: [{celda: 'B9', desde: 'ubico'}],
          resaltes: [{rango: 'B2:B8', desde: 'igual', hasta: 'total', color: '#3DD6C8'}, {rango: 'B7', desde: 'sabado', hasta: 'noventa', color: '#E5197F'}],
          zoom: [{a: 'B9', desde: 'total', escala: 1.5}, {a: 'B7', desde: 'sabado', escala: 1.3}, {a: 'B9', desde: 'noventa', escala: 1.5}],
          globos: [{a: 'B9', texto: '¡Al instante! ⚡', desde: 'instante'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'Autosuma'},
      bloques: [
        {en: 0, tipo: 'teclas', teclas: ['Alt', '='], texto: 'Autosuma en un segundo'},
        {en: 'tengo', tipo: 'hoja', hoja: {...TRIM, celdas: [...trimestres, {ref: 'F1', valor: 'Total', desde: 0, negrita: true, fondo: '#E9F3EC'},
          {ref: 'F2', valor: 560, desde: 'quinientos', alinear: der, ...VERDE}, {ref: 'F3', valor: 350, desde: 'arrastro', alinear: der, ...VERDE},
          {ref: 'F4', valor: 830, desde: 'arrastro+0.3', alinear: der, ...VERDE}, {ref: 'E5', valor: 'Total', desde: 'general', negrita: true}, {ref: 'F5', valor: 1740, desde: 'setecientos', alinear: der, ...AMARILLO}],
          escritura: [{celda: 'F2', texto: '=SUMA(B2:E2)', desde: 'solito', duracion: 0.8, enter: 'quinientos'}],
          seleccion: [{celda: 'F2', desde: 'paro'}, {celda: 'F5', desde: 'general'}],
          globos: [{a: 'F2', texto: 'Alt + =', desde: 'presiono'}, {a: 'F5', texto: 'Total general', desde: 'setecientos'}]}},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'Rangos separados'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...TRIM, celdas: [...trimestres, {ref: 'F1', valor: 'T1 + T4', desde: 0, negrita: true, fondo: '#E9F3EC'}, {ref: 'F2', valor: 895, desde: 'ochocientos', alinear: der, ...VERDE}],
          escritura: [{celda: 'F2', texto: '=SUMA(B2:B4;E2:E4)', desde: 'escribo', duracion: 2.2, enter: 'ochocientos'}],
          resaltes: [{rango: 'B2:B4', desde: 'primer#2', color: '#3DD6C8'}, {rango: 'E2:E4', desde: 'cuarto', color: '#E5197F'}],
          zoom: [{a: 'F2', desde: 'ochocientos', escala: 1.5}]}},
        {en: 'truco', tipo: 'teclas', teclas: ['Ctrl', 'clic'], texto: 'Selecciona rangos separados'},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'Varias hojas a la vez'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas 2027.xlsx', columnas: 4, anchos: {A: 260, B: 200, C: 160, D: 160}, hojas: ['Enero', 'Febrero', 'Marzo', 'Resumen'],
          hojaActiva: [{nombre: 'Enero', desde: 0}, {nombre: 'Febrero', desde: 'todas'}, {nombre: 'Marzo', desde: 'todas+0.8'}, {nombre: 'Resumen', desde: 'escribes'}],
          celdas: [
            {ref: 'A2', valor: 'Total del mes', desde: 0, negrita: true, hasta: 'escribes'},
            {ref: 'B2', valor: 1200, desde: 0, hasta: 'todas', alinear: der, ...VERDE}, {ref: 'B2', valor: 1350, desde: 'todas', hasta: 'todas+0.8', alinear: der, ...VERDE},
            {ref: 'B2', valor: 1100, desde: 'todas+0.8', hasta: 'escribes', alinear: der, ...VERDE},
            {ref: 'A2', valor: 'Total trimestre', desde: 'escribes', negrita: true}, {ref: 'B2', valor: 3650, desde: 'resultado', alinear: der, ...AMARILLO},
          ],
          escritura: [{celda: 'B2', texto: '=SUMA(Enero:Marzo!B2)', desde: 'escribes+0.3', duracion: 2.4, enter: 'resultado'}],
          zoom: [{a: 'B2', desde: 'resultado', escala: 1.6}],
          globos: [{a: 'B2', texto: 'Suma 3D 🧊', desde: 'tridimensional'}]}},
        {en: 'doce', tipo: 'titulo', lineas: [{texto: '12 meses =', color: 'blanco', tamano: 130}, {texto: 'Enero:Diciembre!B2', color: 'amarillo', tamano: 120}]},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: '% de cada gasto'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...gastos(), {ref: 'C1', valor: '% del total', desde: 'porcentaje', negrita: true, fondo: '#E9F3EC'},
          ...['15%', '10%', '19%', '13%', '11%', '25%', '8%'].map((v, i) => ({ref: `C${i + 2}`, valor: v, desde: `formato+${0.2 + i * 0.12}`, alinear: der, ...(i === 5 ? AMARILLO : i === 0 ? VERDE : {})}))],
          escritura: [{celda: 'C2', texto: '=B2/SUMA($B$2:$B$8)', desde: 'escribo', duracion: 2, enter: 'formato'}],
          resaltes: [{rango: 'B2:B8', desde: 'fijo', hasta: 'formato', color: '#E5197F'}],
          globos: [{a: 'C2', texto: 'F4 pone los $', desde: 'cuatro'}, {a: 'C7', texto: 'Sábado: 25 %', desde: 'veinticinco'}]}},
      ],
    },
    '11': aporte('En mis cursos', 'Sacan el total con la calculadora del celular y lo escriben a mano. Funciona… hasta que alguien cambia un dato.', [
      {en: 'consejo', tipo: 'titulo', lineas: [{texto: 'Si se puede calcular,', color: 'blanco', tamano: 110}, {texto: 'QUE LO CALCULE EXCEL', color: 'amarillo', tamano: 150}]},
    ]),
    '12': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '3 errores', color: 'amarillo', tamano: 200}, {texto: 'que dañan tu total', color: 'blanco', tamano: 110}]},
        {en: 'uno', tipo: 'hoja', hoja: {...HOJA, celdas: [...tabla('A1', [['Día', 'Gasto'], ...GASTOS.map(([d, v]) => [d, d === 'Miércoles' ? null : v])], {derecha: [1]}),
          {ref: 'B4', valor: '15', desde: 0, alinear: 'left', ...AMARILLO}, {ref: 'A9', valor: 'Total', desde: 0, negrita: true}, {ref: 'B9', valor: 65, desde: 'sesenta', alinear: der, fondo: '#FDE2E2', color: '#B3261E', negrita: true}],
          globos: [{a: 'B4', texto: '◤ Texto, no número', desde: 'pista'}, {a: 'B9', texto: 'Debería ser 80', desde: 'ochenta', color: '#B3261E'}]}},
        {en: 'dos', tipo: 'errores', titulo: '3 errores que dañan tu total', items: [
          {mal: 'Números como texto', bien: 'SUMA los ignora: triángulo verde', desde: 'dos'},
          {mal: 'Una celda con error', bien: 'Todo el total se vuelve error', desde: 'dos+0.4'},
          {mal: 'Filas nuevas fuera del rango', bien: 'La fórmula sigue con el rango viejo', desde: 'tres#2'},
        ]},
      ],
    },
    '13': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'Conviértelo en tabla'},
      bloques: [
        {en: 0, tipo: 'teclas', teclas: ['Ctrl', 'T'], texto: 'Convierte tus datos en tabla'},
        {en: 'totales', tipo: 'hoja', hoja: {...HOJA, celdas: [
          ...tabla('A1', [['Día', 'Gasto'], ...GASTOS], {derecha: [1], estilo: (f) => (f === 0 ? {fondo: '#217346', color: 'white'} : f % 2 ? {fondo: '#E3F1E8'} : undefined)}),
          {ref: 'A9', valor: 'Extra', desde: 'agregues', ...AMARILLO}, {ref: 'B9', valor: 14, desde: 'agregues', alinear: der, ...AMARILLO},
          {ref: 'A10', valor: 'Total', desde: 'totales', negrita: true}, {ref: 'B10', valor: 80, desde: 'totales', hasta: 'agregues+0.4', alinear: der, ...VERDE},
          {ref: 'B10', valor: 94, desde: 'agregues+0.4', alinear: der, ...VERDE}],
          globos: [{a: 'B10', texto: 'Entró sola ✅', desde: 'sola'}]}},
        {en: 'estado', tipo: 'tarjeta', icono: 'fluent-emoji:light-bulb', titulo: 'Barra de estado', texto: 'Selecciona las celdas y mira abajo a la derecha: Suma = 80.', color: 'verde'},
      ],
    },
    '14': reto('5 facturas: 100, 250, 80, 120 y 50, más un cargo fijo de 20. ¿El total con una sola SUMA?', {archivo: 'Reto.xlsx', columnas: 3, anchos: {A: 220, B: 170, C: 120},
      celdas: [...tabla('A1', [['Factura', 'Valor'], ['F-1', 100], ['F-2', 250], ['F-3', 80], ['F-4', 120], ['F-5', 50]], {derecha: [1]}), {ref: 'A8', valor: 'Total + 20', desde: 0, negrita: true}, {ref: 'B8', valor: '?', desde: 0, alinear: der, ...AMARILLO}]}, 'pista'),
    '15': resumen(['SUMA suma un rango y se actualiza sola', 'Alt + = la escribe por ti', 'Enero:Marzo!B2 suma varias hojas']),
    '16': canalYTienda('noche'),
    '17': cierre('La función PROMEDIO'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · SUMA', fondo: 'verde',
      escenas: {
        '01': gancho([{texto: '¿SIGUES', color: 'blanco'}, {texto: 'ESCRIBIENDO', color: 'blanco', tamano: 110}, {texto: 'SUMA?', color: 'amarillo', tamano: 200}], 'fluent-emoji:keyboard'),
        '02': escenaV([
          {en: 0, tipo: 'teclas', teclas: ['Alt', '='], texto: 'Autosuma'},
          {en: 'solito', tipo: 'hoja', archivo: 'Gastos.xlsx', anchos: [330, 240], filas: 9, celdas: [...tablaV('A1', [['Día', 'Gasto'], ...GASTOS], {derecha: [1]}), {ref: 'A9', valor: 'Total', negrita: true}, {ref: 'B9', valor: 80, desde: 'ochenta', alinear: 'right', ...VERDE}],
            escritura: [{celda: 'B9', texto: '=SUMA(B2:B8)', desde: 'solito', duracion: 0.9, enter: 'ochenta'}], resaltes: [{rango: 'B2:B8', desde: 'adivina', hasta: 'ochenta', color: '#3DD6C8'}]},
          {en: 'tabla', tipo: 'hoja', archivo: 'Ventas.xlsx', anchos: [250, 150, 150, 170], filas: 5, celdas: [
            ...tablaV('A1', [['Producto', 'T1', 'T2', 'Total'], ['Café', 120, 150, null], ['Té', 80, 95, null], ['Choc.', 200, 210, null], ['Total', null, null, null]], {derecha: [1, 2, 3]}),
            ...[['D2', 270], ['D3', 175], ['D4', 410], ['B5', 400], ['C5', 455], ['D5', 855]].map(([r, v], i) => ({ref: r as string, valor: v as number, desde: `tiempo+${i * 0.12}`, alinear: 'right' as const, ...VERDE}))],
            notas: [{texto: 'Filas y columnas a la vez', desde: 'tiempo'}]},
        ]),
        '03': ctaV(),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · SUMA 3D', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: '¿UNA HOJA', color: 'blanco'}, {texto: 'POR MES?', color: 'amarillo', tamano: 170}, {texto: 'PARA.', color: 'rojo', tamano: 200}], 'fluent-emoji:calendar'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Total en B2', items: [{texto: 'Enero · 1.200', desde: 0.3, icono: 'fluent-emoji:page-facing-up'}, {texto: 'Febrero · 1.350', desde: 0.6, icono: 'fluent-emoji:page-facing-up'}, {texto: 'Marzo · 1.100', desde: 0.9, icono: 'fluent-emoji:page-facing-up'}]},
          {en: 'escribe', tipo: 'formula', titulo: 'Suma 3D', formula: '=SUMA(Enero:Marzo!B2)', partes: [
            {texto: 'Enero:Marzo', nota: 'De la primera a la última hoja', desde: 'primera'},
            {texto: '!', nota: 'Signo de admiración', desde: 'admiracion'},
            {texto: 'B2', nota: 'La misma celda en todas', desde: 'celda#2'},
          ]},
          {en: 'tres', tipo: 'cifra', valor: '3.650', texto: 'Enero + Febrero + Marzo', icono: 'fluent-emoji:check-mark-button'},
          {en: 'doce', tipo: 'gancho', lineas: [{texto: '12 MESES:', color: 'blanco', tamano: 120}, {texto: 'Enero:Diciembre', color: 'amarillo', tamano: 110}]},
        ]),
        '03': ctaV('verde'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'SUMA', color: 'amarillo', tamano: 220}, {texto: 'como un PRO', color: 'blanco', tamano: 110}],
    fondo: 'verde',
    pildora: 'en Excel',
    insignia: '1 de 10',
    sticker: '= 80 ✅',
    marco: '#FFE500',
    formula: '=SUMA(B2:B8)',
    filas: [['Día', 'Gasto'], ['Lunes', 12], ['Sábado', 20], ['Total', 80]],
    resaltarFila: 3,
  },
};
