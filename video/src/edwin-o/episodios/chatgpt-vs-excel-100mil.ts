import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/chatgpt-vs-excel-100mil/manifest.json';
import m1 from '../../../public/edwin-o/chatgpt-vs-excel-100mil/short-1/manifest.json';
import m2 from '../../../public/edwin-o/chatgpt-vs-excel-100mil/short-2/manifest.json';
import {ROJO, VERDE, aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Experimento real (28 nov 2026): canales/edwin-o/episodios/chatgpt-vs-excel-100mil/codigo/ (resultados.md, resultados_excel.txt, verdad.py) */
const OPENAI = 'logos:openai-icon';
const EXCEL = 'vscode-icons:file-type-excel';
const MUESTRA = tabla('A1', [['ID', 'Fecha', 'Tienda', 'Categoria', 'Cantidad', 'Precio'], [61128, '2026-08-30', 'T04', 'Snacks', 3, '2,95'], [61129, '2026-08-30', 'T12', 'Carnes', 2, '13,10'],
  [61130, '2026-08-30', 'T10', 'Bebidas', 11, '341,00'], [61131, '2026-08-30', 'T07', 'Lácteos', 5, '4,48'], [61132, '2026-08-30', 'T18', 'CARNES', 1, '11,62']], {derecha: [4, 5]});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'chatgpt-vs-excel-100mil',
  id: 'EdwinO-ChatGPT100mil',
  manifest: manifest as Manifest,
  fondoBase: 'noche',
  escenas: {
    '01': {
      fondo: 'turquesa',
      bloques: [
        {en: 0, tipo: 'cifra', valor: '100 500', texto: 'filas de ventas · 20 tiendas · un año', color: 'amarillo'},
        {en: 'mismo', tipo: 'titulo', lineas: [{texto: 'CHATGPT vs EXCEL', color: 'blanco', tamano: 140}, {texto: '¿QUIÉN GANA?', color: 'amarillo', tamano: 190}]},
        {en: 'solo', capa: true, tipo: 'pildora', texto: '⚠️ Un solo dato cambió 2 de 5 respuestas', abajo: true},
      ],
    },
    '02': presentacion(9, {titulo: 'Quédate hasta el final', texto: 'Excel también tropezó… de una forma que seguramente te ha pasado.', icono: 'fluent-emoji:warning'}),
    '03': {
      fondo: 'indigo',
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'Subes el archivo y preguntas', items: [
          {fecha: 'Mar 2026', texto: 'ChatGPT para Excel (beta)', desde: 'complemento', icono: OPENAI},
          {fecha: 'May 2026', texto: 'En todos los planes, incluido el gratuito', desde: 'mayo', icono: 'fluent-emoji:unlocked'},
        ]},
        {en: 'pregunta', tipo: 'titulo', lineas: [{texto: '¿Podemos confiar', color: 'blanco', tamano: 120}, {texto: 'EN LO QUE CONCLUYE?', color: 'amarillo', tamano: 130}]},
      ],
    },
    '04': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Una cadena de supermercados'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:tienda-frutas', titulo: '20 tiendas · 8 categorías', texto: 'Cada fila: fecha, tienda, categoría, cantidad y precio', lado: 'izq'},
        {en: 'gerente', capa: true, tipo: 'pildora', texto: '📋 Ventas del año · 3 mejores tiendas · mejor categoría · mejor mes', abajo: true, tamano: 42},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Las 5 trampas escondidas', items: [
          {texto: '500 filas duplicadas', desde: 'quinientas', icono: 'fluent-emoji:repeat-button'},
          {texto: '302 devoluciones (cantidad negativa)', desde: 'trescientas', icono: 'fluent-emoji:minus'},
          {texto: '100 ventas sin precio', desde: 'cien', icono: 'fluent-emoji:white-large-square'},
          {texto: 'Categorías escritas de 24 formas', desde: 'veinticuatro', icono: 'fluent-emoji:label'},
          {texto: '1 precio ×100: 341 en vez de 3,41', desde: 'pequena', icono: 'fluent-emoji:bomb'},
        ]},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Las reglas', izq: {titulo: 'ChatGPT', icono: OPENAI, color: 'turquesa', items: [{texto: 'Plan gratuito · archivo adjunto', desde: 'gratuito', icono: '✓'}]},
          der: {titulo: 'Excel', icono: EXCEL, color: 'verde', desde: 'excel', items: [{texto: 'Microsoft 365', desde: 'excel+0.3'}]}},
        {en: 'python', capa: true, tipo: 'pildora', texto: '🐍 La respuesta correcta, calculada antes en Python', abajo: true},
      ],
    },
    '07': {
      paso: {n: 1, prefijo: 'RONDA', texto: 'ChatGPT'},
      bloques: [
        ...chatReal('Análisis del archivo', [{rol: 'ia', texto: 'He analizado el archivo ventas_100mil.csv completo: 100.500 registros… Ventas totales: $3.052.024,63. Sin duplicados exactos: $3.037.087,14.', desde: 'codigo', duracion: 3}]),
        {en: 'exactos', capa: true, tipo: 'pildora', texto: '✅ Los dos totales, exactos', abajo: true, sfx: 'sfx:exito'},
        {en: 'cuatro', tipo: 'lista', titulo: 'Encontró 4 de 5 trampas', items: [
          {texto: 'Duplicados ✓', desde: 'duplicados', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Devoluciones ✓', desde: 'devoluciones', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Precios vacíos ✓', desde: 'vacios', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Categorías mal escritas ✓', desde: 'escritas', icono: 'fluent-emoji:check-mark-button'},
        ]},
      ],
    },
    '08': {
      bloques: [
        ...chatReal('La frase que llamó mi atención', [{rol: 'ia', texto: 'Los precios disponibles no son negativos ni cero.', desde: 'precios', duracion: 1.5}]),
        {en: 'absurdos', tipo: 'hoja', hoja: {archivo: 'ventas_100mil.csv', hoja: 'ventas', columnas: 6, anchos: {A: 140, B: 190, C: 120, D: 170, E: 150, F: 150}, filas: 7, celdas: MUESTRA,
          resaltes: [{rango: 'A4:F4', desde: 'bebidas', color: '#E5197F'}], zoom: [{a: 'E4', desde: 'bebidas', escala: 1.5}], globos: [{a: 'F4', texto: '¡341! (valía 3,41)', desde: 'bebidas'}]}},
      ],
    },
    '09': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Lo que cambió una sola fila', izq: {titulo: 'ChatGPT dijo', icono: OPENAI, items: [{texto: 'Tiendas: T18 · T10 · T16', desde: 'diez'}, {texto: 'Mejor mes: agosto', desde: 'agosto'}]},
          der: {titulo: 'La verdad', icono: 'fluent-emoji:bullseye', desde: 'octavo', items: [{texto: 'Tiendas: T18 · T16 · T13 (T10 es 8.ª)', desde: 'octavo'}, {texto: 'Mejor mes: enero', desde: 'enero'}]}},
        {en: 'cambio', capa: true, tipo: 'pildora', texto: '1 fila entre 100 500 → 2 de 5 respuestas mal', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '10': {
      bloques: [
        ...chatReal('Le hice la pregunta correcta', [
          {rol: 'yo', texto: '¿Revisaste si hay precios fuera de lo normal para su categoría?', desde: 'pregunta', duracion: 2},
          {rol: 'ia', texto: 'No. En el análisis anterior revisé precios vacíos, precios negativos, cantidades negativas y duplicados, pero no hice una prueba estadística para detectar precios atípicos dentro de cada categoría.', desde: 'no', duracion: 3},
        ]),
        {en: 'quince', tipo: 'cifra', valor: '≈ 93 veces', texto: 'el precio normal de las bebidas: lo encontró en 15 s', color: 'verde'},
      ],
    },
    '11': {
      fondo: 'naranja',
      paso: {n: 2, prefijo: 'RONDA', texto: 'Excel'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'ventas_100mil.csv', hoja: 'ventas', columnas: 2, anchos: {A: 900, B: 200}, filas: 6,
          celdas: [{ref: 'A1', valor: 'ID,Fecha,Tienda,Categoria,Cantidad,Precio', desde: 0}, {ref: 'A2', valor: '1,2026-01-01,T07,Lácteos,6,4.48', desde: 0}, {ref: 'A3', valor: '2,2026-01-01,T15,Bebidas,9,3.21', desde: 0}],
          globos: [{a: 'A2', texto: '¡Todo en una sola columna!', desde: 'columna'}]}, hasta: 'separe'},
        {en: 'separe', tipo: 'hoja', hoja: {archivo: 'ventas_100mil.xlsx', hoja: 'ventas', columnas: 6, anchos: {A: 140, B: 190, C: 120, D: 170, E: 150, F: 150}, filas: 7,
          celdas: [...MUESTRA.map((c) => (c.ref.startsWith('F') && c.ref !== 'F1' ? {...c, valor: String(c.valor).replace(',', '.'), alinear: 'left' as const} : c)), {ref: 'H2', valor: 'Total:', desde: 'total', negrita: true}, {ref: 'I2', valor: 0, desde: 'cero', ...ROJO}],
          globos: [{a: 'F3', texto: 'Texto, no número', desde: 'texto'}]}},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'El arreglo', formula: '=VALOR.NUMERO(F2;".";",")', partes: [{texto: '"."', nota: 'El separador decimal del archivo', desde: 'separador'}]},
        {en: 'mejor', tipo: 'tarjeta', icono: 'fluent-emoji:gear', titulo: 'Mejor: Datos › desde texto o CSV', texto: 'Power Query con la configuración regional correcta.', color: 'azul'},
        {en: 'coincidio', capa: true, tipo: 'pildora', texto: '✅ Total: 3.052.024,63 (igual que ChatGPT)', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '13': {
      paso: {n: 2, prefijo: 'RONDA', texto: 'El valor más alto'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Una sola fórmula', formula: '=MAX(Ventas[Precio])', partes: [{texto: 'MAX', nota: '341 · la mediana es 3,84', desde: 'trescientos'}]},
        {en: 'buscar', tipo: 'formula', titulo: '¿Qué venta es?', formula: '=BUSCARX(MAX(Ventas[Precio]);Ventas[Precio];Ventas[ID])', partes: [{texto: 'Ventas[ID]', nota: '→ 61130', desde: 'segundo'}]},
        {en: 'estadistica', capa: true, tipo: 'pildora', texto: 'Sin estadística avanzada: solo mirar el valor más alto', abajo: true},
      ],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'ventas_100mil.xlsx', hoja: 'Analisis', columnas: 5, anchos: {A: 200, B: 240, C: 60, D: 200, E: 240}, filas: 6,
          celdas: [...tabla('A1', [['Tienda', 'Ventas'], ['T18', '159.554,07'], ['T16', '155.079,81'], ['T13', '154.094,40']], {derecha: [1], desde: 'agrupar'}),
            ...tabla('D1', [['Mes', 'Ventas'], ['enero', '262.547,45'], ['julio', '262.119,19'], ['agosto', '261.445,16']], {derecha: [1], desde: 'mes'})],
          fx: '=LET(ok;Ventas[Precio]<50;AGRUPARPOR(FILTRAR(Ventas[Tienda];ok);FILTRAR(Ventas[Cantidad]*Ventas[Precio];ok);SUMA;0;0;-2))', seleccion: [{celda: 'A1', desde: 0}]}},
        {en: 'exactamente', capa: true, tipo: 'pildora', texto: '✅ La misma verdad que calculé en Python', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Cuatro criterios', items: [
          {titulo: 'Tiempo', texto: 'ChatGPT: análisis completo en < 1 min', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
          {titulo: 'Precisión', texto: 'Los dos calcularon bien', icono: 'fluent-emoji:bullseye', desde: 'precision'},
          {titulo: 'Errores', texto: 'ChatGPT: el ×100 · Excel: el CSV', icono: 'fluent-emoji:warning', desde: 'errores'},
        ]},
        {en: 'calidad', capa: true, tipo: 'pildora', texto: 'Calidad: ChatGPT explica mejor · Excel deja ver cada número', abajo: true},
      ],
    },
    '16': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Errores ruidosos vs. silenciosos', izq: {titulo: 'Excel: total en 0', icono: 'fluent-emoji:loudspeaker', items: [{texto: 'Te obliga a revisar', desde: 'obliga', icono: '✓'}]},
          der: {titulo: 'IA: T10 segunda', icono: 'fluent-emoji:zipper-mouth-face', desde: 'silencioso', items: [{texto: 'Se ve razonable', desde: 'razonable', icono: '✗'}]}},
        {en: 'peligrosos', tipo: 'titulo', lineas: [{texto: 'Los silenciosos', color: 'blanco', tamano: 120}, {texto: 'SON LOS PELIGROSOS', color: 'amarillo', tamano: 140}]},
      ],
    },
    '17': {
      paso: {n: 'TRUCO', prefijo: '💡', texto: 'Pide un análisis de verdad'},
      bloques: [
        ...chatReal('El mensaje recomendado', [{rol: 'yo', texto: 'Antes de calcular, revisa duplicados, valores vacíos, valores negativos y valores fuera de lo normal en cada categoría. Después dime qué filas excluiste y por qué.', desde: 'calcular', duracion: 3}]),
      ],
    },
    '18': aporte('Mi regla con archivos grandes', 'Antes de creer un resultado, miro el valor más alto, el más bajo y el que más se repite.', [
      {en: 'tres', capa: true, tipo: 'pildora', texto: '=MAX() · =MIN() · =MODA() → la mitad de los errores aparecen solos', abajo: true, tamano: 42},
    ]),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Revisar los valores extremos', desde: 'extremos'}, {texto: 'Saber qué preguntarle a la IA', desde: 'preguntarle'}, {texto: 'Importar bien los datos', desde: 'importar'}],
          [{texto: 'Resumir a mano miles de filas', desde: 'resumir'}, {texto: 'Presentar la primera respuesta', desde: 'nunca'}], 'dejar'), en: 0},
      ],
    },
    '20': debate('¿Habrías notado el precio de 341?'),
    '21': canalYTienda('indigo'),
    '22': cierre('Nunca combines celdas antes de conocer este problema'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: '1 FILA', color: 'amarillo', tamano: 200}, {texto: 'ENTRE 100 000', color: 'blanco', tamano: 130}, {texto: 'CAMBIÓ TODO', color: 'amarillo', tamano: 150}], OPENAI),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'ventas.xlsx', anchos: [250, 300, 290], filas: 4, celdas: tablaV('A1', [['Tienda', 'Categoría', 'Precio'], ['T10', 'Bebidas', '341,00'], ['T07', 'Lácteos', '4,48']], {derecha: [2]}),
            notas: [{texto: '11 bebidas a 341 (valían 3,41)', desde: 'once', color: '#B3261E'}, {texto: 'T10: 2.ª → en realidad 8.ª', desde: 'octava'}, {texto: '=MAX() lo muestra en 1 segundo ✓', desde: 'maximo', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('turquesa'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'turquesa',
      escenas: {
        '01': gancho([{texto: 'LA PREGUNTA', color: 'blanco', tamano: 160}, {texto: 'QUE LO CAMBIÓ', color: 'amarillo', tamano: 160}], 'fluent-emoji:speech-balloon'),
        '02': escenaV([
          {en: 0, tipo: 'icono', icono: 'fluent-emoji:speech-balloon', texto: '«¿Revisaste precios fuera de lo normal?»', sub: 'Mi pregunta'},
          {en: 'respondio', tipo: 'icono', icono: OPENAI, texto: '«No. No hice una prueba para detectar precios atípicos.»', sub: 'Respuesta real de ChatGPT'},
          {en: 'quince', tipo: 'cifra', valor: '15 s', texto: 'para encontrar la venta mal digitada', color: 'verde', icono: 'fluent-emoji:stopwatch'},
          {en: 'faltaba', tipo: 'gancho', lineas: [{texto: 'SABER QUÉ', color: 'blanco', tamano: 150}, {texto: 'PEDIRLE', color: 'amarillo', tamano: 190}], icono: 'fluent-emoji:light-bulb'},
        ]),
        '03': ctaV('noche'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'CHATGPT', color: 'blanco', tamano: 130}, {texto: 'vs EXCEL', color: 'amarillo', tamano: 150}, {texto: '100 000 FILAS', color: 'blanco', tamano: 110}],
    fondo: 'noche',
    apoyoA: 'der',
    insignia: 'PRUEBA REAL',
    sticker: '¿QUIÉN GANA?',
    marco: '#3DD6C8',
    figura: OPENAI,
  },
};
