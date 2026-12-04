import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-buscarx/manifest.json';
import m1 from '../../../public/edwin-o/funcion-buscarx/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-buscarx/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, ENC, escenaV, gancho, presentacion, resumen, ROJO, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-buscarx/ficha.md (catálogo A2:D7) */
const CAT: [string, string, number, number][] = [['P-101', 'Laptop', 1200, 8], ['P-102', 'Mouse', 35, 120], ['P-103', 'Monitor', 310, 25], ['P-104', 'Teclado', 60, 64], ['P-105', 'Audífonos', 85, 40]];
const HOJA = {archivo: 'Catálogo.xlsx', hoja: 'Productos', columnas: 13, anchos: {A: 130, B: 170, C: 110, D: 90, E: 30, F: 150, G: 170, H: 110, I: 130, J: 30, K: 160, L: 120, M: 100}};
const catalogo = () => tabla('A2', [['Código', 'Producto', 'Precio', 'Stock'], ...CAT], {derecha: [2, 3]});
const buscado = (fila: number, valor: string | number, d: string | number = 0) => ({ref: `F${fila}`, valor, desde: d, ...AMARILLO});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-buscarx',
  id: 'EdwinO-BuscarX',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...catalogo(), {ref: 'F2', valor: 'P-103', desde: 'codigo', ...AMARILLO},
          {ref: 'K1', valor: 'Producto', desde: 0, ...ENC}, {ref: 'L1', valor: 'Precio', desde: 0, ...ENC}, {ref: 'M1', valor: 'Stock', desde: 0, ...ENC},
          {ref: 'K2', valor: 'Monitor', desde: 'trae', ...VERDE}, {ref: 'L2', valor: 310, desde: 'precio', alinear: der, ...VERDE}, {ref: 'M2', valor: 25, desde: 'unidades', alinear: der, ...VERDE}],
          globos: [{a: 'L2', texto: 'Solo, al escribir el código ✨', desde: 'unidades+0.3'}]}},
        {en: 'equis', tipo: 'titulo', lineas: [{texto: 'BUSCARX', color: 'amarillo', tamano: 250}], sub: 'La heredera de BUSCARV'},
      ],
    },
    '02': presentacion(8, 'BUSCARX', {titulo: 'Quédate hasta el final', texto: 'Una tabla de descuentos por cantidad con una sola fórmula.', icono: 'fluent-emoji:label'}),
    '03': {
      fondo: 'morado',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:magnifying-glass-tilted-left', titulo: 'Microsoft 365: modo 3', texto: 'BUSCARX ahora entiende expresiones regulares: busca patrones, no solo códigos exactos.', fuente: 'Microsoft 365 Insider Blog', color: 'azul'},
        {en: 'patron', tipo: 'formula', titulo: 'Un patrón', formula: 'P-10[45]', partes: [{texto: '[45]', nota: 'Termina en 4 o en 5', desde: 'ejemplo'}]},
        {en: 'basico', tipo: 'titulo', lineas: [{texto: 'Pero primero:', color: 'blanco', tamano: 120}, {texto: 'LO BÁSICO', color: 'amarillo', tamano: 220}]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:magnifying-glass-tilted-left', titulo: 'BUSCARX', texto: 'Busca un valor en una columna y te devuelve el dato de la misma fila en otra columna.', color: 'azul'},
        {en: 'telefono', tipo: 'lista', titulo: 'Como en tu agenda', items: [{texto: 'Buscas el nombre…', desde: 'nombre', icono: 'fluent-emoji:person-standing'}, {texto: '…y encuentras su teléfono', desde: 'telefono', icono: 'fluent-emoji:mobile-phone'}]},
        {en: 'diferencia', tipo: 'comparar', izq: {titulo: 'BUSCARV', icono: 'fluent-emoji:snail', items: [{texto: 'Cuenta columnas', desde: 'contar'}, {texto: 'Solo a la derecha', desde: 'direccion'}]},
          der: {titulo: 'BUSCARX', icono: 'fluent-emoji:rocket', desde: 'directamente', items: [{texto: 'Dónde buscar y qué devolver', desde: 'directamente'}, {texto: 'Cualquier dirección', desde: 'direccion'}, {texto: 'Columna nueva: sigue bien', desde: 'inserta'}]}},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=BUSCARX(valor_buscado;matriz_buscada;matriz_devuelta;[si_no_se_encuentra];[modo])', escribir: true, partes: [
          {texto: 'valor_buscado', nota: '1. Qué buscas', desde: 'primero'},
          {texto: 'matriz_buscada', nota: '2. Dónde lo buscas', desde: 'segundo'},
          {texto: 'matriz_devuelta', nota: '3. Qué devuelve', desde: 'tercero'},
          {texto: '[si_no_se_encuentra]', nota: '4. Si no lo encuentra (opcional)', desde: 'cuarta'},
          {texto: '[modo]', nota: '5. Modo de coincidencia (opcional)', desde: 'quinta'},
        ]},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'El precio de un producto'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:estantes-oficina', titulo: 'Un catálogo', texto: 'Código · producto · precio · stock', lado: 'izq'},
        {en: 'escribo', tipo: 'hoja', hoja: {...HOJA, celdas: [...catalogo(), {ref: 'F2', valor: 'P-103', desde: 'escribo', hasta: 'cambio+0.4', ...AMARILLO}, {ref: 'F2', valor: 'P-101', desde: 'cambio+0.4', ...AMARILLO},
          {ref: 'G2', valor: 310, desde: 'trescientos', hasta: 'cambio+0.6', alinear: der, ...VERDE}, {ref: 'G2', valor: 1200, desde: 'cambio+0.6', alinear: der, ...VERDE}],
          escritura: [{celda: 'G2', texto: '=BUSCARX(F2;A3:A7;C3:C7)', desde: 'igual', duracion: 3, enter: 'trescientos'}],
          resaltes: [{rango: 'A3:A7', desde: 'codigos', hasta: 'trescientos', color: '#3DD6C8'}, {rango: 'C3:C7', desde: 'precios', hasta: 'trescientos', color: '#E5197F'}],
          globos: [{a: 'G2', texto: 'Sin contar columnas ✅', desde: 'sin'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'Si el código no existe'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...catalogo(), buscado(3, 'P-999'), {ref: 'G3', valor: '#N/D', desde: 'devuelve', hasta: 'cuarto+1', ...ROJO}, {ref: 'G3', valor: 'No existe', desde: 'mensaje', ...AMARILLO}],
          escritura: [{celda: 'G3', texto: '=BUSCARX(F3;A3:A7;C3:C7;"No existe")', desde: 'cuarto', duracion: 2.4, enter: 'mensaje'}],
          globos: [{a: 'G3', texto: 'Mensaje claro 👍', desde: 'claro'}]}},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'Buscar a la izquierda'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...catalogo(), buscado(4, 'Teclado'), {ref: 'G4', valor: 'P-104', desde: 'resultado', ...VERDE}],
          escritura: [{celda: 'G4', texto: '=BUSCARX(F4;B3:B7;A3:A7)', desde: 'busco', duracion: 2.2, enter: 'resultado'}],
          resaltes: [{rango: 'B3:B7', desde: 'productos', color: '#3DD6C8'}, {rango: 'A3:A7', desde: 'codigos', color: '#E5197F'}],
          globos: [{a: 'A6', texto: '⬅ ¡A la izquierda!', desde: 'izquierda'}]}},
        {en: 'orden', capa: true, tipo: 'pildora', texto: 'Las columnas pueden estar en cualquier orden', abajo: true},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'Varias columnas de una vez'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...catalogo(), {ref: 'F2', valor: 'P-103', desde: 0, ...AMARILLO},
          {ref: 'K1', valor: 'Producto', desde: 0, ...ENC}, {ref: 'L1', valor: 'Precio', desde: 0, ...ENC}, {ref: 'M1', valor: 'Stock', desde: 0, ...ENC},
          {ref: 'K2', valor: 'Monitor', desde: 'desborda', ...VERDE}, {ref: 'L2', valor: 310, desde: 'desborda+0.2', alinear: der, ...VERDE}, {ref: 'M2', valor: 25, desde: 'desborda+0.4', alinear: der, ...VERDE}],
          escritura: [{celda: 'K2', texto: '=BUSCARX(F2;A3:A7;B3:D7)', desde: 'escribo', duracion: 2.2, enter: 'desborda'}],
          resaltes: [{rango: 'B3:D7', desde: 'tres', hasta: 'desborda', color: '#E5197F'}],
          globos: [{a: 'M2', texto: '1 fórmula, 3 datos', desde: 'datos'}]}},
        {en: 'desbordamiento', capa: true, tipo: 'pildora', texto: '#¡DESBORDAMIENTO!: borra lo que estorba al lado', abajo: true},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'Descuentos por cantidad'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...catalogo(), ...tabla('H2', [['Desde', 'Descuento'], [1, '0%'], [10, '5%'], [50, '10%'], [100, '15%']], {derecha: [0, 1]}),
          buscado(5, 37, 'compra'), {ref: 'G5', valor: '#N/D', desde: 'exacta', hasta: 'menos', ...ROJO}, {ref: 'G5', valor: '5%', desde: 'cae', alinear: der, ...VERDE}],
          escritura: [{celda: 'G5', texto: '=BUSCARX(F5;H3:H6;I3:I6;;-1)', desde: 'quinto', duracion: 2.6, enter: 'cae'}],
          resaltes: [{rango: 'H4:I4', desde: 'cae', color: '#1E9E4A'}],
          globos: [{a: 'G5', texto: '-1: el siguiente menor', desde: 'siguiente'}]}},
      ],
    },
    '11': {
      paso: {n: 6, prefijo: 'EJEMPLO', texto: 'El último precio'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Historial.xlsx', hoja: 'Precios', columnas: 5, anchos: {A: 200, B: 160, C: 160, D: 220, E: 160},
          celdas: [...tabla('A1', [['Código', 'Precio', 'Mes'], ['P-102', 35, 'Enero'], ['P-104', 60, 'Febrero'], ['P-102', 38, 'Marzo']], {derecha: [1]}),
            {ref: 'D1', valor: 'Buscar', desde: 0, ...ENC}, {ref: 'E1', valor: 'P-102', desde: 0, ...AMARILLO},
            {ref: 'D2', valor: 'Primero', desde: 'primero', negrita: true}, {ref: 'E2', valor: 35, desde: 'treinta', alinear: der, ...AMARILLO},
            {ref: 'D3', valor: 'Último', desde: 'sexto', negrita: true}, {ref: 'E3', valor: 38, desde: 'ocho', alinear: der, ...VERDE}],
          escritura: [{celda: 'E3', texto: '=BUSCARX(E1;A2:A4;B2:B4;;0;-1)', desde: 'sexto', duracion: 2.6, enter: 'ocho'}],
          resaltes: [{rango: 'A2', desde: 'primero', hasta: 'sexto', color: '#FFB300'}, {rango: 'A4', desde: 'abajo#2', color: '#1E9E4A'}],
          globos: [{a: 'E3', texto: 'De abajo hacia arriba ⬆️', desde: 'abajo#2'}]}},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Mayúsculas', color: 'blanco', tamano: 130}, {texto: 'O MINÚSCULAS?', color: 'amarillo', tamano: 190}]},
        {en: 'minuscula', tipo: 'hoja', hoja: {...HOJA, celdas: [...catalogo(), buscado(2, 'p-103'), {ref: 'G2', valor: 310, desde: 'trescientos', alinear: der, ...VERDE}],
          globos: [{a: 'G2', texto: 'p-103 = P-103 ✅', desde: 'trescientos'}]}},
        {en: 'espacios', capa: true, tipo: 'pildora', texto: '⚠️ Lo que sí afecta: espacios y números como texto', abajo: true},
      ],
    },
    '13': aporte('Mi software de matrículas', 'Escribir el documento de un estudiante y traer sus datos: la operación que más se repetía.', [
      {en: 'consulta', tipo: 'comparar', izq: {titulo: 'Base de datos', icono: 'fluent-emoji:laptop', items: [{texto: 'Una consulta', desde: 'consulta'}]},
        der: {titulo: 'Excel', icono: 'fluent-emoji:bar-chart', desde: 'excel', items: [{texto: 'BUSCARX', desde: 'excel'}]}},
    ], 'fluent-emoji:school'),
    '14': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'errores', titulo: '3 errores comunes', items: [
          {mal: 'Rangos de distinto tamaño', bien: '#¡VALOR!: usa rangos iguales', desde: 'uno'},
          {mal: 'Espacios o código como texto', bien: '#N/D aunque parezca igual', desde: 'dos'},
          {mal: '#¿NOMBRE?', bien: 'Tu Excel no tiene BUSCARX: 2021, 2024 o 365', desde: 'tres#2'},
        ]},
      ],
    },
    '15': {
      fondo: 'morado',
      paso: {n: 'PRO', prefijo: '💡', texto: 'Modo 3: patrones'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...catalogo(), buscado(6, 'P-10[45]', 'patron'), {ref: 'G6', valor: 'Teclado', desde: 'teclado', ...VERDE}],
          escritura: [{celda: 'G6', texto: '=BUSCARX(F6;A3:A7;B3:B7;;3)', desde: 'modo', duracion: 2.2, enter: 'teclado'}],
          resaltes: [{rango: 'A6:A7', desde: 'corchetes', color: '#E5197F'}],
          globos: [{a: 'F6', texto: '[45] = un 4 o un 5', desde: 'corchetes#2'}, {a: 'G6', texto: 'El primero que coincide', desde: 'teclado'}]}},
      ],
    },
    '16': resumen(['Qué buscar, dónde buscar y qué devolver', '4.º: mensaje · 5.º: -1 para tablas de rangos', 'Cualquier dirección · varias columnas a la vez']),
    '17': canalYTienda('morado'),
    '18': cierre('SI.ERROR'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · BUSCARX', fondo: 'morado',
      escenas: {
        '01': gancho([{texto: 'BUSCARV', color: 'blanco', tamano: 140}, {texto: 'NUNCA PUDO.', color: 'rojo', tamano: 140}, {texto: 'BUSCARX SÍ', color: 'amarillo', tamano: 170}], 'fluent-emoji:rocket'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Catálogo.xlsx', anchos: [250, 330], filas: 8,
            celdas: [...tablaV('A1', [['Código', 'Producto'], ...CAT.map(([c, p]) => [c, p])]), {ref: 'A8', valor: 'Teclado →', ...AMARILLO}, {ref: 'B8', valor: 'P-104', desde: 'resultado', ...VERDE}],
            fx: '=BUSCARX("Teclado";B2:B6;A2:A6)',
            resaltes: [{rango: 'B2:B6', desde: 'productos', hasta: 'codigos', color: '#3DD6C8'}, {rango: 'A2:A6', desde: 'codigos', hasta: 'resultado', color: '#E5197F'}, {rango: 'A5', desde: 'resultado', color: '#1E9E4A'}],
            notas: [{texto: '⬅ ¡Está a la izquierda!', desde: 'izquierda', hasta: 'productos'}, {texto: 'Sin contar columnas ✅', desde: 'sin'}]},
          {en: 'cuarto', tipo: 'formula', titulo: '4.º argumento', formula: '=BUSCARX(D2;B2:B6;A2:A6;"No existe")', partes: [{texto: '"No existe"', nota: 'El mensaje si no lo encuentra', desde: 'mensaje'}]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · BUSCARX', fondo: 'indigo',
      escenas: {
        '01': gancho([{texto: 'COMPRA 37', color: 'blanco', tamano: 160}, {texto: '¿QUÉ DESCUENTO', color: 'amarillo', tamano: 130}, {texto: 'LE TOCA?', color: 'amarillo', tamano: 150}], 'fluent-emoji:label'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Descuentos.xlsx', anchos: [280, 300], filas: 7,
            celdas: [...tablaV('A1', [['Desde', 'Descuento'], [1, '0%'], [10, '5%'], [50, '10%'], [100, '15%']], {derecha: [0, 1]}),
              {ref: 'A7', valor: 'Compra: 37', ...AMARILLO}, {ref: 'B7', valor: '#N/D', desde: 'exacta', hasta: 'menos', alinear: 'right', ...ROJO}, {ref: 'B7', valor: '5%', desde: 'cae', alinear: 'right', ...VERDE}],
            resaltes: [{rango: 'A3:B3', desde: 'cae', color: '#1E9E4A'}],
            notas: [{texto: '37 no está en la tabla', desde: 'tabla#2', hasta: 'menos'}, {texto: '-1 = el siguiente menor', desde: 'menos'}]},
          {en: 'menor', tipo: 'formula', titulo: 'Coincidencia aproximada', formula: '=BUSCARX(37;A2:A5;B2:B5;;-1)', partes: [{texto: '-1', nota: 'Si no está exacto: el siguiente menor', desde: 'menor'}]},
          {en: 'cae', tipo: 'cifra', valor: '5 %', texto: '37 cae en «desde 10»', color: 'verde'},
        ]),
        '03': ctaV('morado'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'ADIÓS', color: 'blanco', tamano: 140}, {texto: 'BUSCARV', color: 'rojo', tamano: 150}, {texto: 'HOLA BUSCARX', color: 'amarillo', tamano: 130}],
    fondo: 'morado',
    apoyoA: 'der',
    pildora: 'en Excel',
    insignia: '8 de 10',
    sticker: '⬅ ¡A la izquierda!',
    marco: '#FFE500',
    formula: '=BUSCARX(F2;A3:A7;C3:C7)',
    filas: [['Código', 'Producto', 'Precio'], ['P-103', 'Monitor', 310], ['P-104', 'Teclado', 60]],
    resaltarFila: 1,
  },
};
