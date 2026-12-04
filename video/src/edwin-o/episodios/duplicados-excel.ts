import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/duplicados-excel/manifest.json';
import m1 from '../../../public/edwin-o/duplicados-excel/short-1/manifest.json';
import m2 from '../../../public/edwin-o/duplicados-excel/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas en Excel 365 real (COM): canales/edwin-o/episodios/duplicados-excel/codigo/resultados_com.txt */
const LISTA = [['Cliente', 'Compra'], ['Ana Ruiz', 100], ['Luis Peña', 200], ['ana ruiz', 100], ['Ana Ruiz␣', 100], ['ANA RUIZ', 100], ['Luis Peña', 200], ['Marta Díaz', 300]];
const H = {archivo: 'Clientes.xlsx', hoja: 'Compras', columnas: 4, anchos: {A: 280, B: 170, C: 60, D: 320}, filas: 10};
const lista = (extra: object[] = []) => [...tabla('A1', LISTA, {derecha: [1]}), ...extra];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'duplicados-excel',
  id: 'EdwinO-Duplicados',
  manifest: manifest as Manifest,
  fondoBase: 'coral',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cifra', valor: '1.100', texto: 'Total del informe… ¿o 600?', color: 'rojo'},
        {en: 'culpable', tipo: 'titulo', lineas: [{texto: '¡CUIDADO CON', color: 'blanco', tamano: 150}, {texto: 'LOS DUPLICADOS!', color: 'amarillo', tamano: 170}]},
        {en: 'herramienta', capa: true, tipo: 'pildora', texto: '⚠️ «Quitar duplicados» no siempre los quita todos', abajo: true},
      ],
    },
    '02': presentacion(14, {titulo: 'Quédate hasta el final', texto: 'El orden correcto para limpiar duplicados sin que se escape ninguno.', icono: 'fluent-emoji:broom'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'cifra', valor: '500 duplicados', texto: 'en 100 500 ventas: +14.937 de más', color: 'rojo'},
        {en: 'comun', tipo: 'lista', titulo: 'De dónde salen', items: [
          {texto: 'Unir archivos de varias personas', desde: 'unes', icono: 'fluent-emoji:busts-in-silhouette'},
          {texto: 'Pegar dos veces el mismo reporte', desde: 'pega', icono: 'fluent-emoji:clipboard'},
          {texto: 'Un sistema que exporta lo mismo dos días', desde: 'sistema', icono: 'fluent-emoji:desktop-computer'},
        ]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Un duplicado no solo infla una suma', items: [
          {icono: 'fluent-emoji:busts-in-silhouette', texto: 'Clientes contados dos veces', desde: 'cuenta'},
          {icono: 'fluent-emoji:money-bag', texto: 'Comisiones duplicadas', desde: 'comision'},
          {icono: 'fluent-emoji:e-mail', texto: 'El mismo correo dos veces', desde: 'correo'},
        ]},
        {en: 'busca', capa: true, tipo: 'pildora', texto: 'Se ven normales: nadie los busca', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Tres personas, tres estilos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: lista(), resaltes: [{rango: 'A2', desde: 'normal', color: '#FFE500'}, {rango: 'A4:A6', desde: 'minusculas', color: '#FFE500'}, {rango: 'A3', desde: 'luis', color: '#3DD6C8'}, {rango: 'A7', desde: 'luis', color: '#3DD6C8'}],
          globos: [{a: 'A5', texto: 'Espacio al final (invisible)', desde: 'espacio'}]}},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Las reglas', izq: {titulo: 'La verdad', icono: 'fluent-emoji:bullseye', items: [{texto: '3 clientes: Ana, Luis y Marta', desde: 'tres', icono: '✓'}, {texto: 'Compras: 600', desde: 'seiscientos', icono: '✓'}]},
          der: {titulo: '4 herramientas', icono: 'vscode-icons:file-type-excel', desde: 'cuatro', items: [{texto: '¿Cuál acierta?', desde: 'cual'}]}},
      ],
    },
    '07': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'Sumar sin limpiar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: lista([{ref: 'D1', valor: 'Total', desde: 0, negrita: true}, {ref: 'D2', valor: 1100, desde: 'mil', alinear: 'right', ...ROJO}]), fx: '=SUMA(B2:B8)', seleccion: [{celda: 'D2', desde: 0}]}},
        {en: 'comisiones', capa: true, tipo: 'pildora', texto: 'Casi el doble… y el error se multiplica en cada decisión', abajo: true},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'UNICOS'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: lista([...['Ana Ruiz', 'Luis Peña', 'Ana Ruiz␣', 'Marta Díaz'].map((v, i) => ({ref: `D${i + 2}`, valor: v, desde: 'cuatro', ...(i === 2 ? ROJO : {})})), {ref: 'D1', valor: 'FILAS(UNICOS(…)) = 4', desde: 'cuatro', ...ROJO}]),
          fx: '=UNICOS(A2:A8)', seleccion: [{celda: 'D2', desde: 0}], globos: [{a: 'D4', texto: 'El espacio la vuelve «otra» clienta', desde: 'espacio'}]}},
      ],
    },
    '09': {
      paso: {n: 3, prefijo: 'PRUEBA', texto: 'CONTAR.SI'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: lista([{ref: 'D1', valor: 'Compras de Ana', desde: 0, negrita: true}, {ref: 'D2', valor: 3, desde: 'tres', alinear: 'right', ...ROJO}]), fx: '=CONTAR.SI(A2:A8;"Ana Ruiz")', seleccion: [{celda: 'D2', desde: 0}],
          resaltes: [{rango: 'A5', desde: 'espacio', color: '#E5197F'}], globos: [{a: 'D2', texto: 'Son 4', desde: 'cuatro'}]}},
      ],
    },
    '10': {
      paso: {n: 4, prefijo: 'PRUEBA', texto: 'Quitar duplicados'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [['Cliente', 'Compra'], ['Ana Ruiz', 100], ['Luis Peña', 200], ['Ana Ruiz␣', 100], ['Marta Díaz', 300]], {derecha: [1], desde: 'elimino', estilo: (f) => (f === 3 ? ROJO : undefined)}),
          {ref: 'D1', valor: 'Total', desde: 'sumas', negrita: true}, {ref: 'D2', valor: 700, desde: 'setecientos', alinear: 'right', ...ROJO}],
          pestanaActiva: [{nombre: 'Datos', desde: 0}], botones: ['Quitar duplicados', 'Texto en columnas', 'Validación de datos', 'Ordenar'], globos: [{a: 'A4', texto: '¡Sobrevivió!', desde: 'sobrevivio'}]}},
      ],
    },
    '11': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'errores', titulo: '4 herramientas · 0 llegaron a 600', items: [
          {mal: 'SUMA: 1.100', bien: 'Real: 600', desde: 'cuatro'},
          {mal: 'UNICOS: 4 clientes', bien: 'Real: 3', desde: 'rapidas'},
          {mal: 'Quitar duplicados: 700', bien: 'El espacio que nadie ve', desde: 'espacio'},
        ]},
        {en: 'anuncian', capa: true, tipo: 'pildora', texto: 'Los duplicados no se anuncian: hay que buscarlos', abajo: true},
      ],
    },
    '12': {
      paso: {n: 'SOLUCIÓN', prefijo: '✅', texto: 'Primero limpiar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...lista(), {ref: 'D1', valor: 'Limpio', desde: 0, negrita: true}, ...['Ana Ruiz', 'Luis Peña', 'Ana Ruiz', 'Ana Ruiz', 'Ana Ruiz', 'Luis Peña', 'Marta Díaz'].map((v, i) => ({ref: `D${i + 2}`, valor: v, desde: 'auxiliar', ...VERDE}))],
          fx: '=NOMPROPIO(ESPACIOS(A2))', seleccion: [{celda: 'D2', desde: 0}]}},
        {en: 'tres', capa: true, tipo: 'pildora', texto: '=FILAS(UNICOS(ESPACIOS(A2:A8))) → 3 ✓', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [['Cliente', 'Compra'], ['Ana Ruiz', 100], ['Luis Peña', 200], ['Marta Díaz', 300]], {derecha: [1], desde: 'quedan'}),
          {ref: 'D1', valor: 'Total', desde: 'suma', negrita: true}, {ref: 'D2', valor: 600, desde: 'seiscientos', alinear: 'right', ...VERDE}]}},
        {en: 'boton', capa: true, tipo: 'pildora', texto: 'El mismo botón… con datos limpios', abajo: true},
      ],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Ventas.xlsx', hoja: 'Marzo', columnas: 4, anchos: {A: 200, B: 220, C: 220, D: 160}, filas: 4,
          celdas: tabla('A1', [['Factura', 'Fecha', 'Cliente', 'Monto'], ['F-201', '12/03/2026', 'Ana Ruiz', 100], ['F-202', '12/03/2026', 'Ana Ruiz', 100]], {derecha: [3]}),
          resaltes: [{rango: 'A2:A3', desde: 'factura', color: '#1E9E4A'}], globos: [{a: 'A3', texto: 'Factura distinta = otra venta', desde: 'distinta'}]}},
        {en: 0.2, capa: true, tipo: 'pildora', texto: '⚠️ No todo lo repetido es error', abajo: true, sfx: false},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:artist-palette', titulo: 'Inicio › Formato condicional › Reglas para resaltar celdas › Valores duplicados', texto: 'Excel los pinta y tú decides.', color: 'azul'},
        {en: 'control', tipo: 'formula', titulo: 'Columna de control', formula: '=CONTAR.SI($A$2:$A$100;A2)>1', partes: [{texto: '>1', nota: 'VERDADERO = factura repetida', desde: 'mayor'}]},
      ],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Cuadro «Quitar duplicados»', items: [
          {texto: '☑ Todas las columnas → solo filas idénticas', desde: 'marcadas', icono: 'fluent-emoji:card-index-dividers'},
          {texto: '☑ Solo «Factura» → la factura repetida', desde: 'factura', icono: 'fluent-emoji:receipt'},
        ]},
        {en: 'mitad', capa: true, tipo: 'pildora', texto: '🔑 Elegir la columna clave es la mitad del trabajo', abajo: true},
      ],
    },
    '17': {
      paso: {n: 'BONUS', prefijo: '🎁', texto: 'Los que aparecen una vez'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Tercer argumento de UNICOS', formula: '=UNICOS(ESPACIOS(A2:A8);;VERDADERO)', partes: [{texto: 'VERDADERO', nota: 'Solo los que aparecen exactamente una vez → Marta Díaz', desde: 'verdadero'}]},
        {en: 'nuevos', capa: true, tipo: 'pildora', texto: 'Ideal para clientes nuevos o productos vendidos una vez', abajo: true},
      ],
    },
    '18': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Quitar duplicados', izq: {titulo: 'Excel', icono: 'vscode-icons:file-type-excel', items: [{texto: 'No distingue mayúsculas', desde: 'diferencia'}]},
          der: {titulo: 'Power Query', icono: 'fluent-emoji:gear', desde: 'alli', items: [{texto: 'Sí distingue: ANA RUIZ ≠ Ana Ruiz', desde: 'mayusculas#2'}]}},
        {en: 'primero', capa: true, tipo: 'pildora', texto: 'En los dos: limpiar primero', abajo: true},
      ],
    },
    '19': aporte('Mi orden de limpieza', 'Espacios, mayúsculas y solo al final, quitar duplicados. Al revés, te quedan duplicados escondidos.'),
    '20': {
      bloques: [
        {...veredicto([{texto: 'Limpiar con ESPACIOS y NOMPROPIO', desde: 'limpiar'}, {texto: 'Un identificador único', desde: 'identificador'}],
          [{texto: 'Quitar duplicados sobre datos sucios', desde: 'sucios'}], 'dejar'), en: 0},
      ],
    },
    '21': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto: la prueba de los dos números', texto: '=FILAS(UNICOS(A:A)) vs =FILAS(UNICOS(ESPACIOS(A:A))). Si dan distinto, hay duplicados escondidos.', color: 'magenta'},
      ],
    },
    '22': debate('¿Cuántos duplicados escondidos encontraste?'),
    '23': canalYTienda('noche'),
    '24': cierre('¿Vale la pena aprender Python si la IA programa por ti?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'coral',
      escenas: {
        '01': gancho([{texto: 'QUITAR', color: 'blanco', tamano: 160}, {texto: 'DUPLICADOS', color: 'amarillo', tamano: 160}, {texto: 'FALLÓ', color: 'rojo', tamano: 190}], 'fluent-emoji:broom'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Clientes.xlsx', anchos: [470, 360], filas: 6, celdas: tablaV('A1', [['Cliente', 'Compra'], ['Ana Ruiz', 100], ['ana ruiz', 100], ['ANA RUIZ', 100], ['Ana Ruiz␣', 100]], {derecha: [1], estilo: (f) => (f === 4 ? ROJO : undefined)}),
            notas: [{texto: 'Unió las 3 primeras ✓', desde: 'unio'}, {texto: 'La del espacio sobrevivió ✗', desde: 'sobrevivio', color: '#B3261E'}, {texto: 'Primero ESPACIOS y NOMPROPIO ✓', desde: 'solucion', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('noche'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: 'LA PRUEBA', color: 'blanco', tamano: 160}, {texto: 'DE LOS', color: 'blanco', tamano: 130}, {texto: '2 NÚMEROS', color: 'amarillo', tamano: 180}], 'fluent-emoji:detective'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: '4', texto: '=FILAS(UNICOS(A:A)) · tal cual', color: 'rojo'},
          {en: 'espacios', tipo: 'cifra', valor: '3', texto: '=FILAS(UNICOS(ESPACIOS(A:A))) · limpio', color: 'verde'},
          {en: 'distintos', tipo: 'gancho', lineas: [{texto: '¿DISTINTOS?', color: 'amarillo', tamano: 170}, {texto: 'HAY DUPLICADOS', color: 'blanco', tamano: 130}, {texto: 'ESCONDIDOS', color: 'blanco', tamano: 130}]},
        ]),
        '03': ctaV('coral'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¡CUIDADO', color: 'blanco', tamano: 160}, {texto: 'CON LOS', color: 'blanco', tamano: 120}, {texto: 'DUPLICADOS!', color: 'amarillo', tamano: 160}],
    fondo: 'coral',
    apoyoA: 'der',
    insignia: 'QUITAR DUPLICADOS FALLÓ',
    sticker: '1.100 ≠ 600',
    marco: '#FFE500',
    filas: [['Cliente', 'Compra'], ['Ana Ruiz', 100], ['ANA RUIZ', 100], ['Ana Ruiz␣', 100]],
    resaltarFila: 3,
  },
};
