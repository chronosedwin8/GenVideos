import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/adios-formulas-chatgpt/manifest.json';
import m1 from '../../../public/edwin-o/adios-formulas-chatgpt/short-1/manifest.json';
import m2 from '../../../public/edwin-o/adios-formulas-chatgpt/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Experimento real del 28 nov 2026 (chatgpt.com, plan gratuito) + pruebas en Excel por COM: canales/edwin-o/episodios/adios-formulas-chatgpt/codigo/ */
const OPENAI = 'logos:openai-icon';
const F1 = '=SUMAR.SI.CONJUNTO(C2:C9;B2:B9;"Ana";A2:A9;">="&FECHA(2026;3;1);A2:A9;"<="&FECHA(2026;3;15))';
const F1_BIEN = '=SUMAR.SI.CONJUNTO(C2:C9;B2:B9;"Ana";A2:A9;">="&FECHA(2026;3;1);A2:A9;"<"&FECHA(2026;3;16))';
const VENTAS = {archivo: 'Ventas.xlsx', hoja: 'Marzo', columnas: 4, anchos: {A: 280, B: 150, C: 150, D: 260}, filas: 11};
const filas = (hora: boolean) => tabla('A1', [['Fecha', 'Vendedor', 'Monto'],
  ['28/02/2026 00:00', 'Ana', 500], ['01/03/2026 00:00', 'Ana', 300], ['08/03/2026 00:00', 'Luis', 900], ['10/03/2026 00:00', 'Ana', 450],
  ['15/03/2026 00:00', 'Ana', 200], ...(hora ? [['15/03/2026 15:00', 'Ana', 1000]] : []), ['16/03/2026 00:00', 'Ana', 700]], {derecha: [2]});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'adios-formulas-chatgpt',
  id: 'EdwinO-AdiosFormulas',
  manifest: manifest as Manifest,
  fondoBase: 'turquesa',
  escenas: {
    '01': {
      fondo: 'morado',
      bloques: [
        {en: 0, tipo: 'formula', titulo: '¿Para qué memorizar esto?', formula: F1, escribir: true},
        {en: 'pregunta', tipo: 'titulo', lineas: [{texto: '¿ADIÓS A LAS', color: 'blanco', tamano: 150}, {texto: 'FÓRMULAS?', color: 'amarillo', tamano: 210}]},
        {en: 'seis', capa: true, tipo: 'pildora', texto: '🧪 6 problemas reales · 6 pruebas en Excel', abajo: true},
      ],
    },
    '02': presentacion(3, {titulo: 'Quédate hasta el final', texto: 'La misma pregunta, dos fórmulas distintas… y solo una funciona siempre.', icono: 'fluent-emoji:repeat-button'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'La IA ya vive dentro de Excel', items: [
          {fecha: 'Ene 2026', texto: 'Copilot con modo agente en Excel', desde: 'vive', icono: 'fluent-emoji:robot'},
          {fecha: 'Abr 2026', texto: 'Funciones de agente por defecto en Microsoft 365', desde: 'abril', icono: 'fluent-emoji:gear'},
          {fecha: '2026', texto: 'ChatGPT para Excel (complemento)', desde: 'complemento', icono: OPENAI},
        ]},
        {en: 'escribir', capa: true, tipo: 'pildora', texto: '✍️ Escribir una fórmula ya no requiere saber escribirla', abajo: true},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Antes', icono: 'fluent-emoji:books', items: [{texto: 'Memorizar el orden de los argumentos', desde: 'memorizar'}]},
          der: {titulo: 'Ahora', icono: OPENAI, desde: 'ahora', items: [{texto: 'Pedirla en español', desde: 'espanol'}]}},
        {en: 'sentido', tipo: 'titulo', lineas: [{texto: '¿Qué sentido tiene', color: 'blanco', tamano: 110}, {texto: 'ESTUDIAR FÓRMULAS?', color: 'amarillo', tamano: 140}]},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Seis problemas de oficina'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:sala-computo', titulo: 'Seis problemas de cualquier oficina', lado: 'izq'},
        {en: 'total', tipo: 'cuadricula', items: [
          {icono: 'fluent-emoji:money-bag', texto: 'Ventas de Ana (quincena)', desde: 'total'},
          {icono: 'fluent-emoji:calendar', texto: 'Días hábiles sin festivos', desde: 'habiles'},
          {icono: 'fluent-emoji:e-mail', texto: 'Dominio del correo', desde: 'dominio'},
          {icono: 'fluent-emoji:birthday-cake', texto: 'Edad exacta', desde: 'edad'},
          {icono: 'fluent-emoji:label', texto: 'Precio o «No existe»', desde: 'precio'},
          {icono: 'fluent-emoji:bar-chart', texto: 'Promedio con vacías = 0', desde: 'promedio'},
        ]},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Reglas del experimento', items: [
          {texto: 'ChatGPT, plan gratuito', desde: 'gratuito', icono: OPENAI},
          {texto: 'Un solo mensaje con los 6 casos', desde: 'mensaje', icono: 'fluent-emoji:envelope'},
          {texto: '«Dame solo la fórmula»', desde: 'instruccion', icono: 'fluent-emoji:speech-balloon'},
          {texto: 'Prueba en Excel con casos difíciles', desde: 'dificiles', icono: 'vscode-icons:file-type-excel'},
        ]},
        {en: 'facil', capa: true, tipo: 'pildora', texto: '⚠️ Una fórmula no se prueba con el caso fácil', abajo: true},
      ],
    },
    '07': {
      bloques: [
        ...chatReal('Seis fórmulas en segundos', [
          {rol: 'ia', texto: '1. =SUMAR.SI.CONJUNTO(…)\n2. =DIAS.LAB(A2;B2;F2:F10)\n3. =DERECHA(A2;LARGO(A2)-ENCONTRAR("@";A2))\n4. =SIFECHA(A2;HOY();"Y")\n5. =SI.ERROR(BUSCARX(…);"No existe")\n6. =PROMEDIO(A2:A100)*(CONTAR(A2:A100)/FILAS(A2:A100))', desde: 'respondio', duracion: 4},
        ]),
        {en: 'perfecto', capa: true, tipo: 'pildora', texto: '👀 A primera vista, todo perfecto', abajo: true},
      ],
    },
    '08': {
      fondo: 'morado',
      paso: {n: 1, prefijo: 'PRUEBA', texto: 'La quincena de Ana'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...VENTAS, celdas: [...filas(false), {ref: 'D2', valor: 'Total de Ana', desde: 0, negrita: true}, {ref: 'D3', valor: 950, desde: 0, hasta: 'agregue', alinear: 'right', ...VERDE}]}, hasta: 'agregue'},
        {en: 'agregue', tipo: 'hoja', hoja: {...VENTAS, celdas: [...filas(true), {ref: 'D2', valor: 'Total de Ana', desde: 0, negrita: true}, {ref: 'D3', valor: 1050, desde: 'dio', alinear: 'right', ...ROJO}],
          fx: F1, seleccion: [{celda: 'D3', desde: 0}], resaltes: [{rango: 'A7:C7', desde: 'tres', color: '#E5197F'}],
          globos: [{a: 'C7', texto: '15/03 a las 15:00 · 1.000', desde: 'tres'}, {a: 'D3', texto: 'Real: 2.050', desde: 'real'}]}},
        {en: 'aviso', capa: true, tipo: 'pildora', texto: '🤫 Quedó por fuera… sin ningún aviso', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:reloj-pared', titulo: '«15 de marzo» = 15/03 a las 00:00', texto: 'Todo lo que pasa después de la medianoche ya es MAYOR', lado: 'izq'},
        {en: 'segura', tipo: 'formula', titulo: 'La versión segura', formula: F1_BIEN, partes: [{texto: '"<"&FECHA(2026;3;16)', nota: 'Menor que el 16: incluye todo el día 15', desde: 'dieciseis'}]},
      ],
    },
    '10': {
      bloques: [
        ...chatReal('Otro chat · pregunta de principiante', [
          {rol: 'yo', texto: 'como saco en excel cuanto vendio ana en la primera quincena de marzo', desde: 'pregunte', duracion: 2},
          {rol: 'ia', texto: '=SUMAR.SI.CONJUNTO(C2:C50;B2:B50;"Ana";A2:A50;">="&FECHA(2026;3;1);A2:A50;"<"&FECHA(2026;3;16))\nFECHA(2026;3;16): límite exclusivo para incluir hasta el 15 de marzo.', desde: 'recordo', duracion: 3},
        ]),
        {en: 'memoria', capa: true, tipo: 'pildora', texto: '🧠 Recordó el chat anterior (memoria activada)', abajo: true},
        {en: 'misma', tipo: 'comparar', izq: {titulo: 'Versión 1', icono: 'fluent-emoji:cross-mark', items: [{texto: '"<="&FECHA(2026;3;15)', desde: 'misma'}, {texto: 'Falla con la hora', desde: 'falla'}]},
          der: {titulo: 'Versión 2', icono: 'fluent-emoji:check-mark-button', desde: 'otra', items: [{texto: '"<"&FECHA(2026;3;16)', desde: 'otra'}]}},
        {en: 'entiendes', capa: true, tipo: 'pildora', texto: '¿Cuál te tocó? Solo lo sabes si entiendes la fórmula', abajo: true},
      ],
    },
    '11': {
      paso: {n: '2 · 3', prefijo: 'PRUEBAS', texto: 'Días hábiles y dominio'},
      bloques: [
        {en: 0, tipo: 'cifra', valor: '19', texto: '=DIAS.LAB(A2;B2;F2:F10) · 2 al 27 de marzo con 1 festivo', color: 'verde', sfx: 'sfx:ding'},
        {en: 'dominio', tipo: 'hoja', hoja: {archivo: 'Correos.xlsx', hoja: 'Lista', columnas: 2, anchos: {A: 420, B: 320}, filas: 6,
          celdas: [...tabla('A1', [['Correo', 'Dominio'], ['maria.lopez@empresa.com', 'empresa.com'], ['juan@correo.edu.co', 'correo.edu.co']], {desde: 'dominio'}),
            {ref: 'A4', valor: 'sin-arroba.com', desde: 'arroba'}, {ref: 'B4', valor: '#¡VALOR!', desde: 'arroba', ...ROJO}],
          fx: '=DERECHA(A2;LARGO(A2)-ENCONTRAR("@";A2))', seleccion: [{celda: 'B2', desde: 0}], globos: [{a: 'B4', texto: 'Dato para limpiar', desde: 'limpiar'}]}},
      ],
    },
    '12': {
      paso: {n: 4, prefijo: 'PRUEBA', texto: 'La función que Excel esconde'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Edad exacta', formula: '=SIFECHA(A2;HOY();"Y")', partes: [{texto: 'SIFECHA', nota: 'No aparece en la lista de funciones de Excel', desde: 'muestra'}, {texto: '"Y"', nota: 'Años cumplidos', desde: 'edad#2'}]},
        {en: 'mucha', capa: true, tipo: 'pildora', texto: '🏅 Aquí ChatGPT sabe más que mucha gente', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '13': {
      paso: {n: 5, prefijo: 'PRUEBA', texto: 'Precio o «No existe»'},
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'ChatGPT', icono: OPENAI, items: [{texto: '`=SI.ERROR(BUSCARX(A2;Precios!A:A;Precios!B:B);"No existe")`', desde: 'funciona', icono: '✓'}, {texto: 'Esconde CUALQUIER error', desde: 'esconde'}]},
          der: {titulo: 'Detalle de oficio', icono: 'fluent-emoji:light-bulb', desde: 'oficio', items: [{texto: '`=BUSCARX(A2;Precios!A:A;Precios!B:B;"No existe")`', desde: 'argumento'}]}},
      ],
    },
    '14': {
      paso: {n: 6, prefijo: 'PRUEBA', texto: 'El promedio raro'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La fórmula de ChatGPT: 6,06 ✓', formula: '=PROMEDIO(A2:A100)*(CONTAR(A2:A100)/FILAS(A2:A100))'},
        {en: 'desarmas', tipo: 'formula', titulo: 'Es lo mismo que…', formula: '=SUMA(A2:A100)/FILAS(A2:A100)', partes: [{texto: 'SUMA(A2:A100)', nota: '600', desde: 'sumar'}, {texto: 'FILAS(A2:A100)', nota: '99 filas → 6,06', desde: 'filas'}]},
        {en: 'vacia', tipo: 'errores', titulo: 'Con la columna vacía · y el atajo', items: [
          {mal: 'Su fórmula: #¡DIV/0!', bien: 'La simple: 0', desde: 'vacia'},
          {mal: '=PROMEDIOA(…) → 200', bien: 'También ignora las vacías', desde: 'atajo'},
        ]},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
          {titulo: 'Tiempo', texto: '6 fórmulas en segundos', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
          {titulo: 'Precisión', texto: '6 de 6 en el caso normal', icono: 'fluent-emoji:bullseye', desde: 'precision'},
          {titulo: 'Errores', texto: '2 casos límite: la hora y la columna vacía', icono: 'fluent-emoji:warning', desde: 'errores'},
        ]},
        {en: 'calidad', capa: true, tipo: 'pildora', texto: 'Calidad: 1 fórmula complicada de más · 1 que esconde errores', abajo: true},
      ],
    },
    '16': aporte('En mis clases', 'Quien entiende la fórmula la adapta en un minuto. Quien solo la copió, vuelve a empezar desde cero.'),
    '17': {
      bloques: [
        {...veredicto([{texto: 'Pedir con precisión', desde: 'pedir'}, {texto: 'Leer la fórmula', desde: 'leer'}, {texto: 'Probar con casos difíciles', desde: 'probarla'}],
          [{texto: 'Memorizar la sintaxis de cada función', desde: 'memorizar'}], 'memorizar'), en: 0},
      ],
    },
    '18': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'lista', titulo: '4 preguntas para toda fórmula de IA', items: [
          {texto: '¿Y si la fecha trae hora?', desde: 'hora', icono: 'fluent-emoji:alarm-clock'},
          {texto: '¿Y si la celda está vacía?', desde: 'vacia', icono: 'fluent-emoji:white-large-square'},
          {texto: '¿Y si el dato no existe?', desde: 'existe', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
          {texto: '¿Hay una forma más simple?', desde: 'simple', icono: 'fluent-emoji:light-bulb'},
        ]},
      ],
    },
    '19': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Plantilla para pedir una fórmula', items: [
          {titulo: '1. Tu Excel', texto: 'Versión e idioma (separador ;)', icono: 'vscode-icons:file-type-excel', desde: 'primero'},
          {titulo: '2. Los datos', texto: 'Columnas y filas exactas', icono: 'fluent-emoji:card-index-dividers', desde: 'segundo'},
          {titulo: '3. La regla', texto: '«Incluidos ambos días, aunque traiga hora»', icono: 'fluent-emoji:straight-ruler', desde: 'tercero'},
        ]},
        {en: 'cuarto', capa: true, tipo: 'pildora', texto: '4. Un ejemplo con el resultado esperado → compruebas en 1 segundo', abajo: true},
      ],
    },
    '20': debate('¿Memorizar fórmulas o aprender a revisarlas?'),
    '21': canalYTienda('morado'),
    '22': cierre('¿Por qué Excel cambia tus fechas?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'morado',
      escenas: {
        '01': gancho([{texto: 'LA FÓRMULA', color: 'blanco', tamano: 150}, {texto: 'QUE PIERDE', color: 'amarillo', tamano: 160}, {texto: 'VENTAS', color: 'amarillo', tamano: 190}], OPENAI),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Ventas.xlsx', anchos: [420, 200, 210], filas: 6,
            celdas: [...tablaV('A1', [['Fecha', 'Vend.', 'Monto'], ['10/03 00:00', 'Ana', 450], ['15/03 00:00', 'Ana', 200], ['15/03 15:00', 'Ana', 1000]], {derecha: [2]})],
            resaltes: [{rango: 'A4:C4', desde: 'tres', color: '#E5197F'}],
            notas: [{texto: '"<="&FECHA(2026;3;15) → 1.050 ✗', desde: 'menor', color: '#B3261E'}, {texto: 'Las 15:00 ya es MAYOR que el 15', desde: 'medianoche'}, {texto: '"<"&FECHA(2026;3;16) → 2.050 ✓', desde: 'segura', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('turquesa'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'turquesa',
      escenas: {
        '01': gancho([{texto: '4 PREGUNTAS', color: 'amarillo', tamano: 160}, {texto: 'antes de usar', color: 'blanco', tamano: 110}, {texto: 'una fórmula de IA', color: 'blanco', tamano: 110}], 'fluent-emoji:thinking-face'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Hazle estas preguntas', items: [
            {texto: '¿Y si la fecha trae hora?', desde: 'una', icono: 'fluent-emoji:alarm-clock'},
            {texto: '¿Y si está vacía?', desde: 'dos', icono: 'fluent-emoji:white-large-square'},
            {texto: '¿Y si no existe?', desde: 'tres', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
            {texto: '¿Hay algo más simple?', desde: 'cuatro', icono: 'fluent-emoji:light-bulb'},
          ]},
          {en: 'memorizar', tipo: 'gancho', lineas: [{texto: 'NO MEMORICES:', color: 'blanco', tamano: 130}, {texto: 'REVISA', color: 'amarillo', tamano: 200}], icono: 'fluent-emoji:check-mark-button'},
        ]),
        '03': ctaV('morado'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿ADIÓS', color: 'blanco', tamano: 150}, {texto: 'A LAS', color: 'blanco', tamano: 110}, {texto: 'FÓRMULAS?', color: 'amarillo', tamano: 170}],
    fondo: 'turquesa',
    apoyoA: 'der',
    insignia: '6 PRUEBAS REALES',
    sticker: '1.050 ≠ 2.050',
    marco: '#7C3AED',
    formula: '=SUMAR.SI.CONJUNTO(…;"<="&FECHA(2026;3;15))',
    figura: OPENAI,
  },
};
