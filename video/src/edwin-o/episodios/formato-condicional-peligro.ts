import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/formato-condicional-peligro/manifest.json';
import m1 from '../../../public/edwin-o/formato-condicional-peligro/short-1/manifest.json';
import m2 from '../../../public/edwin-o/formato-condicional-peligro/short-2/manifest.json';
import {AMARILLO, ROJO, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales en Excel 365 (COM, color leído con DisplayFormat): canales/edwin-o/episodios/formato-condicional-peligro/codigo/resultados_com.txt */
const RJ = {fondo: '#E53935', color: '#FFFFFF'};
const AM = {fondo: '#FFE600'};
const VE = {fondo: '#00B050', color: '#FFFFFF'};
const H = {archivo: 'Cartera.xlsx', hoja: 'Saldos', columnas: 5, anchos: {A: 220, B: 200, C: 200, D: 260, E: 140}, filas: 9, altoFila: 30};
type Fila = [string, number | string];
const SALDOS: Fila[] = [['Ana', 1500], ['Luis', 300], ['Marta', '500'], ['Pedro', 2200], ['Sofía', 800], ['Juan', '1200']];
const TEXTO = {alinear: 'left' as const};
/** Hoja de saldos: `pinta(i)` devuelve estilo y momento del relleno para cada fila. */
const saldos = (pinta: (i: number) => {estilo?: object; cuando?: string | number; nombre?: boolean; saldo?: boolean} | undefined, numeros = false) => [
  {ref: 'A1', valor: 'Cliente', negrita: true}, {ref: 'B1', valor: 'Saldo vencido', negrita: true},
  ...SALDOS.flatMap(([c, v], i) => {
    const p = pinta(i);
    const esTexto = typeof v === 'string' && !numeros;
    const valor = numeros ? Number(v) : v;
    const est = (cual: 'nombre' | 'saldo') => (p?.estilo && (p[cual] ?? true) ? {...p.estilo, fondoDesde: p.cuando ?? 0} : {});
    return [
      {ref: `A${i + 2}`, valor: c, ...est('nombre')},
      {ref: `B${i + 2}`, valor, ...(esTexto ? TEXTO : {alinear: 'right' as const}), ...est('saldo')},
    ];
  }),
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'formato-condicional-peligro',
  id: 'EdwinO-FormatoCondicional',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: saldos((i) => ([0, 2, 3, 5].includes(i) ? {estilo: RJ, nombre: false} : undefined)),
          globos: [{a: 'B4', texto: 'Debe apenas 500', desde: 'apenas', color: '#E5197F'}]}},
        {en: 'dice', capa: true, tipo: 'pildora', texto: '🔴 4 en rojo · CONTAR.SI(">1000") = 2', abajo: true},
      ],
    },
    '02': presentacion(20, {titulo: 'Quédate hasta el final', texto: 'Un formato condicional que se entiende aunque no veas los colores.', icono: 'fluent-emoji:artist-palette'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:ishihara', titulo: 'MedlinePlus · Biblioteca Nacional de Medicina (EE. UU.)', texto: '≈ 1 de cada 12 hombres y 1 de cada 200 mujeres (ascendencia del norte de Europa) confunden rojo y verde', lado: 'der', ajuste: 'contain'},
        {en: 'justamente', capa: true, tipo: 'pildora', texto: 'Rojo y verde: los colores que más usamos en Excel', abajo: true},
      ],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'El color decide', items: [
        {icono: 'fluent-emoji:red-circle', texto: 'Rojo → alguien llama', desde: 'rojo'},
        {icono: 'fluent-emoji:white-circle', texto: 'Blanco → nadie mira', desde: 'blanco'},
        {icono: 'fluent-emoji:warning', texto: 'Color equivocado = decisión equivocada', desde: 'decision'},
      ]}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Saldos vencidos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: saldos(() => undefined), resaltes: [{rango: 'B4', desde: 'marta', color: '#F2B705'}, {rango: 'B7', desde: 'juan', color: '#F2B705'}],
          globos: [{a: 'B4', texto: 'Llegó como texto', desde: 'marta'}]}},
        {en: 'marcame', capa: true, tipo: 'pildora', texto: '«Márcame en rojo los que deben más de 1.000»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: '4 pruebas, 4 errores de la vida real', desde: 'pruebas', icono: 'fluent-emoji:test-tube'},
        {texto: 'Leí el color que Excel muestra en cada celda', desde: 'lei', icono: 'fluent-emoji:eyes'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'El texto que se pinta'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: saldos((i) => (i === 2 ? {estilo: RJ, cuando: 'marta', nombre: false} : [0, 3, 5].includes(i) ? {estilo: RJ, cuando: 'pintan', nombre: false} : undefined)),
          globos: [{a: 'B4', texto: 'Texto > cualquier número', desde: 'texto', color: '#E5197F'}]}},
        {en: 0, capa: true, tipo: 'pildora', texto: 'Regla: valor de la celda > 1000 → relleno rojo', tamano: 40, sfx: false},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...saldos((i) => ([0, 2, 3, 5].includes(i) ? {estilo: RJ, nombre: false} : undefined)),
          {ref: 'D2', valor: 'CONTAR.SI(">1000")', desde: 'contar'}, {ref: 'E2', valor: 2, desde: 'dos', ...ROJO}, {ref: 'D3', valor: 'SUMA', desde: 'suma'}, {ref: 'E3', valor: '4.800', desde: 'ochocientos', ...AMARILLO}]}},
        {en: 'solucion', capa: true, tipo: 'pildora', texto: '✅ Primero: convierte esos textos en números', abajo: true},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'La fórmula sin $'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=B2>1000  (aplicada a A2:B7)', celdas: saldos((i) => ([0, 3, 5].includes(i) ? {estilo: AM, cuando: 'resultado', saldo: false} : undefined), true),
          globos: [{a: 'B2', texto: 'Revisa la columna C (vacía)', desde: 'movio'}]}},
        {en: 'solucion', tipo: 'hoja', hoja: {...H, fx: '=$B2>1000  (aplicada a A2:B7)', celdas: saldos((i) => ([0, 3, 5].includes(i) ? {estilo: AM, cuando: 'completa#2'} : undefined), true)}},
      ],
    },
    '10': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'El orden de las reglas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: saldos((i) => ([0, 3, 4, 5].includes(i) ? {estilo: AM, cuando: 'resultado', nombre: false} : undefined), true),
          globos: [{a: 'B2', texto: 'Debía ser verde', desde: 'verde#2'}]}},
        {en: 'subir', tipo: 'hoja', hoja: {...H, celdas: saldos((i) => ([0, 3, 5].includes(i) ? {estilo: VE, nombre: false} : i === 4 ? {estilo: AM, nombre: false} : undefined), true)}},
        {en: 'administrar', capa: true, tipo: 'pildora', texto: 'Inicio › Formato condicional › Administrar reglas', abajo: true},
      ],
    },
    '11': {
      paso: {n: 4, prefijo: 'PRUEBA', texto: 'La escala engañosa'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, anchos: {A: 240, B: 240, C: 240, D: 40, E: 40}, celdas: [
          {ref: 'A1', valor: 'Valor', negrita: true}, {ref: 'B1', valor: '2 colores', negrita: true, desde: 'dos'}, {ref: 'C1', valor: '3 colores', negrita: true, desde: 'tres'},
          ...[120, 150, 180, 210, 240, 9000].flatMap((v, i) => [
            {ref: `A${i + 2}`, valor: v, alinear: 'right' as const},
            {ref: `B${i + 2}`, valor: v, alinear: 'right' as const, desde: 'dos', fondo: ['#FF7128', '#FF7128', '#FF7128', '#FF7229', '#FF7229', '#FFEF9C'][i]},
            {ref: `C${i + 2}`, valor: v, alinear: 'right' as const, desde: 'tres', fondo: ['#F8696B', '#FA9D75', '#FDD17F', '#FFEB84', '#FFEB84', '#63BE7B'][i]},
          ])]}},
        {en: 'configures', capa: true, tipo: 'pildora', texto: 'Mismo dato, otra escala: otra historia', abajo: true},
      ],
    },
    '12': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Lo que el color no puede hacer', items: [
        {texto: 'No hay función para sumar o contar por color', desde: 'funcion', icono: 'fluent-emoji:abacus'},
        {texto: 'Al exportar a texto, desaparece', desde: 'exportas', icono: 'fluent-emoji:page-facing-up'},
        {texto: 'En blanco y negro, también', desde: 'imprimes', icono: 'fluent-emoji:printer'},
        {texto: 'Quien no distingue rojo y verde no lo ve', desde: 'distingue', icono: 'fluent-emoji:eye'},
      ]}],
    },
    '13': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: 'Una regla: segundos', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: '4 pruebas, 4 casos engañosos', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: 'Ningún aviso', icono: 'fluent-emoji:warning', desde: 'errores'},
        {titulo: 'Calidad', texto: 'Para ver, no para decidir solo', icono: 'fluent-emoji:eyes', desde: 'calidad'},
      ]}],
    },
    '14': {
      paso: {n: 1, prefijo: 'SOLUCIÓN', texto: 'El dato primero'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=SI(B2>1000;"Llamar";"Al día")', celdas: [...saldos(() => undefined), {ref: 'C1', valor: 'Estado', negrita: true, desde: 'columna'},
          ...['Llamar', 'Al día', 'Llamar', 'Llamar', 'Al día', 'Llamar'].map((v, i) => ({ref: `C${i + 2}`, valor: v, desde: 'llamar'})), {ref: 'C4', valor: 'Llamar', desde: 'probe', ...ROJO}],
          globos: [{a: 'C4', texto: 'Con el texto, también falla', desde: 'probe', color: '#E5197F'}]}},
        {en: 'convertir', capa: true, tipo: 'pildora', texto: '1.º convertir los textos en números', abajo: true},
      ],
    },
    '15': {
      paso: {n: 2, prefijo: 'SOLUCIÓN', texto: 'Más que color'},
      bloques: [{en: 0, tipo: 'tarjetas', items: [
        {titulo: 'Conjuntos de íconos', texto: '✓  !  ✗ · una forma por nivel', icono: 'fluent-emoji:check-mark-button', desde: 'iconos'},
        {titulo: 'Color + texto', texto: 'La palabra dice lo mismo que el color', icono: 'fluent-emoji:label', desde: 'texto'},
        {titulo: 'Azul y naranja', texto: 'Más fáciles de distinguir que rojo y verde', icono: 'fluent-emoji:blue-circle', desde: 'azul'},
      ]}],
    },
    '16': {
      paso: {n: 3, prefijo: 'SOLUCIÓN', texto: 'Revisar las reglas'},
      bloques: [{en: 0, tipo: 'lista', titulo: 'En Administrar reglas', items: [
        {texto: 'El orden', desde: 'orden', icono: 'fluent-emoji:keycap-1'},
        {texto: 'El rango («Se aplica a»)', desde: 'rango', icono: 'fluent-emoji:keycap-2'},
        {texto: 'El signo $ en las fórmulas', desde: 'signo', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Que los números sean números', desde: 'asegurate', icono: 'fluent-emoji:input-numbers'},
      ]}],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: '¿Número o texto?', items: [
          {texto: 'Alineado a la izquierda', desde: 'izquierda', icono: 'fluent-emoji:left-arrow'},
          {texto: 'Triangulito verde: «Convertir en número»', desde: 'triangulito', icono: 'fluent-emoji:green-square'},
          {texto: '=ESNUMERO()', desde: 'formula', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
        ]},
        {en: 'marta', tipo: 'formula', titulo: 'El saldo de Marta', formula: '=ESNUMERO(B4)', partes: [{texto: 'B4', nota: '«500» como texto → FALSO', desde: 'falso'}]},
      ],
    },
    '18': aporte('Cada color con su palabra', 'En mis tableros, cada color va acompañado de una palabra o un ícono.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Formato condicional para ver rápido', desde: 'rapido'}, {texto: 'Una columna de estado detrás', desde: 'columna'}, {texto: 'Íconos o texto', desde: 'iconos'}],
          [{texto: 'Decidir solo por el color', desde: 'decisiones'}, {texto: 'Reglas sin revisar durante meses', desde: 'reglas'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Abre Administrar reglas en un archivo tuyo: revisa orden, rango y signos $. ¿Cuántas reglas nadie recordaba?', color: 'magenta'}],
    },
    '21': debate('¿Tus informes dependen del color?'),
    '22': canalYTienda('azul'),
    '23': cierre('Cómo impedir datos incorrectos'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: 'DEBE 500', color: 'blanco', tamano: 180}, {texto: 'Y SALE', color: 'blanco', tamano: 150}, {texto: 'EN ROJO', color: 'amarillo', tamano: 190}], 'fluent-emoji:red-circle'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Cartera.xlsx', anchos: [430, 400], filas: 6,
            celdas: [...tablaV('A1', [['Cliente', 'Saldo'], ['Ana', null], ['Luis', 300], ['Marta', null], ['Pedro', null]]),
              {ref: 'B2', valor: 1500, ...RJ, alinear: 'right'}, {ref: 'B4', valor: '500', ...RJ, alinear: 'left'}, {ref: 'B5', valor: 2200, ...RJ, alinear: 'right'}],
            notas: [{texto: 'Texto > cualquier número', desde: 'texto'}, {texto: 'CONTAR.SI dice 2, ves 4 ✗', desde: 'peor', color: '#B3261E'}, {texto: 'ESNUMERO y convertir ✓', desde: 'revisa', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'azul',
      escenas: {
        '01': gancho([{texto: 'PINTÉ', color: 'blanco', tamano: 190}, {texto: 'MEDIA', color: 'amarillo', tamano: 190}, {texto: 'FILA', color: 'blanco', tamano: 190}], 'fluent-emoji:artist-palette'),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: '=B2>1000', texto: 'Solo se pintan los nombres ✗', icono: 'fluent-emoji:cross-mark', color: 'rojo'},
            abajo: {titulo: '=$B2>1000', texto: 'La fila completa ✓', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'solucion'}},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿CONFÍAS', color: 'blanco', tamano: 170}, {texto: 'EN LOS', color: 'blanco', tamano: 150}, {texto: 'COLORES?', color: 'amarillo', tamano: 190}],
    fondo: 'naranja',
    apoyoA: 'izq',
    insignia: 'FORMATO CONDICIONAL',
    sticker: '¡DEBE 500!',
    marco: '#E53935',
    filas: [['Cliente', 'Saldo'], ['Ana', '1.500 🔴'], ['Marta', '500 🔴'], ['Pedro', '2.200 🔴']],
    resaltarFila: 2,
  },
};
