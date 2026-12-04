import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/deja-de-hacer-esto-excel/manifest.json';
import m1 from '../../../public/edwin-o/deja-de-hacer-esto-excel/short-1/manifest.json';
import m2 from '../../../public/edwin-o/deja-de-hacer-esto-excel/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas en Excel 365 real (COM, método FlashFill): canales/edwin-o/episodios/deja-de-hacer-esto-excel/codigo/resultados_com.txt */
const NOMBRES = ['Ana María Ruiz', 'Luis Peña', 'Marta Lucía Díaz', 'Pedro Gómez', 'Sofía Torres Vega', 'Juan Carlos Pérez Mora'];
const RES = ['Ana María', 'Luis', 'Marta Lucía', 'Pedro', 'Sofía Torres', 'Juan Carlos Pérez'];
const CORREOS = ['ana.ruiz@empresa.com', 'luis.pena@correo.org', 'marta@tienda.net', 'pedro.gomez@empresa.com', 'sofia@mail.com'];
const USUARIOS = ['ana.ruiz', 'luis.pena', 'marta', 'pedro.gomez', 'sofia'];
const H = {archivo: 'Clientes.xlsx', hoja: 'Lista', columnas: 2, anchos: {A: 460, B: 360}, filas: 8};

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'deja-de-hacer-esto-excel',
  id: 'EdwinO-RellenoRapido',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'cifra', valor: '500 filas', texto: 'escritas a mano, una por una', color: 'rojo'},
        {en: 'combinacion', tipo: 'titulo', lineas: [{texto: '¡NO LO HAGAS', color: 'blanco', tamano: 170}, {texto: 'ASÍ!', color: 'amarillo', tamano: 230}]},
        {en: 'equivoco', capa: true, tipo: 'pildora', texto: '⚠️ Y en mi prueba también se equivocó', abajo: true},
      ],
    },
    '02': presentacion(16, {titulo: 'Quédate hasta el final', texto: 'Cuándo usar el relleno rápido y cuándo una fórmula es mejor.', icono: 'fluent-emoji:high-voltage'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:laboratorio-pipeta', titulo: 'Microsoft Research', texto: 'Síntesis de programas: de un ejemplo a un pequeño programa', lado: 'izq'},
        {en: 'trece', tipo: 'cronologia', titulo: 'Inteligencia antes de la IA', items: [
          {fecha: '2013', texto: 'Relleno rápido llega a Excel 2013', desde: 'trece', icono: 'vscode-icons:file-type-excel'},
          {fecha: 'Idea', texto: 'Sumit Gulwani · síntesis de programas', desde: 'gulwani', icono: 'fluent-emoji:light-bulb'},
        ]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Lo que llega pegado en una columna', items: [
          {icono: 'fluent-emoji:bust-in-silhouette', texto: 'Nombres', desde: 'nombres'},
          {icono: 'fluent-emoji:e-mail', texto: 'Correos', desde: 'correos'},
          {icono: 'fluent-emoji:label', texto: 'Códigos', desde: 'codigos'},
          {icono: 'fluent-emoji:house', texto: 'Direcciones', desde: 'direcciones'},
        ]},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Una lista de clientes'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: tabla('A1', [['Nombre completo', 'Correo'], ...NOMBRES.map((n, i) => [n, CORREOS[i] ?? 'juan.perez@empresa.com'])])}},
        {en: 'necesito', capa: true, tipo: 'pildora', texto: '«El nombre de pila y el usuario de cada correo»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: 'Manual vs. Ctrl+Shift+E', desde: 'comparar', icono: 'fluent-emoji:keyboard'},
        {texto: 'Contar los pasos', desde: 'contar', icono: 'fluent-emoji:abacus'},
        {texto: 'Revisar cada resultado', desde: 'revisar', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'FORMA', texto: 'Manual'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [['Nombre completo', 'Nombre de pila'], ...NOMBRES.map((n) => [n, null])]), ...RES.slice(0, 3).map((r, i) => ({ref: `B${i + 2}`, valor: r, desde: `escribes+${i * 1.2}`}))]}},
        {en: 'quinientas', capa: true, tipo: 'pildora', texto: '500 filas = una mañana entera', abajo: true},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'FORMA', texto: 'Relleno rápido'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [['Nombre completo', 'Nombre de pila'], ...NOMBRES.map((n) => [n, null])]), {ref: 'B2', valor: 'Ana María', desde: 'ejemplo', ...AMARILLO},
          ...RES.slice(1).map((r, i) => ({ref: `B${i + 3}`, valor: r, desde: 'instante'}))]}},
        {en: 'control', tipo: 'teclas', teclas: ['Ctrl', 'Shift', 'E'], texto: 'Relleno rápido (Excel en español)'},
        {en: 'sola', capa: true, tipo: 'pildora', texto: 'Ctrl+E sola = seleccionar todo · en inglés, Ctrl+E', abajo: true},
      ],
    },
    '09': {
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'Los correos'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [['Correo', 'Usuario'], ...CORREOS.map((c) => [c, null])]), {ref: 'B2', valor: 'ana.ruiz', desde: 0, ...AMARILLO},
          ...USUARIOS.slice(1).map((u, i) => ({ref: `B${i + 3}`, valor: u, desde: 'saco', ...VERDE}))]}},
        {en: 'cinco', capa: true, tipo: 'pildora', texto: '✅ 5 de 5', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '10': {
      paso: {n: 2, prefijo: 'PRUEBA', texto: 'Los nombres'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [['Nombre completo', 'Nombre de pila'], ...NOMBRES.map((n) => [n, null])]),
          ...RES.map((r, i) => ({ref: `B${i + 2}`, valor: r, desde: i < 2 ? 0 : 'acerto', ...(i < 2 ? AMARILLO : i >= 4 ? ROJO : VERDE)}))],
          globos: [{a: 'B6', texto: 'Debía ser «Sofía»', desde: 'sofia'}, {a: 'B7', texto: 'Debía ser «Juan Carlos»', desde: 'juan'}]}},
        {en: 'equivoco', capa: true, tipo: 'pildora', texto: '❌ 2 de 6 equivocados', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La regla que dedujo', formula: 'Nombre de pila = todo menos la última palabra', partes: [{texto: 'la última palabra', nota: 'Funciona con 1 apellido · falla con 2', desde: 'apellidos'}]},
        {en: 'mismo', tipo: 'tarjeta', icono: 'fluent-emoji:robot', titulo: 'Igual que con la IA', texto: 'Rápida y segura de sí misma… pero la revisión aquí toma diez segundos.', color: 'azul'},
      ],
    },
    '12': {
      paso: {n: 'MÁS', prefijo: '🎁', texto: 'Unir y transformar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Clientes.xlsx', hoja: 'Más', columnas: 5, anchos: {A: 160, B: 160, C: 240, D: 160, E: 160}, filas: 6,
          celdas: [...tabla('A1', [['Nombre', 'Apellido', 'Relleno', 'Código', 'Relleno'], ['ana', 'ruiz', null, 'P-205', null], ['luis', 'peña', null, 'P-1018', null], ['marta', 'díaz', null, 'PX-33', null], ['pedro', 'gómez', null, 'P-7', null]]),
            ...['Ana Ruiz', 'Luis Peña', 'Marta Díaz', 'Pedro Gómez'].map((v, i) => ({ref: `C${i + 2}`, valor: v, desde: 'armo', ...VERDE})),
            ...[205, 1018, 33, 7].map((v, i) => ({ref: `E${i + 2}`, valor: v, desde: 'saco', alinear: 'right' as const, ...VERDE}))]}},
      ],
    },
    '13': {
      bloques: [{en: 0, tipo: 'lista', titulo: '¿El atajo no hace nada?', items: [
        {texto: 'Excel en inglés: Ctrl+E · en español: Ctrl+Shift+E', desde: 'idioma', icono: 'fluent-emoji:globe-showing-americas'},
        {texto: 'El ejemplo, en una columna pegada a los datos', desde: 'pegada', icono: 'fluent-emoji:link'},
        {texto: 'Sin filas vacías en medio', desde: 'vacias', icono: 'fluent-emoji:white-large-square'},
        {texto: 'Archivo › Opciones › Avanzadas: relleno rápido automático', desde: 'opciones', icono: 'fluent-emoji:gear'},
        {texto: 'Escribe un segundo ejemplo', desde: 'segundo', icono: 'fluent-emoji:plus'},
      ]}],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
          {titulo: 'Tiempo', texto: '1 ejemplo vs. 1 escritura por fila', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
          {titulo: 'Precisión', texto: 'Correos 5/5 · nombres 4/6', icono: 'fluent-emoji:bullseye', desde: 'precision'},
          {titulo: 'Errores', texto: 'Silenciosos: «Sofía Torres» parece normal', icono: 'fluent-emoji:warning', desde: 'errores'},
        ]},
        {en: 'fijos', capa: true, tipo: 'pildora', texto: 'Calidad: valores fijos, no fórmulas', abajo: true},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Relleno rápido', icono: 'fluent-emoji:high-voltage', items: [{texto: 'Escribe el resultado una vez', desde: 'escribe'}, {texto: 'No se entera de los cambios', desde: 'entera'}]},
          der: {titulo: 'Fórmula', icono: 'fluent-emoji:counterclockwise-arrows-button', desde: 'formula', items: [{texto: 'Se actualiza sola', desde: 'formula'}]}},
      ],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'TEXTOANTES', formula: '=TEXTOANTES(A6;" ")', partes: [{texto: '" "', nota: 'Antes del primer espacio → Sofía', desde: 'sofia'}]},
        {en: 'menos', tipo: 'formula', titulo: 'TEXTODESPUES', formula: '=TEXTODESPUES(A6;" ";-1)', partes: [{texto: '-1', nota: 'La última palabra → Vega', desde: 'vega'}]},
        {en: 'dividir', tipo: 'formula', titulo: 'DIVIDIRTEXTO', formula: '=DIVIDIRTEXTO(A7;" ")', partes: [{texto: '" "', nota: 'Juan | Carlos | Pérez | Mora', desde: 'mora'}]},
      ],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: '¿Cuándo usar cada uno?', items: [
          {titulo: 'Relleno rápido', texto: 'Limpieza de una vez, patrón claro (correos, códigos)', icono: 'fluent-emoji:high-voltage', desde: 'relleno'},
          {titulo: 'Fórmulas', texto: 'Datos que cambian o reglas con excepciones', icono: 'fluent-emoji:triangular-ruler', desde: 'formulas'},
        ]},
        {en: 'muestra', capa: true, tipo: 'pildora', texto: 'En los dos casos: revisa una muestra', abajo: true},
      ],
    },
    '18': aporte('Mi truco con el relleno rápido', 'Ordeno la columna nueva y miro los resultados más largos y los más cortos: ahí aparecen los errores.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Relleno rápido para patrones claros', desde: 'relleno'}, {texto: 'Revisar una muestra', desde: 'muestra'}, {texto: 'Fórmulas de texto', desde: 'formulas'}],
          [{texto: 'Escribir a mano fila por fila', desde: 'mano'}], 'deja'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: '10 nombres con dos apellidos: Ctrl+Shift+E vs. TEXTOANTES. ¿Cuántos aciertos tiene cada uno?', color: 'magenta'}],
    },
    '21': debate('¿Conocías el relleno rápido?'),
    '22': canalYTienda('naranja'),
    '23': cierre('Excel sin filtros continúa'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: 'DEJA DE', color: 'blanco', tamano: 170}, {texto: 'ESCRIBIR', color: 'blanco', tamano: 170}, {texto: 'A MANO', color: 'amarillo', tamano: 190}], 'fluent-emoji:high-voltage'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Correos.xlsx', anchos: [520, 310], filas: 6,
            celdas: [...tablaV('A1', [['Correo', 'Usuario'], ...CORREOS.slice(0, 4).map((c) => [c, null])]), {ref: 'B2', valor: 'ana.ruiz', ...AMARILLO}, ...USUARIOS.slice(1, 4).map((u, i) => ({ref: `B${i + 3}`, valor: u, desde: 'columna', ...VERDE}))],
            notas: [{texto: 'Un ejemplo + Ctrl+Shift+E', desde: 'control'}]},
          {en: 'relleno', tipo: 'teclas', teclas: ['Ctrl', 'Shift', 'E'], texto: 'Relleno rápido'},
        ]),
        '03': ctaV('naranja'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: 'RELLENO RÁPIDO', color: 'amarillo', tamano: 130}, {texto: 'SE EQUIVOCA', color: 'blanco', tamano: 160}], 'fluent-emoji:warning'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Clientes.xlsx', anchos: [470, 360], filas: 5,
            celdas: [...tablaV('A1', [['Nombre completo', 'Relleno rápido'], ['Ana María Ruiz', 'Ana María'], ['Luis Peña', 'Luis'], ['Sofía Torres Vega', 'Sofía Torres']]).map((c) => (c.ref === 'B4' ? {...c, desde: 'sofia', ...ROJO} : c))],
            notas: [{texto: 'Regla: quitar la última palabra', desde: 'regla'}, {texto: 'Con dos apellidos, falla ✗', desde: 'falla', color: '#B3261E'}, {texto: 'Revisa una muestra o usa TEXTOANTES ✓', desde: 'revisa', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¡NO LO', color: 'blanco', tamano: 170}, {texto: 'HAGAS', color: 'blanco', tamano: 170}, {texto: 'ASÍ!', color: 'amarillo', tamano: 200}],
    fondo: 'cuadricula',
    apoyoA: 'der',
    insignia: 'CTRL+SHIFT+E',
    sticker: '500 filas en 1 s ⚡',
    marco: '#E5197F',
    filas: [['Correo', 'Usuario'], ['ana.ruiz@…', 'ana.ruiz'], ['luis.pena@…', 'luis.pena'], ['marta@…', 'marta']],
    resaltarFila: 1,
  },
};
