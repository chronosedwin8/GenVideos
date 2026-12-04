import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-si/manifest.json';
import m1 from '../../../public/edwin-o/funcion-si/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-si/short-2/manifest.json';
import {aporte, canalYTienda, cierre, ctaV, der, escenaV, gancho, presentacion, resumen, ROJO, tabla, tablaV, VERDE, AMARILLO} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-si/ficha.md */
const EST: [string, number][] = [['Ana', 85], ['Luis', 45], ['Marta', 60], ['Pedro', 59], ['Sofía', 92]];
const RES = ['Aprobado', 'Reprobado', 'Aprobado', 'Reprobado', 'Aprobado'];
const NOTAS = {archivo: 'Notas.xlsx', hoja: 'Curso', columnas: 5, anchos: {A: 220, B: 140, C: 230, D: 230, E: 120}};
const notas = (encabezados: string[] = ['Estudiante', 'Nota', 'Resultado']) => tabla('A2', [encabezados, ...EST.map(([n, v]) => [n, v])], {derecha: [1]});
const color = (r: string) => (r === 'Aprobado' || r === 'Excelente' || r === 'Gratis' || r === '✔' || r === 'Por poco' ? VERDE : ROJO);
const resultados = (col: string, vals: string[], d: (i: number) => string | number) => vals.map((v, i) => ({ref: `${col}${i + 3}`, valor: v, desde: d(i), ...(v === '-' || v === '' ? {} : color(v))}));

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-si',
  id: 'EdwinO-FuncionSi',
  manifest: manifest as Manifest,
  fondoBase: 'noche',
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...NOTAS, celdas: [...notas(), ...resultados('C', RES, (i) => (i === 0 ? 'aprobado' : `aprobado+${0.3 + i * 0.2}`))],
          escritura: [{celda: 'C3', texto: '=SI(B3>=60;"Aprobado";"Reprobado")', desde: 'decisiones', duracion: 2, enter: 'aprobado'}],
          globos: [{a: 'C7', texto: 'Decide sola 🧠', desde: 'funcion'}]}},
        {en: 'dominar', tipo: 'titulo', lineas: [{texto: 'La función', color: 'blanco', tamano: 120}, {texto: 'SI', color: 'amarillo', tamano: 300}]},
      ],
    },
    '02': presentacion(5, 'SI', {titulo: 'Quédate hasta el final', texto: 'Un error con comillas que hace que un 92 salga reprobado.', icono: 'fluent-emoji:warning'}),
    '03': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:robot', titulo: 'Agosto 2025: función COPILOT', texto: 'IA dentro de las celdas para clasificar o resumir textos.', fuente: 'Microsoft 365 Insider Blog, ago 2025', color: 'azul'},
        {en: 'advirtio', tipo: 'tarjeta', icono: 'fluent-emoji:warning', titulo: 'La advertencia de Microsoft', texto: 'No usarla en tareas que exigen exactitud o resultados que se repitan siempre igual.', fuente: 'The Register y PC Gamer, ago 2025', color: 'rojo'},
        {en: 'entra', tipo: 'comparar', izq: {titulo: 'COPILOT()', icono: 'fluent-emoji:robot', items: [{texto: 'Clasifica y resume', desde: 'entra+0.3'}, {texto: 'Puede variar', desde: 'entra+0.8'}]},
          der: {titulo: 'SI()', icono: 'fluent-emoji:check-mark-button', desde: 'nunca', items: [{texto: 'Exacta y repetible', desde: 'nunca'}]}},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:semaforo', titulo: 'Una pregunta, dos caminos', lado: 'izq'},
        {en: 'llueve', tipo: 'lista', titulo: 'Si llueve…', items: [{texto: '¿Llueve? → paraguas', desde: 'paraguas', icono: 'fluent-emoji:umbrella'}, {texto: 'Si no → gafas de sol', desde: 'gafas', icono: 'fluent-emoji:sunglasses'}]},
        {en: 'comparacion', tipo: 'comparar', titulo: '¿Nota ≥ 60?', izq: {titulo: 'Verdadero', icono: 'fluent-emoji:check-mark-button', items: [{texto: 'Muestra un resultado', desde: 'verdad'}]},
          der: {titulo: 'Falso', icono: 'fluent-emoji:cross-mark', desde: 'falso', items: [{texto: 'Muestra otro', desde: 'otro'}]}},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=SI(prueba_lógica;valor_si_verdadero;valor_si_falso)', escribir: true, partes: [
          {texto: 'prueba_lógica', nota: '1. La pregunta', desde: 'primero'},
          {texto: 'valor_si_verdadero', nota: '2. Si es verdad', desde: 'segundo'},
          {texto: 'valor_si_falso', nota: '3. Si es falso', desde: 'tercero'},
        ]},
        {en: 'operadores', tipo: 'cuadricula', titulo: 'Operadores', items: [
          {icono: '=', texto: 'igual', desde: 'operadores+0.3'}, {icono: '<>', texto: 'distinto', desde: 'distinto'}, {icono: '>', texto: 'mayor que', desde: 'mayor'},
          {icono: '<', texto: 'menor que', desde: 'menor'}, {icono: '>=', texto: 'mayor o igual', desde: 'mayor#2'}, {icono: '<=', texto: 'menor o igual', desde: 'menor#2'},
        ]},
        {en: 'oro', capa: true, tipo: 'pildora', texto: '🥇 Los textos SIEMPRE van entre comillas', abajo: true},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'Aprobado o reprobado'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...NOTAS, celdas: [...notas(), ...resultados('C', RES, (i) => (i === 0 ? 'enter' : i === 1 ? 'luis' : i === 2 ? 'marta' : i === 3 ? 'pedro' : 'arrastro+0.6'))],
          escritura: [{celda: 'C3', texto: '=SI(B3>=60;"Aprobado";"Reprobado")', desde: 'igual', duracion: 4, enter: 'enter'}],
          seleccion: [{celda: 'C3', desde: 'igual'}],
          globos: [{a: 'C5', texto: '60 justos: ≥ incluye el igual', desde: 'use'}, {a: 'C6', texto: '¡Por un punto!', desde: 'punto#3'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'El bono de ventas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Bonos.xlsx', hoja: 'Ventas', primeraCol: 'E', columnas: 4, anchos: {E: 230, F: 180, G: 180, H: 160},
          celdas: [...tabla('E2', [['Vendedor', 'Ventas', 'Bono'], ['Ana', 1200, null], ['Luis', 800, null], ['Marta', 1000, null]], {derecha: [1]}),
            {ref: 'G3', valor: 60, desde: 'sesenta', alinear: der, ...VERDE}, {ref: 'G4', valor: 0, desde: 'ochocientos+0.6', alinear: der, ...ROJO}, {ref: 'G5', valor: 50, desde: 'cincuenta', alinear: der, ...VERDE}],
          escritura: [{celda: 'G3', texto: '=SI(F3>=1000;F3*5%;0)', desde: 'escribo', duracion: 3, enter: 'sesenta'}],
          globos: [{a: 'G5', texto: 'Mil exactos: sí recibe', desde: 'exactos'}]}},
        {en: 'comillas', capa: true, tipo: 'pildora', texto: 'Cálculos sin comillas · textos con comillas', abajo: true},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'Pagado o por cobrar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Facturas.xlsx', hoja: 'Cobros', primeraCol: 'I', columnas: 4, anchos: {I: 220, J: 230, K: 200, L: 160},
          celdas: [...tabla('I2', [['Factura', 'Estado', 'Acción'], ['F-101', 'Pagado', null], ['F-102', 'Pendiente', null], ['F-103', 'pagado', null]]),
            {ref: 'K3', valor: '✔', desde: 'pendiente', alinear: 'center', ...VERDE}, {ref: 'K4', valor: 'Cobrar', desde: 'pendiente+0.3', ...ROJO}, {ref: 'K5', valor: '✔', desde: 'tercera', alinear: 'center', ...VERDE}],
          escritura: [{celda: 'K3', texto: '=SI(J3="Pagado";"✔";"Cobrar")', desde: 'escribo', duracion: 3, enter: 'pendiente'}],
          globos: [{a: 'J5', texto: 'Minúscula: igual la reconoce', desde: 'tercera+0.5'}]}},
        {en: 'espacios', capa: true, tipo: 'pildora', texto: '⚠️ Lo que sí la confunde: espacios de más', abajo: true},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'SI anidado'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Tres resultados', formula: '=SI(B3>=90;"Excelente";SI(B3>=60;"Aprobado";"Reprobado"))', partes: [
          {texto: 'B3>=90', nota: '¿90 o más?', desde: 'noventa'},
          {texto: '"Excelente"', nota: 'Entonces: Excelente', desde: 'excelente'},
          {texto: 'SI(B3>=60;"Aprobado";"Reprobado")', nota: 'Si no: otro SI', desde: 'otro'},
        ]},
        {en: 'sofia', tipo: 'hoja', hoja: {...NOTAS, celdas: [...notas(['Estudiante', 'Nota', 'Nivel']), ...resultados('C', ['Aprobado', 'Reprobado', 'Aprobado', 'Reprobado', 'Excelente'], (i) => (i === 4 ? 'sofia' : i === 0 ? 'ana' : `luis+${i * 0.15}`))],
          globos: [{a: 'C7', texto: '92 → Excelente 🏆', desde: 'sofia'}]}},
        {en: 'escalera', capa: true, tipo: 'pildora', texto: '🪜 Empieza por la condición más exigente', abajo: true},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'Dos condiciones con Y'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: '60 o más, Y menos de 70', formula: '=SI(Y(B5>=60;B5<70);"Por poco";"-")', partes: [
          {texto: 'B5>=60', nota: 'Condición 1', desde: 'sesenta'},
          {texto: 'B5<70', nota: 'Condición 2', desde: 'setenta'},
          {texto: 'Y(', nota: 'Y: se cumplen LAS DOS', desde: 'tiempo'},
        ]},
        {en: 'marta', tipo: 'hoja', hoja: {...NOTAS, celdas: [...notas(['Estudiante', 'Nota', 'Alerta']), ...resultados('C', ['-', '-', 'Por poco', '-', '-'], () => 'marta')]}},
        {en: 'basta', tipo: 'comparar', izq: {titulo: 'Y', icono: 'fluent-emoji:handshake', items: [{texto: 'Se cumplen todas', desde: 'basta+0.3'}]},
          der: {titulo: 'O', icono: 'fluent-emoji:raised-hand', desde: 'cambias', items: [{texto: 'Basta con una', desde: 'cambias'}]}},
      ],
    },
    '11': {
      paso: {n: 6, prefijo: 'EJEMPLO', texto: 'Envío gratis con O'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Tienda.xlsx', hoja: 'Pedidos', columnas: 5, anchos: {A: 200, B: 170, C: 200, D: 200, E: 120},
          celdas: [...tabla('A2', [['Pedido', 'Compra', 'Cliente', 'Envío'], ['P-1', 120, 'Normal', null], ['P-2', 80, 'VIP', null], ['P-3', 60, 'Normal', null]], {derecha: [1]}),
            {ref: 'D3', valor: 'Gratis', desde: 'veinte', ...VERDE}, {ref: 'D4', valor: 'Gratis', desde: 'tambien', ...VERDE}, {ref: 'D5', valor: 10, desde: 'paga', alinear: der, ...ROJO}],
          escritura: [{celda: 'D3', texto: '=SI(O(B3>100;C3="VIP");"Gratis";10)', desde: 'escribo', duracion: 3.5, enter: 'veinte'}],
          globos: [{a: 'D4', texto: 'VIP: basta con una', desde: 'tambien+0.4'}]}},
      ],
    },
    '12': {
      paso: {n: 7, prefijo: 'EJEMPLO', texto: 'Filas vacías limpias'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...NOTAS, celdas: [...notas(), ...resultados('C', RES, () => 0), {ref: 'A8', valor: 'Nuevo', desde: 0},
          {ref: 'C8', valor: 'Reprobado', desde: 'reprobado', hasta: 'limpia', ...ROJO}],
          escritura: [{celda: 'C8', texto: '=SI(B8="";"";SI(B8>=60;"Aprobado";"Reprobado"))', desde: 'evitarlo', duracion: 3.5, enter: 'limpia'}],
          globos: [{a: 'C8', texto: 'Vacía vale 0 😬', desde: 'cero', hasta: 'evitarlo'}, {a: 'C8', texto: 'Limpia ✨', desde: 'limpia'}]}},
      ],
    },
    '13': aporte('Mis simuladores de exámenes', 'Si la respuesta es igual a la correcta, suma un punto; si no, no suma nada. Es la lógica de la función SI.', [
      {en: 'programador', tipo: 'titulo', lineas: [{texto: 'Ya piensas como', color: 'blanco', tamano: 120}, {texto: 'PROGRAMADOR', color: 'amarillo', tamano: 210}]},
    ], 'fluent-emoji:laptop'),
    '14': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...NOTAS, celdas: [...notas(), {ref: 'C7', valor: 'Reprobado', desde: 'resultado', ...ROJO}],
          escritura: [{celda: 'C7', texto: '=SI(B7>="60";"Aprobado";"Reprobado")', desde: 0.3, duracion: 2.5, enter: 'resultado'}],
          resaltes: [{rango: 'B7', desde: 'resultado', color: '#E5197F'}],
          globos: [{a: 'C7', texto: '¡92 y reprobada! 😱', desde: 'reprobada'}]}},
        {en: 'regla', tipo: 'comparar', izq: {titulo: '"60"', icono: 'fluent-emoji:cross-mark', items: [{texto: 'Es texto: nunca se cumple', desde: 'regla+0.3'}]},
          der: {titulo: '60', icono: 'fluent-emoji:check-mark-button', desde: 'numeros', items: [{texto: 'Números sin comillas', desde: 'numeros'}, {texto: 'Textos con comillas', desde: 'textos'}]}},
      ],
    },
    '16': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'SI.CONJUNTO'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Muchos niveles, sin anidar', formula: '=SI.CONJUNTO(B7>=90;"Excelente";B7>=60;"Aprobado";VERDADERO;"Reprobado")', partes: [
          {texto: 'B7>=90;"Excelente"', nota: 'Pregunta 1 → resultado', desde: 'parejas'},
          {texto: 'B7>=60;"Aprobado"', nota: 'Pregunta 2 → resultado', desde: 'parejas+0.8'},
          {texto: 'VERDADERO;"Reprobado"', nota: 'VERDADERO: el caso que sobra', desde: 'verdadero'},
        ]},
      ],
    },
    '17': resumen(['Pregunta · si es verdad · si es falso', 'Textos con comillas, números sin', 'Y / O para varias condiciones · SI.CONJUNTO']),
    '18': canalYTienda('naranja'),
    '19': cierre('CONTAR.SI'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · SI', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: 'TU EXCEL', color: 'blanco', tamano: 150}, {texto: 'DECIDE SOLO', color: 'amarillo', tamano: 160}], 'fluent-emoji:brain'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'La función SI', formula: '=SI(B2>=60;"Aprobado";"Reprobado")', partes: [
            {texto: 'B2>=60', nota: 'La pregunta', desde: 'nota'},
            {texto: '"Aprobado"', nota: 'Si es verdad', desde: 'aprobado'},
            {texto: '"Reprobado"', nota: 'Si es falso', desde: 'reprobado'},
          ]},
          {en: 'arrastra', tipo: 'hoja', archivo: 'Notas.xlsx', anchos: [230, 130, 250], filas: 6,
            celdas: [...tablaV('A1', [['Nombre', 'Nota', 'Resultado'], ['Ana', null, null], ['Luis', 45, null], ['Marta', 60, null], ['Pedro', 59, null], ['Sofía', 92, null]], {derecha: [1]}),
              {ref: 'B2', valor: 85, hasta: 'cambias+0.4', alinear: 'right'}, {ref: 'B2', valor: 55, desde: 'cambias+0.4', alinear: 'right', ...AMARILLO},
              {ref: 'C2', valor: 'Aprobado', desde: 'ochenta', hasta: 'cambias+0.6', ...VERDE}, {ref: 'C2', valor: 'Reprobado', desde: 'cambias+0.6', ...ROJO},
              ...(['Reprobado', 'Aprobado', 'Reprobado', 'Aprobado'] as const).map((v, i) => ({ref: `C${i + 3}`, valor: v, desde: `arrastra+${0.3 + i * 0.15}`, ...color(v)}))],
            notas: [{texto: 'Cambia sola ⚡', desde: 'cambias+0.6'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · SI', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: '92 Y', color: 'blanco', tamano: 200}, {texto: 'REPROBADO', color: 'rojo', tamano: 170}], 'fluent-emoji:face-screaming-in-fear'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'Mira la fórmula', formula: '=SI(B2>="60";"Aprobado";"Reprobado")', partes: [{texto: '"60"', nota: '¡El 60 entre comillas = TEXTO!', desde: 'comillas', color: '#FF8FC8'}]},
          {en: 'menor', tipo: 'comparar', arriba: {titulo: 'Para Excel', texto: 'Cualquier número < cualquier texto', icono: 'fluent-emoji:warning'}, abajo: {titulo: 'Resultado', texto: 'La condición nunca se cumple: todos reprueban', icono: 'fluent-emoji:cross-mark', color: 'rojo', desde: 'nunca'}},
          {en: 'quita', tipo: 'formula', titulo: 'Corregida ✅', formula: '=SI(B2>=60;"Aprobado";"Reprobado")', partes: [{texto: '60', nota: 'Número sin comillas', desde: 'quita', color: '#9BE15D'}]},
          {en: 'regla', tipo: 'gancho', lineas: [{texto: 'TEXTOS: "CON"', color: 'amarillo', tamano: 130}, {texto: 'NÚMEROS: SIN', color: 'blanco', tamano: 130}], icono: 'fluent-emoji:1st-place-medal'},
        ]),
        '03': ctaV('noche'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'SACÓ 92…', color: 'blanco', tamano: 130}, {texto: '¿Y REPROBÓ?', color: 'amarillo', tamano: 150}, {texto: 'función SI', color: 'turquesa', tamano: 110}],
    fondo: 'noche',
    pildora: 'en Excel',
    insignia: '5 de 10',
    sticker: '😱 ¡ERROR!',
    marco: '#E30613',
    formula: '=SI(B7>="60";…)',
    filas: [['Nombre', 'Nota', 'Resultado'], ['Ana', 85, 'Aprobado'], ['Sofía', 92, 'Reprobado']],
    resaltarFila: 2,
  },
};
