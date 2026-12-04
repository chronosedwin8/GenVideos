import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/buscarv-vs-buscarx/manifest.json';
import m1 from '../../../public/edwin-o/buscarv-vs-buscarx/short-1/manifest.json';
import m2 from '../../../public/edwin-o/buscarv-vs-buscarx/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas en Excel 365 real (COM): canales/edwin-o/episodios/buscarv-vs-buscarx/codigo/resultados_com.txt */
const PROD = [['Código', 'Producto', 'Precio'], ['P-101', 'Cable', 12], ['P-205', 'Motor', 450], ['P-150', 'Tornillo', 1], ['P-310', 'Batería', 80]];
const H = {archivo: 'Productos.xlsx', hoja: 'Lista', columnas: 7, anchos: {A: 150, B: 190, C: 150, D: 40, E: 40, F: 150, G: 200}, filas: 6};
const base = (extra: object[] = []) => [...tabla('A1', PROD, {derecha: [2]}), {ref: 'F1', valor: 'P-205', desde: 0, ...AMARILLO}, ...extra];
const insertada = (extra: object[] = []) => [
  ...tabla('A1', [['Código', 'Categoría', 'Producto', 'Precio'], ['P-101', 'Eléctrico', 'Cable', 12], ['P-205', 'Eléctrico', 'Motor', 450], ['P-150', 'Ferretería', 'Tornillo', 1], ['P-310', 'Eléctrico', 'Batería', 80]], {derecha: [3]}),
  {ref: 'G1', valor: 'P-205', desde: 0, ...AMARILLO}, ...extra,
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'buscarv-vs-buscarx',
  id: 'EdwinO-BuscarVvsX',
  manifest: manifest as Manifest,
  fondoBase: 'turquesa',
  escenas: {
    '01': {
      fondo: 'morado',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, columnas: 8, anchos: {...H.anchos, H: 200}, celdas: insertada([{ref: 'H1', valor: 'Motor', desde: 'nombre', ...ROJO}]), fx: '=BUSCARV(G1;A:D;3;FALSO)', seleccion: [{celda: 'H1', desde: 0}],
          globos: [{a: 'H1', texto: '¿«Motor»? ¡Debía ser 450!', desde: 'nombre'}]}},
        {en: 'frente', tipo: 'titulo', lineas: [{texto: '¡ADIÓS', color: 'blanco', tamano: 180}, {texto: 'BUSCARV!', color: 'amarillo', tamano: 220}], sub: '5 pruebas frente a BUSCARX'},
      ],
    },
    '02': presentacion(13, {titulo: 'Quédate hasta el final', texto: 'BUSCARX ahora busca con patrones (expresiones regulares).', icono: 'fluent-emoji:magnifying-glass-tilted-right'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'Dos generaciones de búsqueda', items: [
          {fecha: 'Siempre', texto: 'BUSCARV, desde las primeras versiones', desde: 'buscar', icono: 'fluent-emoji:old-key'},
          {fecha: 'Microsoft 365', texto: 'Llega BUSCARX', desde: 'llego', icono: 'fluent-emoji:key'},
          {fecha: 'Ago 2024', texto: 'BUSCARX con expresiones regulares', desde: 'agosto', icono: 'fluent-emoji:sparkles'},
        ]},
        {en: 'millones', capa: true, tipo: 'pildora', texto: 'Millones de archivos siguen usando BUSCARV', abajo: true},
      ],
    },
    '04': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Una lista de productos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: base()}},
        {en: 'factura', tipo: 'foto', src: 'img:portapapeles', titulo: 'Facturas, inventarios, cotizaciones', lado: 'der'},
      ],
    },
    '05': {
      bloques: [{en: 0, tipo: 'lista', titulo: '5 pruebas en Excel real', items: [
        {texto: 'La búsqueda básica', desde: 'basica', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
        {texto: 'Olvidar el último argumento', desde: 'olvidar', icono: 'fluent-emoji:thinking-face'},
        {texto: 'Insertar una columna', desde: 'insertar', icono: 'fluent-emoji:plus'},
        {texto: 'Buscar hacia la izquierda', desde: 'izquierda', icono: 'fluent-emoji:left-arrow'},
        {texto: 'Un código que no existe', desde: 'existe', icono: 'fluent-emoji:cross-mark'},
      ]}],
    },
    '06': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'La búsqueda básica'},
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: '=BUSCARV(F1;A:C;3;FALSO)', icono: 'fluent-emoji:old-key', items: [{texto: '450', desde: 'cuatrocientos', icono: '✓'}]},
          der: {titulo: '=BUSCARX(F1;A:A;C:C)', icono: 'fluent-emoji:key', desde: 'equis', items: [{texto: '450', desde: 'cuatrocientos#2'}]}},
        {en: 'empate', capa: true, tipo: 'pildora', texto: 'Empate · BUSCARX sin contar columnas ni escribir FALSO', abajo: true},
      ],
    },
    '07': {
      fondo: 'morado',
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'Olvidar el FALSO'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: base([{ref: 'G1', valor: 1, desde: 'devuelve', alinear: 'right', ...ROJO}]), fx: '=BUSCARV(F1;A:C;3)', seleccion: [{celda: 'G1', desde: 0}],
          resaltes: [{rango: 'C4', desde: 'tornillo', color: '#E5197F'}], globos: [{a: 'G1', texto: '¡El precio del tornillo!', desde: 'tornillo'}]}},
        {en: 'aproximada', capa: true, tipo: 'pildora', texto: 'Sin FALSO = coincidencia aproximada (exige lista ordenada)', abajo: true},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'Insertar una columna'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, columnas: 8, anchos: {...H.anchos, H: 200}, celdas: insertada([{ref: 'H1', valor: 'Motor', desde: 'motor', ...ROJO}, {ref: 'H2', valor: 450, desde: 'sola', alinear: 'right', ...VERDE}]),
          resaltes: [{rango: 'B1:B5', desde: 'inserta', color: '#FFE500'}],
          globos: [{a: 'H1', texto: 'BUSCARV(…;3;…) → Motor', desde: 'motor'}, {a: 'H2', texto: 'BUSCARX → 450 ✓', desde: 'sola'}]}},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'BUSCARV', formula: '=BUSCARV(G1;A:D;3;FALSO)', partes: [{texto: '3', nota: 'Un número fijo: Excel no sabe que era «precio»', desde: 'fijo'}]},
        {en: 'directamente', tipo: 'formula', titulo: 'BUSCARX', formula: '=BUSCARX(G1;A:A;D:D)', partes: [{texto: 'D:D', nota: 'La columna de precios: se mueve con ella', desde: 'mueve'}]},
      ],
    },
    '10': {
      paso: {n: 4, prefijo: 'PRUEBA', texto: 'Hacia la izquierda'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, columnas: 8, anchos: {...H.anchos, H: 200}, celdas: insertada([{ref: 'G3', valor: 'Batería', desde: 0, ...AMARILLO}, {ref: 'H3', valor: 'P-310', desde: 'trescientos', ...VERDE}]),
          fx: '=BUSCARX("Batería";C:C;A:A)', seleccion: [{celda: 'H3', desde: 0}], resaltes: [{rango: 'A5', desde: 'codigos', color: '#1E9E4A'}]}},
        {en: 'puede', capa: true, tipo: 'pildora', texto: '✗ BUSCARV solo busca en la primera columna y devuelve hacia la derecha', abajo: true, tamano: 42},
      ],
    },
    '11': {
      paso: {n: 5, prefijo: 'PRUEBA', texto: 'El código que no existe'},
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'BUSCARV', icono: 'fluent-emoji:old-key', items: [{texto: '#N/D (y a envolverlo en SI.ERROR)', desde: 'error'}]},
          der: {titulo: 'BUSCARX', icono: 'fluent-emoji:key', desde: 'propio', items: [{texto: '=BUSCARX("P-999";A:A;D:D;"No existe")', desde: 'escribo'}]}},
      ],
    },
    '12': {
      paso: {n: 'BONUS', prefijo: '🎁', texto: 'Buscar con patrones'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Modo de búsqueda 3 = expresiones regulares', formula: '=BUSCARX("P-3\\d\\d";A2:A5;C2:C5;"No existe";3)', partes: [
          {texto: '\\d\\d', nota: 'Dos dígitos cualesquiera', desde: 'digitos'},
          {texto: '3)', nota: 'Modo regex', desde: 'modo'},
        ]},
        {en: 'encontro', capa: true, tipo: 'pildora', texto: '✅ Encontró P-310 → 80', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '13': {
      paso: {n: 'BONUS 2', prefijo: '🎁', texto: 'Varias columnas a la vez'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', PROD, {derecha: [2]}), {ref: 'F1', valor: 'Motor', desde: 'derrama', ...VERDE}, {ref: 'G1', valor: 450, desde: 'derrama', alinear: 'right', ...VERDE}],
          fx: '=BUSCARX("P-205";A2:A5;B2:C5)', seleccion: [{celda: 'F1', desde: 0}], globos: [{a: 'G1', texto: 'Una fórmula, dos columnas', desde: 'derrama'}]}},
      ],
    },
    '14': {
      paso: {n: 'BONUS 3', prefijo: '🎁', texto: 'El último precio'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Historial.xlsx', hoja: 'Precios', columnas: 4, anchos: {A: 220, B: 200, C: 200, D: 300}, filas: 5,
          celdas: [...tabla('A1', [['Mes', 'Producto', 'Precio'], ['enero', 'Motor', 430], ['febrero', 'Motor', 440], ['marzo', 'Motor', 450]], {derecha: [2]}),
            {ref: 'D1', valor: 'BUSCARV: 430', desde: 'primero', ...ROJO}, {ref: 'D2', valor: 'BUSCARX (-1): 450', desde: 'reciente', ...VERDE}]}},
        {en: 'menos', tipo: 'formula', titulo: 'De abajo hacia arriba', formula: '=BUSCARX("Motor";B2:B4;C2:C4;;0;-1)', partes: [{texto: '-1', nota: 'Busca desde el final', desde: 'menos'}]},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Comodines (* y ?)', izq: {titulo: 'BUSCARV', icono: 'fluent-emoji:old-key', items: [{texto: '"*ater*" → 80 (siempre)', desde: 'siempre', icono: '✓'}]},
          der: {titulo: 'BUSCARX', icono: 'fluent-emoji:key', desde: 'pedirselo', items: [{texto: '"*ater*" con modo 2 → 80', desde: 'dos'}]}},
        {en: 'directo', capa: true, tipo: 'pildora', texto: 'La única prueba donde BUSCARV es más directo', abajo: true},
      ],
    },
    '16': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'errores', titulo: 'El resultado', items: [
          {mal: 'Sin FALSO → dato equivocado', bien: 'BUSCARX: exacta por defecto', desde: 'olvido'},
          {mal: 'Columna insertada → dato equivocado', bien: 'BUSCARX: se ajusta sola', desde: 'insertar'},
          {mal: 'No busca a la izquierda', bien: 'BUSCARX: en cualquier dirección', desde: 'izquierda'},
        ]},
        {en: 'cinco', capa: true, tipo: 'pildora', texto: '🏆 BUSCARX: 5 de 5, con fórmulas más cortas', abajo: true},
      ],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:warning', titulo: 'Compatibilidad', texto: 'BUSCARX no existe en Excel 2019 o anterior: allí verían #¿NOMBRE?', color: 'magenta'},
        {en: 'compatible', capa: true, tipo: 'pildora', texto: 'Para esos archivos: BUSCARV… siempre con FALSO', abajo: true},
      ],
    },
    '18': aporte('Lo que más veo en los archivos', 'BUSCARV sin el FALSO: casi siempre es la causa de un precio o un nombre que no cuadra.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Entender exacta vs. aproximada', desde: 'diferencia'}, {texto: 'Saber leer BUSCARV en archivos viejos', desde: 'leer'}],
          [{texto: 'BUSCARV con número de columna fijo', desde: 'numero'}], 'dejar'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Busca un BUSCARV sin FALSO en tus archivos y cámbialo por BUSCARX.', color: 'magenta'}],
    },
    '21': debate('¿BUSCARV o BUSCARX?'),
    '22': canalYTienda('morado'),
    '23': cierre('Los duplicados que arruinan tus informes'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'morado',
      escenas: {
        '01': gancho([{texto: 'BUSCARV', color: 'amarillo', tamano: 190}, {texto: 'TE MINTIÓ', color: 'blanco', tamano: 170}], 'fluent-emoji:old-key'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Productos.xlsx', anchos: [210, 230, 200, 190], filas: 4,
            celdas: tablaV('A1', [['Código', 'Categoría', 'Producto', 'Precio'], ['P-205', 'Eléctrico', 'Motor', 450]], {derecha: [3]}),
            notas: [{texto: 'Insertaron «Categoría»', desde: 'insertar'}, {texto: 'BUSCARV(…;3;…) → Motor ✗', desde: 'motor', color: '#B3261E'}, {texto: 'BUSCARX(…;D:D) → 450 ✓', desde: 'equis', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('turquesa'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'turquesa',
      escenas: {
        '01': gancho([{texto: 'EL ÚLTIMO', color: 'blanco', tamano: 170}, {texto: 'PRECIO', color: 'amarillo', tamano: 200}], 'fluent-emoji:key'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Precio del motor', items: [{texto: 'Enero: 430', desde: 'enero', icono: 'fluent-emoji:calendar'}, {texto: 'Febrero: 440', desde: 'febrero', icono: 'fluent-emoji:calendar'}, {texto: 'Marzo: 450', desde: 'marzo', icono: 'fluent-emoji:calendar'}]},
          {en: 'menos', tipo: 'formula', titulo: 'De abajo hacia arriba', formula: '=BUSCARX("Motor";B2:B4;C2:C4;;0;-1)', partes: [{texto: '-1', nota: '→ 450, el actual', desde: 'menos', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('morado'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¡ADIÓS', color: 'blanco', tamano: 160}, {texto: 'BUSCARV!', color: 'amarillo', tamano: 190}],
    fondo: 'turquesa',
    apoyoA: 'izq',
    insignia: '5 PRUEBAS REALES',
    sticker: '«Motor» ≠ 450',
    marco: '#7C3AED',
    formula: '=BUSCARV(G1;A:D;3;FALSO)',
    filas: [['Código', 'Categoría', 'Producto'], ['P-205', 'Eléctrico', 'Motor']],
    resaltarFila: 1,
  },
};
