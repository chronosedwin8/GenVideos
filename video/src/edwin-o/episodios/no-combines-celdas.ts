import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/no-combines-celdas/manifest.json';
import m1 from '../../../public/edwin-o/no-combines-celdas/short-1/manifest.json';
import m2 from '../../../public/edwin-o/no-combines-celdas/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas en Excel 365 real (COM): canales/edwin-o/episodios/no-combines-celdas/codigo/resultados_com.txt */
const INF = {archivo: 'Ventas_zona.xlsx', hoja: 'Informe', columnas: 5, anchos: {A: 220, B: 200, C: 160, D: 60, E: 300}, filas: 8};
const DATOS = [['Ana', 300], ['Luis', 450], ['Marta', 150], ['Pedro', 500], ['Sofía', 200], ['Juan', 350]];
const combinada = (extra: object[] = []) => [
  ...tabla('A1', [['Zona', 'Vendedor', 'Ventas']]),
  {ref: 'A2', valor: 'Norte', desde: 0, alinear: 'center' as const, ...AMARILLO}, {ref: 'A5', valor: 'Sur', desde: 0, alinear: 'center' as const, ...AMARILLO},
  ...DATOS.flatMap(([v, m], i) => [{ref: `B${i + 2}`, valor: v, desde: 0}, {ref: `C${i + 2}`, valor: m, desde: 0, alinear: 'right' as const}]),
  ...extra,
];
const separada = (extra: object[] = []) => [
  ...tabla('A1', [['Zona', 'Vendedor', 'Ventas'], ...DATOS.map(([v, m], i) => [i < 3 ? 'Norte' : 'Sur', v, m])], {derecha: [2]}),
  ...extra,
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'no-combines-celdas',
  id: 'EdwinO-NoCombines',
  manifest: manifest as Manifest,
  fondoBase: 'verde',
  escenas: {
    '01': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INF, celdas: combinada(), resaltes: [{rango: 'A2:A4', desde: 0, color: '#FFE500'}, {rango: 'A5:A7', desde: 0, color: '#FFE500'}]}},
        {en: 'hasta', tipo: 'titulo', lineas: [{texto: '¡NO COMBINES', color: 'blanco', tamano: 170}, {texto: 'CELDAS!', color: 'amarillo', tamano: 220}]},
        {en: 'alternativa', capa: true, tipo: 'pildora', texto: '🧪 Pruebas reales · y la alternativa que se ve igual', abajo: true},
      ],
    },
    '02': presentacion(10, {titulo: 'Quédate hasta el final', texto: 'Cómo deshacer en segundos una tabla llena de celdas combinadas.', icono: 'fluent-emoji:scissors'}),
    '03': {
      fondo: 'azul',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:glasses', titulo: 'Guía de accesibilidad de Microsoft', texto: 'Recomienda evitar las celdas combinadas en las tablas de Excel.', color: 'azul'},
        {en: 'lectores', tipo: 'tarjeta', icono: 'fluent-emoji:speaker-high-volume', titulo: 'Lectores de pantalla', texto: 'Cuentan las celdas para ubicarse; una combinada los confunde.', color: 'magenta'},
        {en: 'comprobador', capa: true, tipo: 'pildora', texto: 'Revisar › Comprobar accesibilidad las marca como problema', abajo: true},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'En 2027, todas necesitan una fila = un registro', items: [
          {icono: 'fluent-emoji:bar-chart', texto: 'Tablas dinámicas', desde: 'dinamicas'},
          {icono: 'fluent-emoji:gear', texto: 'Power Query', desde: 'query'},
          {icono: 'fluent-emoji:robot', texto: 'Inteligencia artificial', desde: 'inteligencia'},
        ]},
        {en: 'rompe', capa: true, tipo: 'pildora', texto: '💥 La combinada deja el dato en una fila y las demás vacías', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Un informe por zona'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INF, celdas: combinada()}},
        {en: 'jefe', tipo: 'foto', src: 'img:equipo-oficina', titulo: 'El jefe pregunta', texto: '«¿Cuánto vendió Norte? Ordénamelo de mayor a menor.»', lado: 'der'},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Las reglas', izq: {titulo: 'Con celdas combinadas', icono: 'fluent-emoji:link', items: [{texto: 'Sumar · ordenar · filtrar', desde: 'pruebas', icono: '?'}]},
          der: {titulo: 'Sin combinar', icono: 'fluent-emoji:card-index-dividers', desde: 'sin', items: [{texto: 'Sumar · ordenar · filtrar', desde: 'pruebas', icono: '?'}]}},
      ],
    },
    '07': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'Sumar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INF, celdas: separada([{ref: 'E1', valor: 'Norte', desde: 0, negrita: true}, {ref: 'E2', valor: 900, desde: 'novecientos', alinear: 'right', ...VERDE}]),
          fx: '=SUMAR.SI(A2:A7;"Norte";C2:C7)', seleccion: [{celda: 'E2', desde: 0}]}, hasta: 'combinadas'},
        {en: 'combinadas', tipo: 'hoja', hoja: {...INF, celdas: combinada([{ref: 'E1', valor: 'Norte', desde: 0, negrita: true}, {ref: 'E2', valor: 300, desde: 'trescientos#2', alinear: 'right', ...ROJO}]),
          fx: '=SUMAR.SI(A2:A7;"Norte";C2:C7)', seleccion: [{celda: 'E2', desde: 0}], globos: [{a: 'E2', texto: 'Solo cuenta a Ana', desde: 'ana#2'}]}},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INF, celdas: combinada(), resaltes: [{rango: 'A2', desde: 'dice', color: '#1E9E4A'}, {rango: 'A3:A4', desde: 'vacias', color: '#E5197F'}],
          globos: [{a: 'A2', texto: 'A2 = "Norte"', desde: 'dice'}, {a: 'A3', texto: 'A3 y A4 = vacías', desde: 'vacias'}], zoom: [{a: 'A3', desde: 'dice', escala: 1.6}]}},
        {en: 'peor', capa: true, tipo: 'pildora', texto: '🤫 Y no aparece ningún error', abajo: true},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'Ordenar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INF, celdas: combinada(), pestanaActiva: [{nombre: 'Datos', desde: 'ordenar'}], botones: ['Ordenar de mayor a menor', 'Filtro', 'Quitar duplicados', 'Texto en columnas']}},
        {en: 'muestra', tipo: 'tarjeta', icono: 'fluent-emoji:no-entry', titulo: 'Microsoft Excel', texto: '«Para ello, es necesario que todas las celdas combinadas tengan el mismo tamaño.»', color: 'rojo', sfx: 'sfx:error'},
      ],
    },
    '10': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'Filtrar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INF, filas: 4, celdas: [...tabla('A1', [['Zona ▼', 'Vendedor', 'Ventas']]), {ref: 'A2', valor: 'Norte', desde: 0, ...AMARILLO}, {ref: 'B2', valor: 'Ana', desde: 0}, {ref: 'C2', valor: 300, desde: 0, alinear: 'right'}],
          globos: [{a: 'B2', texto: '¿Y Luis y Marta?', desde: 'desaparecen'}]}},
        {en: 'prisa', capa: true, tipo: 'pildora', texto: 'Parece que Norte tiene un solo vendedor', abajo: true},
      ],
    },
    '11': {
      paso: {n: 'EXTRA', prefijo: '🧪', texto: 'La tabla dinámica'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas_zona.xlsx', hoja: 'Dinámica', columnas: 2, anchos: {A: 300, B: 220}, filas: 6,
          celdas: tabla('A1', [['Zona', 'Total'], ['Norte', 300], ['Sur', 500], ['(en blanco)', 1150], ['Total general', 1950]], {derecha: [1], estilo: (f) => (f === 3 ? ROJO : undefined)}),
          globos: [{a: 'B4', texto: '4 de 6 ventas en una zona que no existe', desde: 'cuatro'}]}},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'errores', titulo: 'Y los problemas siguen', items: [
          {mal: 'CONTAR.SI Norte = 1', bien: 'Son 3 vendedores', desde: 'contar'},
          {mal: 'Pegar sobre parte de la combinada', bien: 'Error: «el área de copiar y el área de pegado no tienen el mismo tamaño»', desde: 'pegar'},
        ]},
      ],
    },
    '13': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'El resultado', izq: {titulo: 'Combinadas: 0 de 3', icono: 'fluent-emoji:cross-mark', items: [{texto: 'Suma equivocada', desde: 'suma'}, {texto: 'Orden bloqueado', desde: 'orden'}, {texto: 'Filtro que esconde', desde: 'filtro'}, {texto: 'Zona «en blanco»', desde: 'inventa'}]},
          der: {titulo: 'Sin combinar: 3 de 3', icono: 'fluent-emoji:check-mark-button', desde: 'sin', items: [{texto: 'Todo bien al primer intento', desde: 'intento'}]}},
      ],
    },
    '14': {
      paso: {n: 'ALTERNATIVA', prefijo: '✅', texto: 'Centrar en la selección'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Formato de celdas (Ctrl+1) › Alineación', items: [
          {texto: 'Horizontal: Centrar en la selección', desde: 'horizontal', icono: 'fluent-emoji:left-right-arrow'},
          {texto: 'Se ve igual que combinado', desde: 'igual', icono: 'fluent-emoji:eye'},
          {texto: 'Cada celda sigue siendo independiente', desde: 'independiente', icono: 'fluent-emoji:check-mark-button'},
        ]},
        {en: 'atajo', tipo: 'teclas', teclas: ['Ctrl', '1'], texto: 'Abre Formato de celdas'},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INF, celdas: separada(), resaltes: [{rango: 'A2:A7', desde: 'norte', color: '#1E9E4A'}]}},
        {en: 'molesta', tipo: 'tarjeta', icono: 'fluent-emoji:bar-chart', titulo: '¿Te molesta lo repetido?', texto: 'Para el informe impreso, una tabla dinámica agrupa sin romper los datos.', color: 'azul'},
      ],
    },
    '16': {
      paso: {n: 'TRUCO', prefijo: '💡', texto: 'Descombinar en segundos'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Paso a paso', items: [
          {texto: 'Desactiva Combinar y centrar', desde: 'desactiva', icono: 'fluent-emoji:scissors'},
          {texto: 'Buscar y seleccionar › Ir a especial › Celdas en blanco', desde: 'especial', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
          {texto: 'Escribe =A2 y presiona Ctrl+Enter', desde: 'enter', icono: 'fluent-emoji:keyboard'},
          {texto: 'Copia y pega como valores', desde: 'valores', icono: 'fluent-emoji:clipboard'},
        ]},
        {en: 'listo', capa: true, tipo: 'pildora', texto: '✅ SUMAR.SI vuelve a dar 900', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: '¿Cuándo sí se puede combinar?', izq: {titulo: 'Sí', icono: 'fluent-emoji:check-mark-button', items: [{texto: 'Título de un formulario impreso', desde: 'formulario', icono: '✓'}, {texto: 'Encabezado de una factura', desde: 'factura', icono: '✓'}]},
          der: {titulo: 'No', icono: 'fluent-emoji:cross-mark', desde: 'pregunta', items: [{texto: 'Celdas que alguien va a sumar, ordenar o filtrar', desde: 'sumar', icono: '✗'}]}},
      ],
    },
    '18': aporte('Lo primero que busco', 'Celdas combinadas en los datos: casi siempre explican por qué una suma o un filtro no cuadran.'),
    '19': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'En títulos, sí.', color: 'blanco', tamano: 130}, {texto: 'EN DATOS, NUNCA', color: 'amarillo', tamano: 160}]},
        {...veredicto([{texto: 'Un dato en cada fila', desde: 'dato'}, {texto: 'Centrar en la selección', desde: 'centrar'}],
          [{texto: 'Combinar celdas en tablas de datos', desde: 'combinar#2'}], 'dejar'), en: 'valiendo'},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Descombina y rellena una columna con 3 zonas en menos de un minuto.', color: 'magenta'},
        {en: 'prueba', capa: true, tipo: 'pildora', texto: 'Después: suma, ordena y filtra', abajo: true},
      ],
    },
    '21': debate('¿Tienes archivos llenos de celdas combinadas?'),
    '22': canalYTienda('oscuro'),
    '23': cierre('¿Las tablas dinámicas siguen siendo necesarias?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'verde',
      escenas: {
        '01': gancho([{texto: '900 → 300', color: 'amarillo', tamano: 200}, {texto: 'por combinar', color: 'blanco', tamano: 120}, {texto: 'CELDAS', color: 'blanco', tamano: 150}], 'fluent-emoji:link'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Ventas.xlsx', anchos: [280, 300, 250], filas: 5,
            celdas: [...tablaV('A1', [['Zona', 'Vendedor', 'Ventas'], [null, 'Ana', 300], [null, 'Luis', 450], [null, 'Marta', 150]], {derecha: [2]}), {ref: 'A2', valor: 'Norte', ...AMARILLO}],
            fx: '=SUMAR.SI(A2:A4;"Norte";C2:C4)',
            notas: [{texto: 'A3 y A4 quedan VACÍAS', desde: 'vacias', color: '#B3261E'}, {texto: 'Resultado: 300 (real 900)', desde: 'cuenta', color: '#B3261E'}, {texto: 'Escribe el dato en cada fila ✓', desde: 'regla', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('oscuro'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'oscuro',
      escenas: {
        '01': gancho([{texto: 'SE VE', color: 'blanco', tamano: 150}, {texto: 'COMBINADO…', color: 'amarillo', tamano: 150}, {texto: 'Y NO LO ESTÁ', color: 'blanco', tamano: 130}], 'fluent-emoji:sparkles'),
        '02': escenaV([
          {en: 0, tipo: 'teclas', teclas: ['Ctrl', '1'], texto: 'Formato de celdas'},
          {en: 'alineacion', tipo: 'lista', titulo: 'Alineación › Horizontal', items: [{texto: 'Centrar en la selección', desde: 'centrar', icono: 'fluent-emoji:left-right-arrow'}]},
          {en: 'independiente', tipo: 'gancho', lineas: [{texto: 'ORDENA, FILTRA', color: 'blanco', tamano: 130}, {texto: 'SIN ERRORES', color: 'amarillo', tamano: 160}], icono: 'fluent-emoji:check-mark-button'},
        ]),
        '03': ctaV('verde'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¡NO', color: 'rojo', tamano: 170}, {texto: 'COMBINES', color: 'blanco', tamano: 150}, {texto: 'CELDAS!', color: 'amarillo', tamano: 170}],
    fondo: 'verde',
    apoyoA: 'der',
    insignia: '0 DE 3 PRUEBAS',
    sticker: '900 → 300 😱',
    marco: '#B3261E',
    filas: [['Zona', 'Vendedor', 'Ventas'], ['Norte', 'Ana', 300], ['', 'Luis', 450], ['', 'Marta', 150]],
    resaltarFila: 2,
  },
};
