import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-contara/manifest.json';
import m1 from '../../../public/edwin-o/funcion-contara/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-contara/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, ENC, escenaV, gancho, presentacion, reto, resumen, ROJO, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-contara/ficha.md (lista en K3:K17, tareas en L3:L17) */
const NOMBRES = ['Ana', 'Luis', null, 'Marta', 'Pedro', 'Sofía', null, 'Andrés', 'Laura', 'Diego', 'Camila', null, 'Jorge', 'Valeria', 'Daniel'];
const TAREAS = ['Sí', 'Sí', null, null, 'Sí', 'Sí', null, 'Sí', null, 'Sí', 'Sí', null, null, 'Sí', 'Sí'];
const NUMERACION = ['1', '2', '', '3', '4', '5', '', '6', '7', '8', '9', '', '10', '11', '12'];
const HOJA = {archivo: 'Asistencia.xlsx', hoja: 'Curso', primeraCol: 'J', columnas: 5, altoFila: 36, filas: 17, anchos: {J: 110, K: 260, L: 170, M: 230, N: 150}};
const lista = (conTareas = false) => [
  {ref: 'K1', valor: 'Asistencia', desde: 0, negrita: true},
  ...tabla('K2', [['Nombre', ...(conTareas ? ['Tarea'] : [])], ...NOMBRES.map((n, i) => [n, ...(conTareas ? [TAREAS[i]] : [])])]),
];
const resumenCel = (filas: [string, number | string, string, object?][]) =>
  filas.flatMap(([etq, v, d, est], i) => [{ref: `M${3 + i}`, valor: etq, desde: d, negrita: true}, {ref: `N${3 + i}`, valor: v, desde: d, alinear: der, ...(est ?? VERDE)}]);

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-contara',
  id: 'EdwinO-Contara',
  manifest: manifest as Manifest,
  fondoBase: 'turquesa',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...lista(true), {ref: 'M2', valor: 'Resumen', desde: 'formulas', ...ENC},
          ...resumenCel([['Personas', 12, 'formulas+0.3'], ['Faltan', 3, 'formulas+0.8', AMARILLO]])],
          globos: [{a: 'K4', texto: '¿Cuántas personas? 🤔', desde: 'personas', hasta: 'formulas'}]}},
        {en: 'muestro', tipo: 'titulo', lineas: [{texto: 'CONTARA', color: 'amarillo', tamano: 250}], sub: 'Cuenta todo lo que NO está vacío'},
      ],
    },
    '02': presentacion(4, 'CONTARA', {titulo: 'Quédate hasta el final', texto: 'El truco nuevo de Excel para contar columnas completas sin que el archivo se ponga lento.', icono: 'fluent-emoji:rocket'}),
    '03': {
      fondo: 'indigo',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:sparkles', titulo: 'Marzo 2025 · Excel 365', texto: 'RECORTAR.RANGO y las referencias recortadas (A:.A), para todos en Windows.', fuente: 'Blog de Excel de Microsoft, mar 2025', color: 'azul'},
        {en: 'millon', tipo: 'cifra', valor: '1.048.576', texto: 'filas revisa Excel con la columna completa'},
        {en: 'recorta', tipo: 'formula', titulo: 'El punto que recorta', formula: '=CONTARA(K:.K)', escribir: true, partes: [{texto: ':.', nota: 'Solo hasta la última fila con datos', desde: 'recorta'}]},
        {en: 'beneficia', tipo: 'titulo', lineas: [{texto: 'La función de hoy:', color: 'blanco', tamano: 110}, {texto: 'CONTARA', color: 'amarillo', tamano: 250}]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:memo', titulo: 'CONTARA', texto: 'Cuenta las celdas que NO están vacías. La A viene de «all»: todo.', color: 'azul'},
        {en: 'importa', tipo: 'cuadricula', titulo: '¿Qué cuenta?', items: [
          {icono: 'fluent-emoji:check-mark-button', texto: 'Textos', desde: 'nombre'},
          {icono: 'fluent-emoji:check-mark-button', texto: 'Números', desde: 'numero'},
          {icono: 'fluent-emoji:check-mark-button', texto: 'Fechas', desde: 'fecha'},
          {icono: 'fluent-emoji:check-mark-button', texto: 'Errores', desde: 'error'},
          {icono: 'fluent-emoji:cross-mark', texto: 'Vacías de verdad', desde: 'deja'},
        ]},
        {en: 'clientes', capa: true, tipo: 'pildora', texto: 'Clientes registrados · formularios · inventario', abajo: true},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=CONTARA(valor1;[valor2];…)', escribir: true, partes: [
          {texto: 'valor1', nota: 'El rango', desde: 'rango'},
          {texto: '[valor2]', nota: 'Más rangos (opcional)', desde: 'varios'},
        ]},
        {en: 'diferencia', tipo: 'comparar', izq: {titulo: 'CONTAR', icono: 'fluent-emoji:abacus', items: [{texto: 'Solo números', desde: 'diferencia+0.4'}]},
          der: {titulo: 'CONTARA', icono: 'fluent-emoji:memo', desde: 'cosa', items: [{texto: 'Cualquier cosa', desde: 'cosa'}, {texto: 'Ideal para listas de nombres', desde: 'listas'}]}},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'Lista de asistencia'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...lista(), {ref: 'M2', valor: 'Resumen', desde: 'igual', ...ENC},
          {ref: 'M3', valor: 'Personas', desde: 'igual', negrita: true}, {ref: 'N3', valor: 12, desde: 'resultado', hasta: 'trece', alinear: der, ...VERDE}, {ref: 'N3', valor: 13, desde: 'trece', alinear: der, ...VERDE},
          {ref: 'K5', valor: 'Nuevo', desde: 'agrego+0.4', ...AMARILLO}],
          escritura: [{celda: 'N3', texto: '=CONTARA(K3:K17)', desde: 'igual', duracion: 1.6, enter: 'resultado'}],
          resaltes: [{rango: 'K5', desde: 'vacios', hasta: 'igual', color: '#3DD6C8'}, {rango: 'K9', desde: 'vacios', hasta: 'igual', color: '#3DD6C8'}, {rango: 'K14', desde: 'vacios', hasta: 'igual', color: '#3DD6C8'}, {rango: 'K3:K17', desde: 'igual', hasta: 'resultado', color: '#E5197F'}],
          globos: [{a: 'N3', texto: 'Con CONTAR daría 0', desde: 'cero', hasta: 'agrego'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: '¿Quién entregó?'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...lista(true), {ref: 'M2', valor: 'Resumen', desde: 0, ...ENC},
          ...resumenCel([['Personas', 12, '0'], ['Entregaron', 9, 'nueve'], ['Faltan', 3, 'tres', AMARILLO]]),
          ...['K6', 'K11', 'K15'].map((r) => ({ref: r, valor: NOMBRES[+r.slice(1) - 3] as string, desde: 'rojo', ...ROJO}))].map((c) => (c.desde === '0' ? {...c, desde: 0} : c)),
          escritura: [{celda: 'N5', texto: '=CONTARA(K3:K17)-CONTARA(L3:L17)', desde: 'resto', duracion: 2.4, enter: 'tres'}],
          resaltes: [{rango: 'L3:L17', desde: 'columna', hasta: 'nueve', color: '#3DD6C8'}]}},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'CONTAR.BLANCO'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...lista(true), {ref: 'M2', valor: 'Resumen', desde: 0, ...ENC},
          ...resumenCel([['Faltan (resta)', 3, '0', AMARILLO]]).map((c) => ({...c, desde: 0})), {ref: 'M4', valor: 'Vacías', desde: 'blanco', negrita: true}, {ref: 'N4', valor: 6, desde: 'seis', alinear: der, ...ROJO}],
          escritura: [{celda: 'N4', texto: '=CONTAR.BLANCO(L3:L17)', desde: 'blanco', duracion: 1.6, enter: 'seis'}],
          resaltes: [{rango: 'L5', desde: 'tambien', color: '#E5197F'}, {rango: 'L9', desde: 'tambien', color: '#E5197F'}, {rango: 'L14', desde: 'tambien', color: '#E5197F'}],
          globos: [{a: 'L9', texto: 'Renglones sin nombre', desde: 'tambien'}, {a: 'N3', texto: 'Más precisa ✅', desde: 'precisa'}]}},
        {en: 'moraleja', capa: true, tipo: 'pildora', texto: 'Piensa qué celdas está mirando la fórmula 🧐', abajo: true},
      ],
    },
    '09': {
      fondo: 'indigo',
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'El espacio invisible'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Lista.xlsx', columnas: 4, anchos: {A: 260, B: 200, C: 200, D: 160},
          celdas: [{ref: 'A1', valor: 'Nombre', desde: 0, ...ENC}, {ref: 'A2', valor: 'Ana', desde: 0}, {ref: 'A3', valor: ' ', desde: 0, hasta: 'suprimir'}, {ref: 'A4', valor: 'Luis', desde: 0},
            {ref: 'A6', valor: 'CONTARA', desde: 0, negrita: true}, {ref: 'B6', valor: 3, desde: 'tres', hasta: 'suprimir+0.5', alinear: der, ...ROJO}, {ref: 'B6', valor: 2, desde: 'suprimir+0.5', alinear: der, ...VERDE}],
          resaltes: [{rango: 'A3', desde: 'espacio', hasta: 'suprimir', color: '#E5197F'}],
          zoom: [{a: 'A3', desde: 'espacio', escala: 1.6}, {a: 'B6', desde: 'suprimir', escala: 1.3}],
          globos: [{a: 'A3', texto: '␣ Tiene un espacio', desde: 'espacio', hasta: 'suprimir'}, {a: 'A3', texto: 'Las comillas vacías también cuentan', desde: 'comillas', hasta: 'suprimir'}]}},
        {en: 'suprimir', capa: true, tipo: 'pildora', texto: 'Selecciona y presiona Suprimir ⌫', abajo: true},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'La columna completa'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Columna completa', formula: '=CONTARA(K:K)-1', partes: [{texto: 'K:K', nota: 'Toda la columna (más de un millón de filas)', desde: 'completa'}, {texto: '-1', nota: 'Menos el encabezado', desde: 'restas'}]},
        {en: 'escribe', tipo: 'formula', titulo: 'Excel 365: referencia recortada', formula: '=CONTARA(K:.K)', partes: [{texto: ':.', nota: 'El punto: solo hasta la última fila con datos', desde: 'punto'}]},
        {en: 'ojo', capa: true, tipo: 'pildora', texto: 'Solo en Excel 365', abajo: true},
      ],
    },
    '11': {
      paso: {n: 6, prefijo: 'EJEMPLO', texto: 'Numeración automática'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...lista(), {ref: 'J2', valor: 'N.º', desde: 0, ...ENC},
          ...NUMERACION.map((v, i) => ({ref: `J${i + 3}`, valor: v, desde: `resultado+${i * 0.12}`, alinear: 'center' as const, ...(v ? VERDE : {})})),
          {ref: 'K5', valor: 'Nuevo', desde: 'agregas+0.3', ...AMARILLO}],
          escritura: [{celda: 'J3', texto: '=SI(K3="";"";CONTARA($K$3:K3))', desde: 'escribo', duracion: 3, enter: 'resultado'}],
          globos: [{a: 'J3', texto: 'Solo el inicio lleva $', desde: 'dolar', hasta: 'resultado'}, {a: 'J5', texto: 'Se salta los vacíos', desde: 'vacio'}]}},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Cuenta celdas', color: 'blanco', tamano: 130}, {texto: 'O PERSONAS?', color: 'amarillo', tamano: 200}]},
        {en: 'veintiuno', tipo: 'cifra', valor: '21', texto: '12 nombres + 9 tareas: cuenta CELDAS, no personas', color: 'rojo'},
      ],
    },
    '13': aporte('En el colegio, cada semana', 'Reviso quiénes entregaron un trabajo, y la hoja me dice cuántos llegaron y cuántos faltan.', [
      {en: 'espacios', tipo: 'titulo', lineas: [{texto: 'Casi siempre:', color: 'blanco', tamano: 120}, {texto: 'ESPACIOS INVISIBLES', color: 'amarillo', tamano: 160}]},
    ]),
    '14': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'errores', titulo: '3 errores comunes', items: [
          {mal: 'Espacios y comillas vacías', bien: 'CONTARA cuenta de más', desde: 'uno'},
          {mal: 'Contar el encabezado', bien: 'Con la columna completa, resta 1', desde: 'dos'},
          {mal: 'Precios con «pendiente»', bien: 'CONTARA lo cuenta como si fuera precio', desde: 'tres#2'},
        ]},
      ],
    },
    '15': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'Barra de estado'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:light-bulb', titulo: 'Conteo rápido', texto: 'Selecciona tu lista y mira la barra de estado.', color: 'verde'},
        {en: 'recuento', tipo: 'cifra', valor: 'Recuento: 12', texto: 'funciona igual que CONTARA'},
        {en: 'necesites', capa: true, tipo: 'pildora', texto: '¿Que quede en la hoja y se actualice? Usa la fórmula', abajo: true},
      ],
    },
    '16': reto('Ana, 25, una vacía, una con un espacio, #N/D y «Sí». ¿Cuánto da CONTARA? ¿Y CONTAR?', {archivo: 'Reto.xlsx', columnas: 3, anchos: {A: 240, B: 220, C: 160},
      celdas: [...tabla('A1', [['Dato'], ['Ana'], [25], [null], ['(espacio)'], ['#N/D'], ['Sí']]), {ref: 'B2', valor: 'CONTARA = ?', desde: 0, ...AMARILLO}, {ref: 'B3', valor: 'CONTAR = ?', desde: 0, ...AMARILLO}]}),
    '17': resumen(['CONTARA cuenta todo lo que no está vacío', 'CONTARA − CONTARA = cuántos faltan', 'Ojo con los espacios · usa K:.K en Excel 365']),
    '18': canalYTienda('indigo'),
    '19': cierre('La función SI'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · CONTARA', fondo: 'indigo',
      escenas: {
        '01': gancho([{texto: 'VEO 2 NOMBRES', color: 'blanco', tamano: 120}, {texto: 'EXCEL DICE 3', color: 'amarillo', tamano: 150}, {texto: '¿QUIÉN MIENTE?', color: 'rojo', tamano: 130}], 'fluent-emoji:thinking-face'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Lista.xlsx', anchos: [400, 200], filas: 5,
            celdas: [...tablaV('A1', [['Nombre', ''], ['Ana', null], [null, null], ['Luis', null]]), {ref: 'A3', valor: '␣', hasta: 'suprimir', color: '#BBBBBB'},
              {ref: 'A5', valor: 'CONTARA', negrita: true}, {ref: 'B5', valor: 3, hasta: 'dos', alinear: 'right', ...ROJO}, {ref: 'B5', valor: 2, desde: 'dos', alinear: 'right', ...VERDE}],
            fx: '=CONTARA(A2:A4)',
            resaltes: [{rango: 'A3', desde: 'espacio', hasta: 'suprimir', color: '#E5197F'}],
            notas: [{texto: '¡Tiene un ESPACIO!', desde: 'espacio', hasta: 'comillas'}, {texto: 'Comillas vacías: igual', desde: 'comillas', hasta: 'suprimir'}, {texto: 'Suprimir ⌫ y listo', desde: 'suprimir'}]},
        ]),
        '03': ctaV('turquesa'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · CONTARA', fondo: 'turquesa',
      escenas: {
        '01': gancho([{texto: '12 PERSONAS', color: 'blanco', tamano: 140}, {texto: '9 TAREAS', color: 'amarillo', tamano: 150}, {texto: '¿CUÁNTAS FALTAN?', color: 'blanco', tamano: 110}], 'fluent-emoji:memo'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'CONTARA', items: [{texto: 'Nombres: 12', desde: 'doce', icono: 'fluent-emoji:person-standing'}, {texto: 'Tareas entregadas: 9', desde: 'nueve', icono: 'fluent-emoji:check-mark-button'}]},
          {en: 'resta', tipo: 'formula', titulo: 'La resta', formula: '=CONTARA(A2:A16)-CONTARA(B2:B16)', partes: [{texto: 'CONTARA(A2:A16)', nota: 'Nombres: 12', desde: 'resta'}, {texto: 'CONTARA(B2:B16)', nota: 'Tareas: 9', desde: 'resta+0.5'}]},
          {en: 'tres', tipo: 'cifra', valor: 'FALTAN 3', texto: 'y baja sola cada vez que alguien entrega', color: 'amarillo'},
          {en: 'rojo', tipo: 'hoja', archivo: 'Curso.xlsx', anchos: [330, 230], filas: 5,
            celdas: [...tablaV('A1', [['Nombre', 'Tarea'], ['Ana', 'Sí'], ['Luis', 'Sí'], ['Marta', null], ['Pedro', 'Sí']]), {ref: 'A4', valor: 'Marta', desde: 'rojo', ...ROJO}],
            notas: [{texto: 'Formato condicional 🔴', desde: 'rojo'}]},
        ]),
        '03': ctaV('indigo'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿QUIÉN', color: 'blanco', tamano: 140}, {texto: 'NO ENTREGÓ?', color: 'amarillo', tamano: 150}, {texto: 'CONTARA', color: 'turquesa', tamano: 120}],
    fondo: 'turquesa',
    apoyoA: 'der',
    pildora: 'en Excel',
    insignia: '4 de 10',
    sticker: 'FALTAN 3 ⏳',
    marco: '#1A3BAF',
    formula: '=CONTARA(K3:K17)',
    filas: [['Nombre', 'Tarea'], ['Ana', 'Sí'], ['Marta', ''], ['Pedro', 'Sí']],
    resaltarFila: 2,
  },
};
