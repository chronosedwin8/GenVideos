import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/olvidate-del-mouse/manifest.json';
import m1 from '../../../public/edwin-o/olvidate-del-mouse/short-1/manifest.json';
import m2 from '../../../public/edwin-o/olvidate-del-mouse/short-2/manifest.json';
import {AMARILLO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Atajos probados con pulsaciones reales (Excel en español 3082, teclado latinoamericano 0x240a): canales/edwin-o/episodios/olvidate-del-mouse/codigo/atajos_com.txt */
const VENTAS = tabla('A1', [['Producto', 'Ventas'], ['Café', 120], ['Té', 80], ['Pan', 200], ['Leche', 150], ['Queso', 90]], {derecha: [1]});
const H = {archivo: 'Ventas.xlsx', hoja: 'Datos', columnas: 3, anchos: {A: 260, B: 220, C: 220}, filas: 8, altoFila: 34};

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'olvidate-del-mouse',
  id: 'EdwinO-SinMouse',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:raton-computador', titulo: '«Ctrl+E = Relleno rápido»', texto: 'Lo que dicen muchos videos de internet', lado: 'der', ajuste: 'contain'},
        {en: 'presionaste', tipo: 'teclas', teclas: ['Ctrl', 'E'], texto: 'En Excel en español: selecciona toda la tabla'},
        {en: 'ingles', capa: true, tipo: 'pildora', texto: 'Muchos atajos de internet son de Excel en inglés', abajo: true},
      ],
    },
    '02': presentacion(24, {titulo: 'Quédate hasta el final', texto: 'La lista de atajos probados, para que la guardes.', icono: 'fluent-emoji:keyboard'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:teclado', titulo: 'Página oficial de Microsoft (es-es)', texto: '«…hacen referencia a la distribución del teclado de España»', lado: 'izq'},
        {en: 'latinoamericano', capa: true, tipo: 'pildora', texto: 'Probados en Excel en español con teclado latinoamericano', abajo: true},
      ],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Cada viaje al mouse es una pausa', items: [
        {icono: 'fluent-emoji:keyboard', texto: 'Sueltas el teclado', desde: 'sueltas'},
        {icono: 'fluent-emoji:computer-mouse', texto: 'Buscas el botón', desde: 'boton'},
        {icono: 'fluent-emoji:repeat-button', texto: 'Cientos de veces al día', desde: 'cientos'},
      ]}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Las tareas de cada día'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: VENTAS}},
        {en: 'tareas', capa: true, tipo: 'pildora', texto: 'Tabla · filtro · suma · moverse · seleccionar · formato · fecha · rellenar', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: 'Contar los pasos con el mouse (menús de Excel)', desde: 'mouse', icono: 'fluent-emoji:computer-mouse'},
        {texto: 'Contar los pasos con el teclado', desde: 'teclado', icono: 'fluent-emoji:keyboard'},
        {texto: 'Cada atajo probado y comprobado en la hoja', desde: 'probe', icono: 'fluent-emoji:check-mark-button'},
      ]}],
    },
    '07': {
      paso: {n: '✓', prefijo: 'IGUALES', texto: 'Funcionan como dice internet'},
      bloques: [
        {en: 0, tipo: 'teclas', teclas: ['Ctrl', 'T'], texto: 'Crear tabla · mouse: Insertar › Tabla › Aceptar (3 clics)'},
        {en: 'filtro', tipo: 'tarjetas', items: [
          {titulo: 'Ctrl + Shift + L', texto: 'Filtro', icono: 'lucide:filter', desde: 'filtro'},
          {titulo: 'Ctrl + 1', texto: 'Formato de celdas', icono: 'fluent-emoji:artist-palette', desde: 'formato'},
          {titulo: 'Ctrl + Espacio', texto: 'Seleccionar la columna', icono: 'fluent-emoji:up-down-arrow', desde: 'columna'},
          {titulo: 'Shift + Espacio', texto: 'Seleccionar la fila', icono: 'fluent-emoji:left-right-arrow', desde: 'fila'},
        ]},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, seleccion: [{celda: 'B1', desde: 0}, {celda: 'B6', desde: 'lleva'}], resaltes: [{rango: 'B1:B6', desde: 'selecciona', color: '#2B7FFF'}], celdas: VENTAS}},
        {en: 'lleva', hasta: 'selecciona', capa: true, tipo: 'pildora', texto: '⌨️ Ctrl + ↓ → última celda con datos', abajo: true, sfx: false},
        {en: 'selecciona', capa: true, tipo: 'pildora', texto: '⌨️ Ctrl + Shift + ↓ → selecciona hasta ahí', abajo: true, sfx: false},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, fx: '=SUMA(B2:B6)', celdas: [...VENTAS, {ref: 'A7', valor: 'Total', negrita: true, desde: 'escribe'}, {ref: 'B7', valor: 640, desde: 'escribe', alinear: 'right' as const, ...VERDE}]}},
        {en: 'detalle', tipo: 'teclas', teclas: ['Alt', 'Shift', '0'], texto: 'Alt + = en el teclado latinoamericano'},
      ],
    },
    '10': {
      paso: {n: 1, prefijo: 'CAMBIA', texto: 'Relleno rápido'},
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Relleno rápido',
          izq: {titulo: 'Excel en inglés', icono: 'fluent-emoji:keyboard', color: 'azul', items: [{texto: 'Ctrl + E', desde: 'ingles', icono: '⌨'}]},
          der: {titulo: 'Excel en español', icono: 'fluent-emoji:keyboard', color: 'verde', desde: 'espanol', items: [{texto: 'Ctrl + E = seleccionar todo', desde: 'espanol', icono: '✗'}, {texto: 'Ctrl + Shift + E = relleno rápido', desde: 'rapido#2', icono: '✓'}]}},
        {en: 'probe', tipo: 'hoja', hoja: {...H, celdas: [...tabla('A1', [['Nombre', 'Nombre de pila'], ['Ana María Ruiz', 'Ana María'], ['Luis Peña', null], ['Pedro Gómez', null], ['Marta Díaz', null]]),
          ...['Luis', 'Pedro', 'Marta'].map((v, i) => ({ref: `B${i + 3}`, valor: v, desde: 'lleno', ...VERDE}))]}},
      ],
    },
    '11': {
      paso: {n: 2, prefijo: 'CAMBIA', texto: 'Solo celdas visibles'},
      bloques: [
        {en: 0, tipo: 'errores', titulo: 'Solo celdas visibles', items: [{mal: 'Alt + ;  (no hizo nada)', bien: 'Alt + ,  (coma)', desde: 'coma'}]},
        {en: 'saltando', capa: true, tipo: 'pildora', texto: 'Mouse: Inicio › Buscar y seleccionar › Ir a especial › Solo celdas visibles › Aceptar', abajo: true, tamano: 36},
      ],
    },
    '12': {
      paso: {n: 3, prefijo: 'CAMBIA', texto: 'La fecha y rellenar'},
      bloques: [
        {en: 0, tipo: 'errores', titulo: 'Lo que dice internet vs. lo que funcionó', items: [
          {mal: 'Ctrl + ;  → nada', bien: 'Ctrl + ,  → 28/11/2026', desde: 'coma'},
          {mal: 'Ctrl + D → rellenó a la DERECHA', bien: 'Ctrl + J → rellena hacia ABAJO', desde: 'derecha'},
        ]},
        {en: 'oficial', capa: true, tipo: 'pildora', texto: '⚠️ La página oficial en español dice que Ctrl+D rellena hacia abajo', abajo: true},
      ],
    },
    '13': {
      paso: {n: 4, prefijo: 'CAMBIA', texto: 'Negrita'},
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Negrita',
          izq: {titulo: 'Inglés', icono: 'fluent-emoji:keyboard', color: 'azul', items: [{texto: 'Ctrl + B (Bold)', desde: 'ingles', icono: 'B'}, {texto: 'Ctrl + N = libro nuevo', desde: 'tutorial', icono: '!'}]},
          der: {titulo: 'Español', icono: 'fluent-emoji:keyboard', color: 'verde', desde: 'espanol', items: [{texto: 'Ctrl + N (Negrita) ✓ probado', desde: 'espanol', icono: 'N'}]}},
        {en: 'idioma', capa: true, tipo: 'pildora', texto: '¿En qué idioma está tu Excel?', abajo: true},
      ],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: '13 tareas probadas', items: [
          {titulo: '8', texto: 'Igual que en internet', icono: 'fluent-emoji:check-mark-button', desde: 'ocho'},
          {titulo: '5', texto: 'Distintos en español: Ctrl+Shift+E · Alt+, · Ctrl+, · Ctrl+J · Ctrl+N', icono: 'fluent-emoji:warning', desde: 'cinco'},
        ]},
        {en: 'pasos', tipo: 'barras', titulo: 'Pasos: mouse → teclado', items: [{etiqueta: 'Crear tabla (mouse)', valor: 3}, {etiqueta: 'Crear tabla (teclado)', valor: 2}, {etiqueta: 'Solo visibles (mouse)', valor: 5}, {etiqueta: 'Solo visibles (teclado)', valor: 1}]},
        {en: 'segundos', capa: true, tipo: 'pildora', texto: 'No medí segundos: dependen de cada persona', abajo: true},
      ],
    },
    '15': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: '¿Cuál es el atajo en TU Excel?', items: [
        {titulo: 'Pasa el mouse por un botón', texto: 'La información muestra su atajo, en tu idioma', icono: 'fluent-emoji:computer-mouse', desde: 'pasa'},
        {titulo: 'Presiona Alt sola', texto: 'Letras sobre cada pestaña y botón', icono: 'fluent-emoji:keyboard', desde: 'alt'},
      ]}],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Cómo aprenderlos', items: [
          {texto: 'Uno por semana', desde: 'semana', icono: 'fluent-emoji:calendar'},
          {texto: 'En una tarjeta junto al monitor', desde: 'tarjeta', icono: 'fluent-emoji:memo'},
          {texto: 'Empieza por Ctrl + flechas', desde: 'movimiento', icono: 'fluent-emoji:up-down-arrow'},
          {texto: '¿No funciona? Revisa el idioma', desde: 'idioma', icono: 'fluent-emoji:globe-showing-americas'},
        ]},
      ],
    },
    '17': {
      bloques: [{en: 0, tipo: 'comparar', titulo: '¿Nada de mouse?',
        izq: {titulo: 'Mouse', icono: 'fluent-emoji:computer-mouse', color: 'azul', items: [{texto: 'Gráficos, formas, explorar menús', desde: 'grafico', icono: '✓'}]},
        der: {titulo: 'Teclado', icono: 'fluent-emoji:keyboard', color: 'verde', desde: 'teclado', items: [{texto: 'Moverse, seleccionar, formato, sumar', desde: 'teclado', icono: '✓'}]}}],
    },
    '18': aporte('Veinte mil filas sin mouse', 'Lo que más sorprende en mis cursos es ver a alguien moverse por 20.000 filas sin tocar el mouse.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Atajos de movimiento', desde: 'movimiento'}, {texto: 'Ctrl+T y la tecla Alt', desde: 'control'}, {texto: 'Probar cada atajo en tu Excel', desde: 'probar'}],
          [{texto: 'Copiar listas en inglés sin probar', desde: 'copiar'}, {texto: 'Arrastrar el mouse por miles de filas', desde: 'arrastrar'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Prueba en tu Excel: Ctrl+E · Ctrl+Shift+E · Alt+, · Ctrl+J. Anota qué hace cada uno.', color: 'magenta'}],
    },
    '21': debate('¿Cuál es tu atajo favorito?'),
    '22': canalYTienda('naranja'),
    '23': cierre('¿VBA está muerto?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: 'CTRL+E', color: 'amarillo', tamano: 200}, {texto: 'NO ES', color: 'blanco', tamano: 170}, {texto: 'RELLENO RÁPIDO', color: 'blanco', tamano: 120}], 'fluent-emoji:keyboard', 'En Excel en español'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Excel en español', items: [
            {texto: 'Ctrl+E = seleccionar todo', desde: 'selecciona', icono: 'fluent-emoji:cross-mark'},
            {texto: 'Ctrl+Shift+E = relleno rápido', desde: 'rapido', icono: 'fluent-emoji:check-mark-button'},
            {texto: 'Ctrl+N = negrita', desde: 'negrita', icono: 'fluent-emoji:check-mark-button'},
            {texto: 'Ctrl+J = rellenar abajo (Ctrl+D: derecha)', desde: 'abajo', icono: 'fluent-emoji:check-mark-button'},
          ]},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: 'ALT + COMA', color: 'amarillo', tamano: 170}, {texto: 'SOLO', color: 'blanco', tamano: 170}, {texto: 'VISIBLES', color: 'blanco', tamano: 170}], 'fluent-emoji:eye'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Ventas.xlsx', anchos: [430, 400], filas: 6, celdas: [...tablaV('A1', [['Producto', 'Ventas'], ['Café', 120], ['Pan', 200], ['Leche', 150], ['Queso', 90]])],
            resaltes: [{rango: 'A2:B2', desde: 'presiona', color: '#2B7FFF'}, {rango: 'A4:B5', desde: 'presiona', color: '#2B7FFF'}],
            notas: [{texto: 'Alt + ; → nada ✗', desde: 'internet', color: '#B3261E'}, {texto: 'Alt + , → solo visibles ✓', desde: 'funciono', color: '#1E9E4A'}, {texto: 'Ctrl + , → fecha de hoy', desde: 'fecha'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'DEJA', color: 'blanco', tamano: 170}, {texto: 'EL MOUSE', color: 'amarillo', tamano: 180}],
    fondo: 'naranja',
    apoyoA: 'izq',
    insignia: 'ATAJOS EN ESPAÑOL',
    sticker: '5 de 13 cambian',
    marco: '#2B7FFF',
    figura: 'img:raton-computador',
  },
};
