import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/fin-cursos-excel/manifest.json';
import m1 from '../../../public/edwin-o/fin-cursos-excel/short-1/manifest.json';
import m2 from '../../../public/edwin-o/fin-cursos-excel/short-2/manifest.json';
import {aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, veredicto} from './sinfiltros/ayudas';

/* Prueba real: canales/edwin-o/episodios/fin-cursos-excel/codigo/resultados_chatgpt.md · atajos verificados en olvidate-del-mouse/codigo/atajos_com.txt */

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'fin-cursos-excel',
  id: 'EdwinO-FinCursos',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿SE ACABARON', color: 'blanco', tamano: 150}, {texto: 'LOS CURSOS?', color: 'amarillo', tamano: 180}]},
        {en: 'cuatro', tipo: 'cifra', valor: '4 de 7', texto: 'respuestas correctas de ChatGPT', color: 'naranja'},
        {en: 'seguridad', capa: true, tipo: 'pildora', texto: 'Y las 3 que falló, con total seguridad', abajo: true},
      ],
    },
    '02': presentacion(31, {titulo: 'Quédate hasta el final', texto: 'Cómo aprender con IA sin que te enseñe cosas que no funcionan.', icono: 'fluent-emoji:graduation-cap'}),
    '03': {
      bloques: [{en: 0, tipo: 'cronologia', titulo: 'La IA entra a Excel', items: [
        {fecha: 'mar 2026', texto: 'ChatGPT para Excel (beta)', desde: 'marzo', icono: 'logos:openai-icon'},
        {fecha: 'may 2026', texto: 'En todos los planes', desde: 'mayo', icono: 'fluent-emoji:check-mark-button'},
        {fecha: 'Hoy', texto: 'Preguntas desde la misma hoja', desde: 'hoja', icono: 'vscode-icons:file-type-excel'},
      ]}],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: '¿Dónde poner el tiempo y el dinero?', items: [
        {icono: 'fluent-emoji:student', texto: 'Quien aprende', desde: 'persona'},
        {icono: 'fluent-emoji:office-building', texto: 'La empresa que capacita', desde: 'empresa'},
        {icono: 'fluent-emoji:man-teacher', texto: 'Qué deben enseñar los cursos', desde: 'ensenar'},
      ]}],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:student', titulo: 'Excel en español · teclado latinoamericano', texto: 'Como la mayoría en nuestra región', color: 'azul'},
        {en: 'tomar', capa: true, tipo: 'pildora', texto: '«¿Para qué un curso, si le pregunto todo a la IA?»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: '7 preguntas de la primera semana', desde: 'siete', icono: 'fluent-emoji:keycap-7'},
        {texto: 'Chat nuevo · plan gratuito', desde: 'gratuito', icono: 'logos:openai-icon'},
        {texto: 'Calificadas con lo que probé tecla por tecla', desde: 'calificar', icono: 'fluent-emoji:keyboard'},
      ]}],
    },
    '07': {
      bloques: [...chatReal('chatgpt.com · plan gratuito', [
        {rol: 'yo', texto: 'Uso Excel 365 en español con teclado latinoamericano. ¿Cuál es el atajo para: 1) relleno rápido, 2) solo celdas visibles, 3) fecha de hoy, 4) rellenar hacia abajo, 5) negrita, 6) filtro? Y 7) la fórmula para contar ventas de Norte en B2:B100.', desde: 'pregunta', duracion: 3},
      ])],
    },
    '08': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'Lo que acertó ✓', items: [
        {titulo: 'Ctrl + J', texto: 'Rellenar hacia abajo', icono: 'fluent-emoji:check-mark-button', desde: 'abajo'},
        {titulo: 'Ctrl + N', texto: 'Negrita', icono: 'fluent-emoji:check-mark-button', desde: 'negrita'},
        {titulo: 'Ctrl + Shift + L', texto: 'Filtro', icono: 'fluent-emoji:check-mark-button', desde: 'filtro'},
        {titulo: '=CONTAR.SI(B2:B100;"Norte")', texto: 'La fórmula', icono: 'fluent-emoji:check-mark-button', desde: 'formula'},
      ]}],
    },
    '09': {
      bloques: [
        ...chatReal('La respuesta', [{rol: 'ia', texto: 'Relleno rápido: Ctrl + E\nSeleccionar solo celdas visibles: Alt + ;\nInsertar la fecha de hoy: Ctrl + ;', desde: 0}]),
        {en: 'ingles', tipo: 'errores', titulo: 'Probado en Excel en español', items: [
          {mal: 'Ctrl + E → selecciona todo', bien: 'Ctrl + Shift + E', desde: 'todo'},
          {mal: 'Alt + ; → no hace nada', bien: 'Alt + ,', desde: 'nada'},
          {mal: 'Ctrl + ; → no hace nada', bien: 'Ctrl + ,', desde: 'funcionan'},
        ]},
      ],
    },
    '10': {
      bloques: [{en: 0, tipo: 'lista', titulo: '¿Por qué falló?', items: [
        {texto: 'Casi todo en internet está en inglés', desde: 'internet', icono: 'fluent-emoji:globe-with-meridians'},
        {texto: 'El idioma de Excel cambia atajos', desde: 'idioma', icono: 'vscode-icons:file-type-excel'},
        {texto: 'El teclado latinoamericano mueve el «;»', desde: 'teclado', icono: 'fluent-emoji:keyboard'},
      ]}, {en: 'conversacion', capa: true, tipo: 'pildora', texto: 'Una sola conversación: lo que pasó, no una regla', abajo: true}],
    },
    '11': {
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:warning', titulo: 'Mismo formato, misma seguridad', texto: 'Ningún «quizás», ningún «revisa tu versión». Solo el aviso genérico al pie.', color: 'rojo'}],
    },
    '12': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Lo que vimos en toda la serie', items: [
        {texto: 'Fórmula que perdía ventas con hora', desde: 'formulas', icono: 'fluent-emoji:warning'},
        {texto: 'Una fecha vacía sin aviso', desde: 'fecha', icono: 'fluent-emoji:warning'},
        {texto: '1.050 → 1,05', desde: 'cincuenta', icono: 'fluent-emoji:warning'},
        {texto: 'Una zona duplicada por una minúscula', desde: 'zona', icono: 'fluent-emoji:warning'},
      ]}],
    },
    '13': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Tiempo', texto: 'Segundos', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
        {titulo: 'Precisión', texto: '4 de 7', icono: 'fluent-emoji:bullseye', desde: 'precision'},
        {titulo: 'Errores', texto: '3, sin señal de duda', icono: 'fluent-emoji:warning', desde: 'errores'},
        {titulo: 'Calidad', texto: 'Explicación clara, dato sin verificar', icono: 'fluent-emoji:memo', desde: 'calidad'},
      ]}],
    },
    '14': {
      bloques: [{en: 0, tipo: 'comparar', titulo: '¿Se acabaron los cursos?',
        izq: {titulo: 'Cursos de solo recetas', icono: 'fluent-emoji:cross-mark', color: 'rojo', items: [{texto: 'La IA da recetas gratis y al instante', desde: 'recetas', icono: '✗'}]},
        der: {titulo: 'Cursos que enseñan a entender y verificar', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'entender', items: [{texto: 'Valen más que antes', desde: 'valen', icono: '✓'}]}}],
    },
    '15': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Lo que debe enseñar un buen curso', items: [
        {texto: 'Conceptos: tablas, tipos de datos, referencias', desde: 'conceptos', icono: 'fluent-emoji:brain'},
        {texto: 'Leer fórmulas y código', desde: 'leer', icono: 'fluent-emoji:open-book'},
        {texto: 'Verificar con datos de prueba', desde: 'verificar', icono: 'fluent-emoji:test-tube'},
        {texto: 'Práctica con archivos reales', desde: 'practica', icono: 'fluent-emoji:file-folder'},
        {texto: 'La IA como ayudante', desde: 'ayudante', icono: 'fluent-emoji:robot'},
      ]}],
    },
    '16': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Aprender con IA, bien', items: [
        {texto: 'Dile tu versión e idioma', desde: 'version', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Pídele que explique por qué', desde: 'explique', icono: 'fluent-emoji:keycap-2'},
        {texto: 'Prueba todo en tu Excel', desde: 'prueba', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Pídele ejercicios y que te corrija', desde: 'ejercicios', icono: 'fluent-emoji:keycap-4'},
      ]}],
    },
    '17': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'El nuevo papel del profesor', items: [
        {icono: 'fluent-emoji:compass', texto: 'Guiar', desde: 'guiar'},
        {icono: 'fluent-emoji:magnifying-glass-tilted-left', texto: 'Revisar', desde: 'revisar'},
        {icono: 'fluent-emoji:hammer-and-wrench', texto: 'Diseñar práctica', desde: 'disenar'},
      ]}, {en: 'necesario', capa: true, tipo: 'pildora', texto: 'Menos recetas, más criterio', abajo: true}],
    },
    '18': aporte('La IA en mis clases', 'No la prohíbo: pido que la usen y que luego me demuestren en Excel que su respuesta es correcta.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Aprender conceptos', desde: 'conceptos'}, {texto: 'Verificar en tu Excel', desde: 'verificar'}, {texto: 'Práctica con archivos reales', desde: 'practicar'}, {texto: 'La IA como ayudante', desde: 'ayudante'}],
          [{texto: 'Aprender solo recetas', desde: 'pasos'}, {texto: 'Creerle a la IA sin probar', desde: 'creerle'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Hazle a tu IA las mismas 6 preguntas de atajos y pruébalos en tu Excel. ¿Cuántos acertó?', color: 'magenta'}],
    },
    '21': debate('¿Curso o IA?'),
    '22': canalYTienda('noche'),
    '23': cierre('El próximo experimento de Excel sin filtros'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: '7 PREGUNTAS', color: 'blanco', tamano: 160}, {texto: '3 MAL', color: 'amarillo', tamano: 220}], 'logos:openai-icon'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Lo que dijo ChatGPT', items: [
            {texto: 'Negrita, filtro, rellenar y CONTAR.SI ✓', desde: 'acerto', icono: 'fluent-emoji:check-mark-button'},
            {texto: 'Relleno rápido: Ctrl+E ✗ (es Ctrl+Shift+E)', desde: 'pero', icono: 'fluent-emoji:cross-mark'},
            {texto: 'Visibles: Alt+; ✗ (es Alt+,)', desde: 'celdas', icono: 'fluent-emoji:cross-mark'},
            {texto: 'Fecha: Ctrl+; ✗ (es Ctrl+,)', desde: 'fecha', icono: 'fluent-emoji:cross-mark'},
          ]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: 'APRENDE', color: 'blanco', tamano: 180}, {texto: 'CON IA', color: 'amarillo', tamano: 200}, {texto: 'SIN ENGAÑOS', color: 'blanco', tamano: 140}], 'fluent-emoji:graduation-cap'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: '4 pasos', items: [
            {texto: 'Dile tu versión e idioma', desde: 'version', icono: 'fluent-emoji:keycap-1'},
            {texto: 'Pídele que explique por qué', desde: 'explique', icono: 'fluent-emoji:keycap-2'},
            {texto: 'Prueba todo en tu Excel', desde: 'prueba', icono: 'fluent-emoji:keycap-3'},
            {texto: 'Pídele ejercicios', desde: 'ejercicios', icono: 'fluent-emoji:keycap-4'},
          ]},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿EL FIN', color: 'blanco', tamano: 170}, {texto: 'DE LOS', color: 'blanco', tamano: 140}, {texto: 'CURSOS?', color: 'amarillo', tamano: 190}],
    fondo: 'noche',
    apoyoA: 'der',
    insignia: 'PRUEBA REAL',
    sticker: 'ChatGPT: 4 de 7',
    marco: '#E5197F',
    figura: 'fluent-emoji:graduation-cap',
  },
};
