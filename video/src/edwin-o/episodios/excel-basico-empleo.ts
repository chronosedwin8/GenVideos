import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/excel-basico-empleo/manifest.json';
import m1 from '../../../public/edwin-o/excel-basico-empleo/short-1/manifest.json';
import m2 from '../../../public/edwin-o/excel-basico-empleo/short-2/manifest.json';
import {aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, veredicto} from './sinfiltros/ayudas';

/* Datos verificados: canales/edwin-o/episodios/excel-basico-empleo/codigo/datos_onet.md (O*NET OnLine · Lightcast · EE. UU. 2025) */
const XL = 'vscode-icons:file-type-excel';

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'excel-basico-empleo',
  id: 'EdwinO-ExcelEmpleo',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿EXCEL BÁSICO', color: 'blanco', tamano: 150}, {texto: 'ALCANZA?', color: 'amarillo', tamano: 200}]},
        {en: 'pedidas', tipo: 'cifra', valor: '3.211.598', texto: 'avisos de empleo que mencionan Excel (EE. UU., 2025)', color: 'verde'},
        {en: 'millones', capa: true, tipo: 'pildora', texto: '📊 Datos de 46,9 millones de avisos', abajo: true},
      ],
    },
    '02': presentacion(27, {titulo: 'Quédate hasta el final', texto: 'Cómo escribir Excel en tu hoja de vida para que sume.', icono: 'fluent-emoji:page-facing-up'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:classical-building', titulo: 'O*NET OnLine · Departamento de Trabajo de EE. UU.', texto: 'Tecnologías más pedidas, con datos de Lightcast', color: 'azul'},
        {en: 'cuarenta', tipo: 'cifra', valor: '46.885.153', texto: 'avisos de empleo únicos · 1 ene–31 dic 2025', color: 'azul'},
      ],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Del aviso a la entrevista', items: [
        {icono: 'fluent-emoji:page-facing-up', texto: 'Hoja de vida', desde: 'filtran'},
        {icono: 'lucide:filter', texto: 'Filtro de palabras clave', desde: 'palabras'},
        {icono: 'fluent-emoji:handshake', texto: 'La entrevista', desde: 'entrevista'},
      ]}],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Mismo cargo, dos hojas de vida',
          izq: {titulo: 'Persona A', icono: 'fluent-emoji:page-facing-up', color: 'rojo', items: [{texto: '«Excel básico»', desde: 'escribio', icono: '?'}]},
          der: {titulo: 'Persona B', icono: 'fluent-emoji:page-facing-up', color: 'verde', desde: 'otra', items: [{texto: '«Excel: tablas dinámicas, BUSCARX, Power Query»', desde: 'otra', icono: '✓'}]}},
        {en: 'significa', capa: true, tipo: 'pildora', texto: '«¿Qué significa para ti Excel básico?»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas del análisis', items: [
        {texto: 'Una fuente pública y verificable', desde: 'fuente', icono: 'fluent-emoji:classical-building'},
        {texto: 'Excel frente a Python, SQL y Power BI', desde: 'comparo', icono: 'fluent-emoji:balance-scale'},
        {texto: 'Lo que dicen y lo que NO dicen los datos', desde: 'separo', icono: 'fluent-emoji:warning'},
      ]}],
    },
    '07': {
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Avisos de empleo (EE. UU., 2025)', items: [{etiqueta: '1 · Microsoft Office', valor: 3421542}, {etiqueta: '2 · Excel', valor: 3211598}, {etiqueta: '4 · PowerPoint', valor: 1618650}, {etiqueta: '5 · Word', valor: 956468}]},
        {en: 'siete', capa: true, tipo: 'pildora', texto: 'Excel ≈ 6,8 % de todos los avisos', abajo: true},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Excel frente a las herramientas de moda', items: [{etiqueta: 'Excel', valor: 3211598}, {etiqueta: 'Python', valor: 814960}, {etiqueta: 'SQL', valor: 758250}, {etiqueta: 'SAP', valor: 534138}, {etiqueta: 'Power BI', valor: 357898}, {etiqueta: 'Tableau', valor: 278034}]},
        {en: 'decir', capa: true, tipo: 'pildora', texto: 'Excel: ×3,9 Python · ×9 Power BI', abajo: true},
      ],
    },
    '09': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Lo que los datos NO dicen', items: [
        {texto: 'Son avisos de Estados Unidos', desde: 'unidos', icono: 'fluent-emoji:world-map'},
        {texto: 'Dicen «Excel», no qué nivel', desde: 'nivel', icono: 'fluent-emoji:red-question-mark'},
        {texto: 'Aparecer en un aviso no garantiza el empleo', desde: 'garantice', icono: 'fluent-emoji:warning'},
      ]}],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Un Excel básico sólido', items: [
          {icono: 'fluent-emoji:artist-palette', texto: 'Formato', desde: 'formato'},
          {icono: 'fluent-emoji:plus', texto: 'SUMA · PROMEDIO · CONTAR', desde: 'suma'},
          {icono: 'fluent-emoji:thinking-face', texto: 'SI · CONTAR.SI · SUMAR.SI', desde: 'funcion'},
          {icono: 'fluent-emoji:magnifying-glass-tilted-left', texto: 'BUSCARX', desde: 'buscar'},
          {icono: 'lucide:filter', texto: 'Filtrar y ordenar', desde: 'filtrar'},
          {icono: 'fluent-emoji:bar-chart', texto: 'Tablas y gráficos', desde: 'graficos'},
        ]},
        {en: 'fuego', capa: true, tipo: 'pildora', texto: 'Prueba de fuego: limpiar una tabla y sacar el total por mes', abajo: true},
      ],
    },
    '11': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Lo que te diferencia', items: [
        {texto: 'Tablas dinámicas', desde: 'dinamicas', icono: 'fluent-emoji:counterclockwise-arrows-button'},
        {texto: 'Power Query', desde: 'power', icono: 'fluent-emoji:inbox-tray'},
        {texto: 'FILTRAR, UNICOS, AGRUPARPOR', desde: 'modernas', icono: XL},
        {texto: 'Validación de datos', desde: 'validacion', icono: 'fluent-emoji:shield'},
        {texto: 'Revisar si un resultado tiene sentido', desde: 'sentido', icono: 'fluent-emoji:brain'},
      ]}],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Saber Excel = saber revisar a la IA',
          izq: {titulo: 'La IA escribe', icono: 'logos:openai-icon', color: 'azul', items: [{texto: 'Fórmulas, Power Query, macros', desde: 'escribio', icono: '✓'}]},
          der: {titulo: 'Lo que detectó quien sabía', icono: 'fluent-emoji:man-detective', color: 'naranja', desde: 'errores', items: [{texto: 'Una fecha vacía', desde: 'fecha', icono: '!'}, {texto: '1.050 → 1,05', desde: 'cincuenta', icono: '!'}, {texto: 'Una zona duplicada', desde: 'zona', icono: '!'}]}},
      ],
    },
    '13': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Demanda', texto: 'Excel: 2.º de 176 tecnologías', icono: XL, desde: 'demanda'},
        {titulo: 'Comparación', texto: '≈ 4 veces Python', icono: 'logos:python', desde: 'comparacion'},
        {titulo: 'Lo que falta', texto: 'El nivel que piden', icono: 'fluent-emoji:red-question-mark', desde: 'falta'},
        {titulo: 'La diferencia', texto: 'Ir más allá y saber revisar', icono: 'fluent-emoji:trophy', desde: 'diferencia'},
      ]}],
    },
    '14': {
      bloques: [{en: 0, tipo: 'errores', titulo: 'En tu hoja de vida', items: [{mal: 'Excel básico', bien: 'Excel: tablas dinámicas, BUSCARX, Power Query, tablas y gráficos', desde: 'ejemplo'}]}],
    },
    '15': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Demuéstralo', items: [
        {texto: 'Un archivo de ejemplo con datos públicos', desde: 'archivo', icono: 'fluent-emoji:file-folder'},
        {texto: 'Una tabla dinámica y un gráfico', desde: 'dinamica', icono: 'fluent-emoji:bar-chart'},
        {texto: 'Certificación Microsoft Office Specialist (opcional)', desde: 'certificacion', icono: 'fluent-emoji:sports-medal'},
      ]}],
    },
    '16': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'La ruta', items: [
        {texto: 'Un básico sólido', desde: 'primero', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Tablas dinámicas y Power Query', desde: 'segundo', icono: 'fluent-emoji:keycap-2'},
        {texto: 'El hábito de revisar', desde: 'tercero', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Power BI, SQL o Python según tu área', desde: 'cuarto', icono: 'fluent-emoji:keycap-4'},
      ]}],
    },
    '17': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'comparar', titulo: '¿Alcanza con Excel básico?',
        izq: {titulo: 'Para entrar', icono: 'fluent-emoji:door', color: 'verde', items: [{texto: 'Puede que sí', desde: 'entrar', icono: '✓'}]},
        der: {titulo: 'Para destacar', icono: 'fluent-emoji:trophy', color: 'rojo', desde: 'destacar', items: [{texto: 'No', desde: 'destacar', icono: '✗'}]}}],
    },
    '18': aporte('Llega con un archivo', 'A mis estudiantes les pido que lleguen a la entrevista con un archivo hecho por ellos.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Dominar bien lo básico', desde: 'dominar'}, {texto: 'Subir al nivel intermedio', desde: 'intermedio'}, {texto: 'Demostrarlo con archivos', desde: 'demostrarlo'}],
          [{texto: 'Escribir solo «Excel básico»', desde: 'escribir'}, {texto: 'Creer que la IA te ahorra aprender', desde: 'creer'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Cambia la línea de Excel de tu hoja de vida por 4 cosas concretas que sabes hacer.', color: 'magenta'}],
    },
    '21': debate('¿Te pidieron Excel en una entrevista?'),
    '22': canalYTienda('naranja'),
    '23': cierre('Dashboards: ¿útiles o bonitos?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: 'EXCEL', color: 'amarillo', tamano: 210}, {texto: '×4', color: 'blanco', tamano: 220}, {texto: 'PYTHON', color: 'blanco', tamano: 170}], XL, 'en avisos de empleo'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Avisos · EE. UU. 2025', items: [
            {texto: 'Excel: 3,2 millones (2.º lugar)', desde: 'aparece', icono: XL},
            {texto: 'Python: 815 mil', desde: 'python', icono: 'logos:python'},
            {texto: 'Power BI: 358 mil', desde: 'power', icono: 'fluent-emoji:bar-chart'},
            {texto: 'Los avisos no dicen qué nivel', desde: 'nivel', icono: 'fluent-emoji:red-question-mark'},
          ]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: '«EXCEL', color: 'blanco', tamano: 190}, {texto: 'BÁSICO»', color: 'amarillo', tamano: 190}, {texto: 'NO DICE NADA', color: 'blanco', tamano: 130}], 'fluent-emoji:page-facing-up'),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: 'Antes', texto: '«Excel básico»', icono: 'fluent-emoji:cross-mark', color: 'rojo'},
            abajo: {titulo: 'Después', texto: 'Tablas dinámicas · BUSCARX · Power Query · gráficos', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'escribe'}},
          {en: 'archivo', capa: true, tipo: 'pildora', texto: 'Y lleva un archivo hecho por ti', abajo: true},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿EXCEL', color: 'blanco', tamano: 170}, {texto: 'BÁSICO', color: 'amarillo', tamano: 190}, {texto: 'ALCANZA?', color: 'blanco', tamano: 170}],
    fondo: 'naranja',
    apoyoA: 'izq',
    insignia: '46,9 M DE AVISOS',
    sticker: '×4 Python',
    marco: '#1E9E4A',
    filas: [['Herramienta', 'Avisos'], ['Excel', '3.211.598'], ['Python', '814.960'], ['Power BI', '357.898']],
    resaltarFila: 1,
  },
};
