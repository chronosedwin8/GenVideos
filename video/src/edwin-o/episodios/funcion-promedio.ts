import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/funcion-promedio/manifest.json';
import m1 from '../../../public/edwin-o/funcion-promedio/short-1/manifest.json';
import m2 from '../../../public/edwin-o/funcion-promedio/short-2/manifest.json';
import {AMARILLO, aporte, canalYTienda, cierre, ctaV, der, escenaV, gancho, presentacion, reto, resumen, ROJO, tabla, tablaV, VERDE} from './funciones/ayudas';

/* Datos verificados en canales/edwin-o/episodios/funcion-promedio/ficha.md */
const NOTAS = {archivo: 'Notas.xlsx', hoja: 'Ana', columnas: 4, anchos: {A: 220, B: 170, C: 220, D: 160}};
const notas = (examen3: number | null = 90) => tabla('A2', [['Examen', 'Nota'], ['1', 85], ['2', 72], ['3', examen3], ['4', 64], ['5', 89]], {derecha: [1]});
const VENTAS = {archivo: 'Tienda.xlsx', hoja: 'Semana', columnas: 4, anchos: {A: 220, B: 180, C: 200, D: 160}};
const ventas = (jueves: number | null) => tabla('A1', [['Día', 'Ventas'], ['Lunes', 320], ['Martes', 280], ['Miércoles', 410], ['Jueves', jueves], ['Viernes', 350], ['Sábado', 460]], {derecha: [1]});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'funcion-promedio',
  id: 'EdwinO-Promedio',
  manifest: manifest as Manifest,
  fondoBase: 'azul',
  escenas: {
    '01': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Mismo estudiante, mismas notas', izq: {titulo: 'Hoja 1', icono: 'fluent-emoji:page-facing-up', items: [{texto: 'Promedio: 77,5', desde: 'setenta'}]},
          der: {titulo: 'Hoja 2', icono: 'fluent-emoji:page-facing-up', desde: 'otra', items: [{texto: 'Promedio: 62', desde: 'sesenta'}]}},
        {en: 'diferencia', tipo: 'titulo', lineas: [{texto: '¿La diferencia?', color: 'blanco', tamano: 120}, {texto: 'UNA CELDA VACÍA', color: 'amarillo', tamano: 190}]},
      ],
    },
    '02': presentacion(2, 'PROMEDIO', {titulo: 'Quédate hasta el final', texto: 'El error del promedio de promedios, que comete hasta gente con experiencia.', icono: 'fluent-emoji:warning'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:planeta-tierra', titulo: 'Copernicus · enero 2026', texto: 'Así cerró el clima de 2025'},
        {en: 'tercero', tipo: 'cifra', valor: '+1,47 °C', texto: '2025: el tercer año más caliente del registro', fuente: 'Copernicus (C3S), ene 2026', color: 'rojo'},
        {en: 'veinticuatro', tipo: 'barras', titulo: '°C sobre la época preindustrial', items: [{etiqueta: '2023', valor: 1.48}, {etiqueta: '2024', valor: 1.6}, {etiqueta: '2025', valor: 1.47}]},
        {en: 'promedio', tipo: 'titulo', lineas: [{texto: 'Promedio 2023–2025', color: 'blanco', tamano: 120}, {texto: 'MÁS DE 1,5 °C', color: 'amarillo', tamano: 200}], sub: 'Un cálculo de una sola función'},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:balance-scale', titulo: 'PROMEDIO', texto: 'La media aritmética: suma todo y divide entre cuántos números hay.', color: 'azul'},
        {en: 'estudiante', tipo: 'formula', titulo: 'A mano', formula: '=(85+72+90+64+89)/5', escribir: true, partes: [
          {texto: '85+72+90+64+89', nota: 'Suma: 400', desde: 'cuatrocientos'},
          {texto: '/5', nota: '400 ÷ 5 = 80', desde: 'cuatrocientos#2'},
        ]},
        {en: 'paso', tipo: 'titulo', lineas: [{texto: 'Dos cuentas', color: 'blanco', tamano: 130}, {texto: 'EN UN SOLO PASO', color: 'amarillo', tamano: 180}]},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'La sintaxis', formula: '=PROMEDIO(número1;[número2];…)', escribir: true, partes: [
          {texto: 'número1', nota: 'El rango de números', desde: 'rango'},
          {texto: '[número2]', nota: 'Más rangos o números (opcional)', desde: 'varios'},
        ]},
        {en: 'importante', tipo: 'tarjeta', icono: 'fluent-emoji:magnifying-glass-tilted-left', titulo: 'Solo cuenta NÚMEROS', texto: 'Ignora las celdas vacías y los textos.', color: 'magenta'},
        {en: 'trampa', capa: true, tipo: 'pildora', texto: '⚠️ Esa es la trampa del principio', abajo: true},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'EJEMPLO', texto: 'Las notas de un estudiante'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...NOTAS, celdas: [...notas().filter((c) => c.ref !== 'B4'), {ref: 'B4', valor: 72, desde: 0, hasta: 'corrige+0.5', alinear: der},
          {ref: 'B4', valor: 82, desde: 'corrige+0.5', alinear: der, ...AMARILLO}, {ref: 'A8', valor: 'Promedio', desde: 'debajo', negrita: true},
          {ref: 'B8', valor: 80, desde: 'resultado', hasta: 'corrige+0.5', alinear: der, ...VERDE}, {ref: 'B8', valor: 82, desde: 'cambia', alinear: der, ...VERDE}],
          escritura: [{celda: 'B8', texto: '=PROMEDIO(B3:B7)', desde: 'igual', duracion: 1.8, enter: 'resultado'}],
          seleccion: [{celda: 'B8', desde: 'debajo'}],
          resaltes: [{rango: 'B3:B7', desde: 'igual', hasta: 'resultado', color: '#3DD6C8'}],
          zoom: [{a: 'B8', desde: 'resultado', escala: 1.5}],
          globos: [{a: 'B8', texto: 'Se actualiza solo', desde: 'cambia'}]}},
      ],
    },
    '07': {
      fondo: 'coral',
      paso: {n: 2, prefijo: 'EJEMPLO', texto: 'Vacío no es cero'},
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Celda vacía', icono: 'fluent-emoji:white-large-square', items: [{texto: 'Divide entre 4', desde: 'cuatro'}, {texto: '= 77,5', desde: 'setenta'}]},
          der: {titulo: 'Con un cero', icono: 'fluent-emoji:keycap-0', desde: 'pero', items: [{texto: 'Divide entre 5', desde: 'cinco#2'}, {texto: '= 62', desde: 'sesenta'}]}},
        {en: 'decidas', tipo: 'titulo', lineas: [{texto: 'Decide TÚ,', color: 'amarillo', tamano: 190}, {texto: 'no Excel', color: 'blanco', tamano: 140}]},
      ],
    },
    '08': {
      paso: {n: 3, prefijo: 'EJEMPLO', texto: 'El clima, con dos decimales'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Clima.xlsx', hoja: 'Copernicus', columnas: 4, anchos: {A: 200, B: 300, C: 160, D: 160},
          celdas: [...tabla('A1', [['Año', '°C sobre preindustrial'], [2023, '1,48'], [2024, '1,60'], [2025, '1,47']], {derecha: [1]}), {ref: 'A5', valor: 'Promedio', desde: 'aplico', negrita: true},
            {ref: 'B5', valor: '1,51666667', desde: 'resultado', hasta: 'envuelvo', alinear: der, ...AMARILLO}, {ref: 'B5', valor: '1,52', desde: 'cincuenta#2', alinear: der, ...VERDE}],
          escritura: [{celda: 'B5', texto: '=PROMEDIO(B2:B4)', desde: 'aplico', duracion: 1, enter: 'resultado'}, {celda: 'B5', texto: '=REDONDEAR(PROMEDIO(B2:B4);2)', desde: 'envuelvo', duracion: 1.8, enter: 'cincuenta#2'}],
          zoom: [{a: 'B5', desde: 'resultado', escala: 1.5}],
          globos: [{a: 'B5', texto: 'Más de 1,5 °C 🌡️', desde: 'grado'}]}},
        {en: 'ojo', capa: true, tipo: 'pildora', texto: 'REDONDEAR cambia el valor · quitar decimales solo cambia cómo se ve', abajo: true, tamano: 44},
      ],
    },
    '09': {
      paso: {n: 4, prefijo: 'EJEMPLO', texto: 'Ventas por día'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:tienda-frutas', titulo: 'El jueves la tienda cerró', lado: 'izq'},
        {en: 'escribo', tipo: 'hoja', hoja: {...VENTAS, celdas: [...ventas(null), {ref: 'B5', valor: 0, desde: 0, hasta: 'vacio', alinear: der, ...AMARILLO},
          {ref: 'A8', valor: 'Promedio', desde: 0, negrita: true}, {ref: 'B8', valor: '303,33', desde: 'trescientos', hasta: 'trescientos#2', alinear: der, ...ROJO},
          {ref: 'B8', valor: 364, desde: 'trescientos#2', alinear: der, ...VERDE}],
          globos: [{a: 'B5', texto: 'Cerrado', desde: 'cero'}, {a: 'B8', texto: 'Con el cero', desde: 'trescientos', hasta: 'trescientos#2'}, {a: 'B8', texto: 'Sin el cero', desde: 'trescientos#2'}]}},
        {en: 'antes', tipo: 'titulo', lineas: [{texto: 'Antes de promediar:', color: 'blanco', tamano: 110}, {texto: '¿QUÉ QUIERES MEDIR?', color: 'amarillo', tamano: 160}]},
      ],
    },
    '10': {
      paso: {n: 5, prefijo: 'EJEMPLO', texto: 'Ignora los ceros'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...VENTAS, celdas: [...ventas(0), {ref: 'A8', valor: 'Promedio', desde: 0, negrita: true}, {ref: 'B8', valor: 364, desde: 'trescientos', alinear: der, ...VERDE}],
          escritura: [{celda: 'B8', texto: '=PROMEDIO.SI(B2:B7;">0")', desde: 'escribo', duracion: 2.4, enter: 'trescientos'}],
          resaltes: [{rango: 'B5', desde: 'mayor', color: '#E5197F'}],
          zoom: [{a: 'B8', desde: 'trescientos', escala: 1.5}]}},
        {en: 'funciones', capa: true, tipo: 'pildora', texto: '🔜 CONTAR.SI y SUMAR.SI vienen en esta serie', abajo: true},
      ],
    },
    '11': aporte('Más de 20 años calculando notas', 'El error que más he visto: quien no presentó el examen termina con mejor promedio que quien sacó una nota baja.', [
      {en: 'vacia', tipo: 'titulo', lineas: [{texto: 'Su celda', color: 'blanco', tamano: 130}, {texto: 'QUEDÓ VACÍA', color: 'amarillo', tamano: 200}]},
    ]),
    '12': {
      fondo: 'coral',
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'La trampa del', color: 'blanco', tamano: 120}, {texto: 'PROMEDIO DE PROMEDIOS', color: 'amarillo', tamano: 140}]},
        {en: 'grupo', tipo: 'hoja', hoja: {archivo: 'Curso.xlsx', hoja: 'Grupos', columnas: 4, anchos: {A: 280, B: 220, C: 220, D: 160},
          celdas: [...tabla('A1', [['Grupo', 'Estudiantes', 'Promedio'], ['A', 2, 90], ['B', 8, 70]], {derecha: [1, 2]}),
            {ref: 'A4', valor: 'Promedio de promedios', desde: 'sacas', negrita: true}, {ref: 'C4', valor: 80, desde: 'ochenta', alinear: der, ...ROJO},
            {ref: 'A5', valor: 'Promedio real', desde: 'real', negrita: true}, {ref: 'C5', valor: 74, desde: 'setenta#2', alinear: der, ...VERDE}],
          escritura: [{celda: 'C5', texto: '=SUMAPRODUCTO(B2:B3;C2:C3)/SUMA(B2:B3)', desde: 'producto', duracion: 2.4}],
          globos: [{a: 'C4', texto: '❌ Falso', desde: 'falso'}, {a: 'B3', texto: '¡Pesa 4 veces más!', desde: 'muchos'}]}},
        {en: 'ponderado', capa: true, tipo: 'pildora', texto: 'Promedio ponderado ✅', abajo: true},
      ],
    },
    '13': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'errores', titulo: '3 errores rápidos', items: [
          {mal: '#¡DIV/0!', bien: 'El rango no tiene ningún número', desde: 'uno'},
          {mal: 'Notas como texto', bien: 'PROMEDIO no las ve', desde: 'dos'},
          {mal: 'Incluir la celda del total', bien: 'Dispara el promedio hacia arriba', desde: 'tres#2'},
        ]},
      ],
    },
    '14': {
      paso: {n: 'PRO', prefijo: '💡', texto: 'Barra de estado'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:light-bulb', titulo: 'Sin escribir fórmulas', texto: 'Selecciona las celdas y mira la barra de estado, abajo a la derecha.', color: 'verde'},
        {en: 'clic', tipo: 'lista', titulo: 'Clic derecho en la barra de estado', items: [
          {texto: 'Promedio: 80', desde: 'clic+0.3', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Recuento: 5 · Suma: 400', desde: 'clic+0.6', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Mínimo: 64 · Máximo: 90', desde: 'minimo', icono: 'fluent-emoji:check-mark-button'},
        ]},
      ],
    },
    '15': reto('Días de entrega: 3, 5, 4, uno pendiente y 8. ¿El promedio con la celda vacía? ¿Y si alguien escribe 0?', {archivo: 'Entregas.xlsx', columnas: 3, anchos: {A: 220, B: 170, C: 120},
      celdas: [...tabla('A1', [['Pedido', 'Días'], ['P-1', 3], ['P-2', 5], ['P-3', 4], ['P-4', null], ['P-5', 8]], {derecha: [1]}), {ref: 'A7', valor: 'Promedio', desde: 0, negrita: true}, {ref: 'B7', valor: '?', desde: 0, alinear: der, ...AMARILLO}]}),
    '16': resumen(['Suma y divide entre la cantidad de números', 'Vacía no es lo mismo que cero', 'Grupos distintos: promedio ponderado']),
    '17': canalYTienda('coral'),
    '18': cierre('La función CONTAR'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL · PROMEDIO', fondo: 'coral',
      escenas: {
        '01': gancho([{texto: '¿77,5', color: 'amarillo', tamano: 190}, {texto: 'O 62?', color: 'blanco', tamano: 190}], 'fluent-emoji:thinking-face', 'Mismas notas'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Notas.xlsx', anchos: [330, 260], filas: 7,
            celdas: [...tablaV('A1', [['Examen', 'Nota'], ['1', 85], ['2', 72], ['3', null], ['4', 64], ['5', 89]], {derecha: [1]}), {ref: 'A7', valor: 'Promedio', negrita: true},
              {ref: 'B7', valor: '77,5', desde: 'setenta', hasta: 'sesenta', alinear: 'right', ...AMARILLO}, {ref: 'B4', valor: 0, desde: 'escribes', alinear: 'right', ...ROJO},
              {ref: 'B7', valor: 62, desde: 'sesenta', alinear: 'right', ...ROJO}],
            fx: '=PROMEDIO(B2:B6)',
            notas: [{texto: 'Vacía → divide entre 4', desde: 'cuatro', hasta: 'escribes'}, {texto: 'Con cero → divide entre 5', desde: 'cinco#2'}]},
          {en: 'ninguno', tipo: 'gancho', lineas: [{texto: 'DECIDE TÚ,', color: 'amarillo', tamano: 170}, {texto: 'NO EXCEL', color: 'blanco', tamano: 150}], icono: 'fluent-emoji:person-gesturing-ok'},
        ]),
        '03': ctaV('azul'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL · PROMEDIO', fondo: 'azul',
      escenas: {
        '01': gancho([{texto: '90 Y 70…', color: 'blanco', tamano: 170}, {texto: '¿PROMEDIO 80?', color: 'amarillo', tamano: 150}, {texto: 'FALSO', color: 'rojo', tamano: 200}]),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Dos grupos', items: [{texto: 'Grupo A · 2 estudiantes · 90', desde: 0.2, icono: 'fluent-emoji:graduation-cap'}, {texto: 'Grupo B · 8 estudiantes · 70', desde: 'grupo#2', icono: 'fluent-emoji:graduation-cap'}]},
          {en: 'sacas', tipo: 'cifra', valor: '80', texto: 'Promedio de promedios ❌', color: 'rojo'},
          {en: 'real', tipo: 'cifra', valor: '74', texto: 'Promedio real del curso ✅', color: 'verde'},
          {en: 'producto', tipo: 'formula', titulo: 'Promedio ponderado', formula: '=SUMAPRODUCTO(B2:B3;C2:C3)/SUMA(B2:B3)', partes: [
            {texto: 'SUMAPRODUCTO(B2:B3;C2:C3)', nota: 'Estudiantes × promedio', desde: 'producto'},
            {texto: 'SUMA(B2:B3)', nota: 'Entre el total de estudiantes', desde: 'dividido'},
          ]},
          {en: 'nunca', tipo: 'gancho', lineas: [{texto: 'NUNCA', color: 'rojo', tamano: 190}, {texto: 'PROMEDIES', color: 'blanco', tamano: 140}, {texto: 'PROMEDIOS', color: 'amarillo', tamano: 140}]},
        ]),
        '03': ctaV('coral'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'PROMEDIO', color: 'amarillo', tamano: 170}, {texto: 'la trampa', color: 'blanco', tamano: 100}, {texto: 'del CERO', color: 'rojo', tamano: 130}],
    fondo: 'azul',
    apoyoA: 'der',
    pildora: 'en Excel',
    insignia: '2 de 10',
    sticker: '77,5 ≠ 62 😱',
    marco: '#E5197F',
    formula: '=PROMEDIO(B3:B7)',
    filas: [['Examen', 'Nota'], ['2', 72], ['3', '(vacío)'], ['Promedio', '77,5']],
    resaltarFila: 2,
  },
};
