import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-concat/manifest.json';
import m1 from '../../../public/edwin-o/funcion-concat/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-concat/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, escenaV, gancho, presentacion, reto, ROJO, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-concat/ficha.md (TEXTO usa la configuración regional de Edwin: miles «.», decimal «,», año «yyyy») */
const PERS: [string, string, number][] = [['Ana', 'Torres', 1250.5], ['Luis', 'Rojas', 980], ['Marta', 'Silva', 15300]];
const HOJA = {archivo: 'Personal.xlsx', hoja: 'Equipo', columnas: 5, anchos: {A: 170, B: 180, C: 160, D: 520, E: 160}};
const personas = (conTotal = false) => tabla('A2', [['Nombre', 'Apellido', ...(conTotal ? ['Total'] : [])], ...PERS.map(([n, a, t]) => [n, a, ...(conTotal ? [String(t).replace('.', ',')] : [])])], {derecha: [2]});
const GOLES: [string, number][] = [['Kylian Mbappé', 10], ['Lionel Messi', 8], ['Jude Bellingham', 7], ['Erling Haaland', 7]];
const GOL = {archivo: 'Mundial 2026.xlsx', hoja: 'Goleadores', primeraCol: 'F', columnas: 3, anchos: {F: 300, G: 120, H: 560}};
const goleadores = () => tabla('F2', [['Goleador', 'Goles'], ...GOLES], {derecha: [1]});
const correo = (n: string, a: string) => `${n}.${a}@empresa.com`.toLowerCase();

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-concat',
  id: 'EdwinO-Concat',
  manifest: manifest as Manifest,
  fondoBase: 'indigo',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...personas(), {ref: 'D2', valor: 'Correo', desde: 0, negrita: true, fondo: '#E9F3EC'},
          ...PERS.map(([n, a], i) => ({ref: `D${i + 3}`, valor: correo(n, a), desde: `arma+${i * 0.25}`, ...VERDE}))],
          escritura: [{celda: 'D3', texto: '=MINUSC(CONCAT(A3;".";B3;"@empresa.com"))', desde: 'formula', duracion: 1.4, enter: 'arma'}],
          globos: [{a: 'D5', texto: 'En un segundo ⚡', desde: 'segundo'}]}},
        {en: 'cerramos', tipo: 'titulo', lineas: [{texto: 'CONCAT', color: 'amarillo', tamano: 260}], sub: 'La función que une textos'},
      ],
    },
    '02': presentacion(10, 'CONCAT', {titulo: 'Quédate hasta el final', texto: 'Por qué tus números salen feos al unirlos con texto, y cómo arreglarlo.', icono: 'fluent-emoji:sparkles'}),
    '03': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:balon-futbol', titulo: 'Mundial 2026', texto: 'Bota de Oro: Kylian Mbappé, 10 goles'},
        {en: 'veintidos', tipo: 'cifra', valor: '22 goles', texto: 'de Mbappé en Mundiales: uno más que Messi (21)', fuente: 'beIN Sports y El Tiempo, jul 2026'},
        {en: 'detras', tipo: 'hoja', hoja: {...GOL, celdas: [...goleadores(), {ref: 'H2', valor: 'Frase', desde: 'imagina', negrita: true, fondo: '#E9F3EC'},
          {ref: 'H3', valor: 'Kylian Mbappé anotó 10 goles', desde: 'anoto', ...VERDE}]}},
        {en: 'uniendo', tipo: 'titulo', lineas: [{texto: 'Textos + números', color: 'blanco', tamano: 130}, {texto: '= CONCAT', color: 'amarillo', tamano: 210}]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:link', titulo: 'CONCAT', texto: 'Une el contenido de varias celdas o textos en uno solo, en el orden que quieras.', color: 'azul'},
        {en: 'celdas', tipo: 'lista', titulo: 'Puedes unir…', items: [
          {texto: 'Celdas', desde: 'celdas', icono: 'fluent-emoji:page-facing-up'},
          {texto: 'Textos entre comillas', desde: 'textos', icono: 'fluent-emoji:memo'},
          {texto: 'Números', desde: 'numeros', icono: 'fluent-emoji:abacus'},
          {texto: 'Resultados de otras fórmulas', desde: 'resultados', icono: 'fluent-emoji:high-voltage'},
        ]},
        {en: 'llego', tipo: 'comparar', izq: {titulo: 'CONCATENAR', icono: 'fluent-emoji:snail', items: [{texto: 'Funciona, ya no se recomienda', desde: 'vieja'}]},
          der: {titulo: 'CONCAT', icono: 'fluent-emoji:rocket', desde: 'llego', items: [{texto: 'Desde Excel 2019', desde: 'llego+0.3'}]}},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=CONCAT(texto1;[texto2];…)', escribir: true, partes: [
          {texto: 'texto1', nota: 'La primera pieza', desde: 'piezas'},
          {texto: '[texto2]', nota: 'Más piezas, separadas con ;', desde: 'separadas'},
        ]},
        {en: 'importante', tipo: 'titulo', lineas: [{texto: 'Excel NO agrega', color: 'blanco', tamano: 130}, {texto: 'ESPACIOS', color: 'amarillo', tamano: 230}]},
        {en: 'asi', tipo: 'formula', titulo: 'El espacio es una pieza', formula: '" "', partes: [{texto: '" "', nota: 'Comillas, espacio, comillas', desde: 'asi'}]},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'Nombre completo'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...personas(), {ref: 'D2', valor: 'Nombre completo', desde: 0, negrita: true, fondo: '#E9F3EC'},
          {ref: 'D3', valor: 'AnaTorres', desde: 'pegado', hasta: 'ahora', ...ROJO}, {ref: 'D3', valor: 'Ana Torres', desde: 'ahora', ...VERDE},
          {ref: 'D4', valor: 'Luis Rojas', desde: 'arrastro', ...VERDE}, {ref: 'D5', valor: 'Marta Silva', desde: 'arrastro+0.2', ...VERDE}],
          escritura: [{celda: 'D3', texto: '=CONCAT(A3;B3)', desde: 'escribo', duracion: 1, enter: 'pegado'}, {celda: 'D3', texto: '=CONCAT(A3;" ";B3)', desde: 'corrijo', duracion: 2.6, enter: 'ahora'}],
          globos: [{a: 'D3', texto: 'Falta el espacio', desde: 'falta', hasta: 'corrijo'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'El atajo &'},
      bloques: [
        {en: 0, tipo: 'teclas', teclas: ['Mayús', '6'], texto: '& (ampersand)'},
        {en: 'cuatro', tipo: 'hoja', hoja: {...HOJA, celdas: [...personas(), {ref: 'D2', valor: 'Nombre completo', desde: 0, negrita: true, fondo: '#E9F3EC'}, {ref: 'D3', valor: 'Ana Torres', desde: 0}, {ref: 'D4', valor: 'Luis Rojas', desde: 'resultado', ...VERDE}],
          escritura: [{celda: 'D4', texto: '=A4&" "&B4', desde: 'cuatro', duracion: 2.4, enter: 'resultado'}]}},
        {en: 'unir', tipo: 'comparar', izq: {titulo: '&', icono: 'fluent-emoji:high-voltage', items: [{texto: '2 o 3 piezas: más rápido', desde: 'rapido'}]},
          der: {titulo: 'CONCAT', icono: 'fluent-emoji:link', desde: 'muchas', items: [{texto: 'Muchas piezas: se lee mejor', desde: 'muchas'}]}},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'Frases automáticas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...GOL, celdas: [...goleadores(), {ref: 'H2', valor: 'Frase', desde: 0, negrita: true, fondo: '#E9F3EC'},
          ...GOLES.map(([n, g], i) => ({ref: `H${i + 3}`, valor: `${n} anotó ${g} goles`, desde: i === 0 ? 'resultado' : `arrastro+${i * 0.2}`, ...VERDE}))],
          escritura: [{celda: 'H3', texto: '=CONCAT(F3;" anotó ";G3;" goles")', desde: 'escribo', duracion: 4, enter: 'resultado'}],
          globos: [{a: 'H3', texto: 'Espacios dentro de las comillas', desde: 'fijate'}]}},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'Correos corporativos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...personas(), {ref: 'D2', valor: 'Correo', desde: 0, negrita: true, fondo: '#E9F3EC'},
          ...PERS.map(([n, a], i) => ({ref: `D${i + 3}`, valor: correo(n, a), desde: i === 0 ? 'resultado' : `resultado+${0.4 + i * 0.2}`, ...VERDE}))],
          escritura: [{celda: 'D3', texto: '=MINUSC(CONCAT(A3;".";B3;"@empresa.com"))', desde: 'correo', duracion: 4, enter: 'resultado'}],
          globos: [{a: 'D3', texto: 'MINUSC: todo en minúscula', desde: 'minusc'}]}},
        {en: 'consejo', capa: true, tipo: 'pildora', texto: '⚠️ Revisa tildes y eñes: muchos correos no las aceptan', abajo: true},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'El número que sale feo'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...HOJA, celdas: [...personas(true), {ref: 'D2', valor: 'Frase', desde: 0, negrita: true, fondo: '#E9F3EC'},
          {ref: 'D3', valor: 'Total: $1250,5', desde: 'muestra', hasta: 'solucion+1.5', ...ROJO}, {ref: 'D3', valor: 'Total: $1.250,50', desde: 'solucion+1.5', ...VERDE}],
          escritura: [{celda: 'D3', texto: '=CONCAT("Total: $";C3)', desde: 0.5, duracion: 1.4, enter: 'muestra'}, {celda: 'D3', texto: '=CONCAT("Total: $";TEXTO(C3;"#.##0,00"))', desde: 'solucion', duracion: 1.5}],
          globos: [{a: 'D3', texto: 'Usa el VALOR, no el formato', desde: 'valor', hasta: 'solucion'}]}},
        {en: 'ojo', capa: true, tipo: 'pildora', texto: 'El código de formato depende de tu configuración regional', abajo: true},
      ],
    },
    '11': {
      paso: {n: 6, prefijo: 'EJEMPLO', texto: 'Fechas en frases'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Pedidos.xlsx', hoja: 'Entregas', columnas: 3, anchos: {A: 240, B: 240, C: 560},
          celdas: [...tabla('A1', [['Pedido', 'Entrega', 'Frase'], ['P-01', '01/02/2027', null]], {derecha: [1]}),
            {ref: 'C2', valor: 'Entrega: 46419', desde: 'muestra', hasta: 'ahora', ...ROJO}, {ref: 'C2', valor: 'Entrega: 01/02/2027', desde: 'ahora', ...VERDE}],
          escritura: [{celda: 'C2', texto: '=CONCAT("Entrega: ";B2)', desde: 0.4, duracion: 1.2, enter: 'muestra'}, {celda: 'C2', texto: '=CONCAT("Entrega: ";TEXTO(B2;"dd/mm/yyyy"))', desde: 'solucion', duracion: 2.4, enter: 'ahora'}],
          globos: [{a: 'C2', texto: 'Número de serie de la fecha', desde: 'serie', hasta: 'solucion'}]}},
        {en: 'ojo', tipo: 'comparar', izq: {titulo: 'Mi Excel', icono: 'fluent-emoji:laptop', items: [{texto: 'Año: yyyy', desde: 'griega'}]},
          der: {titulo: 'Otros Excel', icono: 'fluent-emoji:laptop', desde: 'otros', items: [{texto: 'Año: aaaa', desde: 'otros'}, {texto: '¿Sale el día? Cambia la letra', desde: 'semana'}]}},
      ],
    },
    '13': aporte('Mi sistema de hojas de vida', 'Los encabezados se armaban solos: el apellido en mayúsculas, una coma, el nombre y el cargo.', [
      {en: 'apellido', tipo: 'formula', titulo: 'En Excel', formula: '=CONCAT(MAYUSC(B3);", ";A3;" · Docente")', partes: [{texto: 'MAYUSC(B3)', nota: 'TORRES', desde: 'mayusculas'}, {texto: 'A3', nota: 'Ana', desde: 'nombre'}]},
      {en: 'automatizaciones', tipo: 'titulo', lineas: [{texto: 'La base de muchas', color: 'blanco', tamano: 120}, {texto: 'AUTOMATIZACIONES', color: 'amarillo', tamano: 160}]},
    ], 'fluent-emoji:laptop'),
    '14': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'errores', titulo: '3 errores comunes', items: [
          {mal: 'Olvidar los espacios', bien: 'Todo queda pegado', desde: 'uno'},
          {mal: 'Números y fechas sin TEXTO', bien: 'Una fecha sale como 46419', desde: 'dos'},
          {mal: '=CONCAT(A3:A5)', bien: '«AnaLuisMarta»: no separa', desde: 'tres#2'},
        ]},
      ],
    },
    '15': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'UNIRCADENAS'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Une con separador', formula: '=UNIRCADENAS(", ";VERDADERO;A3:A5)', partes: [
          {texto: '", "', nota: '1. El separador', desde: 'separador'},
          {texto: 'VERDADERO', nota: '2. Ignora las vacías', desde: 'verdadero'},
          {texto: 'A3:A5', nota: '3. El rango', desde: 'rango'},
        ]},
        {en: 'resultado', tipo: 'cifra', valor: 'Ana, Luis, Marta', texto: 'separados como debe ser', color: 'verde'},
      ],
    },
    '16': reto('Código, producto y precio → «P-101 | Laptop | $1.200» con una sola fórmula.', {archivo: 'Reto.xlsx', columnas: 4, anchos: {A: 170, B: 200, C: 150, D: 420},
      celdas: [...tabla('A1', [['Código', 'Producto', 'Precio', 'Etiqueta'], ['P-101', 'Laptop', 1200, null]], {derecha: [2]}), {ref: 'D2', valor: '?', desde: 0, ...AMARILLO}]}),
    '17': {
      bloques: [
        {en: 0, tipo: 'resumen', titulo: 'Repasemos', ideas: [{texto: 'CONCAT une piezas: los espacios son piezas', desde: 'piezas'}, {texto: '& es el atajo · TEXTO da formato', desde: 'ampersand'}, {texto: 'UNIRCADENAS separa con comas', desde: 'unir'}]},
        {en: 'completas', tipo: 'cuadricula', titulo: '¡Serie completa!', items: [
          {icono: 'fluent-emoji:abacus', texto: 'SUMA', desde: 'completas+0.4'}, {icono: 'fluent-emoji:balance-scale', texto: 'PROMEDIO', desde: 'completas+0.6'},
          {icono: 'fluent-emoji:abacus', texto: 'CONTAR', desde: 'completas+0.8'}, {icono: 'fluent-emoji:memo', texto: 'CONTARA', desde: 'completas+1.0'},
          {icono: 'fluent-emoji:brain', texto: 'SI', desde: 'completas+1.2'}, {icono: 'fluent-emoji:check-box-with-check', texto: 'CONTAR.SI', desde: 'completas+1.4'},
          {icono: 'fluent-emoji:money-bag', texto: 'SUMAR.SI', desde: 'completas+1.6'}, {icono: 'fluent-emoji:magnifying-glass-tilted-left', texto: 'BUSCARX', desde: 'completas+1.8'},
          {icono: 'fluent-emoji:shield', texto: 'SI.ERROR', desde: 'completas+2.0'}, {icono: 'fluent-emoji:link', texto: 'CONCAT', desde: 'completas+2.2'},
        ]},
      ],
    },
    '18': canalYTienda('naranja'),
    '19': cierre('Serie completa: Funciones esenciales de Excel'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · CONCAT', fondo: 'indigo',
      escenas: {
        '01': gancho([{texto: '100 CORREOS', color: 'amarillo', tamano: 160}, {texto: '0 MINUTOS', color: 'blanco', tamano: 160}], 'fluent-emoji:e-mail'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'Correo automático', formula: '=MINUSC(CONCAT(A2;".";B2;"@empresa.com"))', partes: [
            {texto: 'A2', nota: 'El nombre', desde: 'nombre#2'},
            {texto: '"."', nota: 'Un punto', desde: 'punto'},
            {texto: 'B2', nota: 'El apellido', desde: 'apellido#2'},
            {texto: '"@empresa.com"', nota: 'El dominio', desde: 'arroba'},
            {texto: 'MINUSC(', nota: 'Todo en minúscula', desde: 'minusc'},
          ]},
          {en: 'resultado', tipo: 'hoja', archivo: 'Equipo.xlsx', anchos: [260, 560], filas: 4,
            celdas: [...tablaV('A1', [['Nombre', 'Correo'], ...PERS.map(([n, a]) => [`${n} ${a}`, correo(n, a)])], {desde: 'resultado'}).map((c, i) => (i > 1 && c.ref.startsWith('B') ? {...c, desde: `arrastro+${i * 0.1}`, ...VERDE} : c))],
            notas: [{texto: '⚠️ Revisa tildes y eñes', desde: 'revisa'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · CONCAT', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: '¿POR QUÉ', color: 'blanco', tamano: 150}, {texto: 'SALE FEO', color: 'amarillo', tamano: 170}, {texto: 'MI NÚMERO?', color: 'blanco', tamano: 150}], 'fluent-emoji:confused-face'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: '$1250,5', texto: 'Sin miles y con un solo decimal 😖', color: 'rojo'},
          {en: 'solucion', tipo: 'formula', titulo: 'La solución: TEXTO', formula: '=CONCAT("Total: $";TEXTO(C2;"#.##0,00"))', partes: [{texto: 'TEXTO(C2;"#.##0,00")', nota: 'Formato antes de unir', desde: 'formato'}]},
          {en: 'ahora', tipo: 'cifra', valor: '$1.250,50', texto: 'Total, como debe ser ✅', color: 'verde'},
          {en: 'codigo', capa: true, tipo: 'pildora', texto: 'El formato depende de tu configuración regional', abajo: true},
        ]),
        '03': ctaV('indigo'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '100 CORREOS', color: 'amarillo', tamano: 150}, {texto: 'en 1 fórmula', color: 'blanco', tamano: 110}, {texto: 'CONCAT', color: 'turquesa', tamano: 140}],
    fondo: 'indigo',
    apoyoA: 'der',
    pildora: 'en Excel',
    insignia: '10 de 10',
    sticker: '📧 ana.torres@…',
    marco: '#3DD6C8',
    formula: '=CONCAT(A3;".";B3;"@…")',
    filas: [['Nombre', 'Correo'], ['Ana Torres', 'ana.torres@…'], ['Luis Rojas', 'luis.rojas@…']],
    resaltarFila: 1,
  },
};
