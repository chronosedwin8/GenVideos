import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/excel-resultados-falsos/manifest.json';
import m1 from '../../../public/edwin-o/excel-resultados-falsos/short-1/manifest.json';
import m2 from '../../../public/edwin-o/excel-resultados-falsos/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Archivo trampa probado en Excel 365 real (COM): canales/edwin-o/episodios/excel-resultados-falsos/codigo/ */
const VEND = ['Ana', 'Luis', 'Marta', 'Pedro'];
const MONTOS = [1200, 850, 430, 990, 1500, 640, 720, 310, 880, 1250, 560, 940, 1100, 470, 830, 610, 1320, 900, 750, 1040, 680, 590, 1180, 820];
const FILAS = MONTOS.map((m, i) => [VEND[i % 4], i % 3 ? 'Norte' : 'Sur', m]);
const COMISION = MONTOS.map((m) => Math.round(m * 0.05 * 100) / 100);
const INFORME = {archivo: 'Informe_ventas.xlsx', hoja: 'Mes', columnas: 4, anchos: {A: 200, B: 170, C: 170, D: 170}, filas: 27, altoFila: 18};
const datos = (desde: 0 | string = 0) => tabla('A1', [['Vendedor', 'Zona', 'Monto', 'Comisión'], ...FILAS.map((f, i) => [...f, COMISION[i]])], {derecha: [2, 3], desde});
const comisionMala = (desde: string | number) => [{ref: 'D7', valor: 75, desde, alinear: 'right' as const, ...ROJO}];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'excel-resultados-falsos',
  id: 'EdwinO-ResultadosFalsos',
  manifest: manifest as Manifest,
  fondoBase: 'noche',
  escenas: {
    '01': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'cifra', valor: '20.560 ✓', texto: 'Ningún error… ¿todo bien?', color: 'verde'},
        {en: 'calculando', tipo: 'titulo', lineas: [{texto: '¿RESULTADOS', color: 'blanco', tamano: 170}, {texto: 'FALSOS?', color: 'amarillo', tamano: 220}]},
        {en: 'cinco', capa: true, tipo: 'pildora', texto: '🕵️ 5 trampas reales · cómo descubrirlas', abajo: true},
      ],
    },
    '02': presentacion(2, {titulo: 'Quédate hasta el final', texto: 'La quinta trampa muestra números viejos como si fueran nuevos.', icono: 'fluent-emoji:hourglass-done'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:harvard-biblioteca', titulo: 'Reinhart y Rogoff · 2010', texto: 'Un estudio de Harvard sobre deuda y crecimiento', lado: 'izq'},
        {en: 'trece', tipo: 'cronologia', titulo: 'Cómo se descubrió', items: [
          {fecha: '2010', texto: 'Publican el estudio', desde: 'trece', icono: 'fluent-emoji:page-facing-up'},
          {fecha: '2013', texto: 'Un estudiante intenta repetir los cálculos', desde: 'estudiante', icono: 'fluent-emoji:student'},
          {fecha: 'La hoja', texto: 'El promedio llegaba a la fila 44… los datos, a la 49', desde: 'formula', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
        ]},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'RR_deuda.xlsx', hoja: 'Datos', columnas: 3, anchos: {A: 80, B: 260, C: 220}, filas: 9,
          celdas: tabla('A1', [['Fila', 'País', 'Crecimiento'], [44, 'Reino Unido', '…'], [45, 'Australia', '…'], [46, 'Austria', '…'], [47, 'Bélgica', '…'], [48, 'Canadá', '…'], [49, 'Dinamarca', '…']], {sinEnc: false}),
          resaltes: [{rango: 'A3:C7', desde: 'cinco', color: '#B3261E'}],
          globos: [{a: 'C5', texto: '5 países fuera del promedio', desde: 'australia'}]}},
        {en: 'corregirlo', tipo: 'cifra', valor: '−0,1 % → 2,2 %', texto: 'Al corregir la fórmula y otras decisiones del estudio', fuente: 'Herndon, Ash y Pollin (2013)', color: 'rojo'},
        {en: 'leccion', tipo: 'titulo', lineas: [{texto: 'Ningún error visible.', color: 'blanco', tamano: 110}, {texto: 'SIMPLEMENTE ESTABA MAL', color: 'amarillo', tamano: 120}]},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'El archivo trampa'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INFORME, celdas: [...datos(), ...comisionMala(0)]}},
        {en: 'jefe', tipo: 'foto', src: 'img:equipo-oficina', titulo: 'El jefe tiene prisa', texto: '«Están bien, ¿verdad?»', lado: 'der'},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Reglas del experimento', items: [
          {texto: '5 trampas escondidas', desde: 'escondi', icono: 'fluent-emoji:bomb'},
          {texto: 'Ninguna muestra un error', desde: 'ninguna', icono: 'fluent-emoji:zipper-mouth-face'},
          {texto: 'Probadas en Excel real', desde: 'probe', icono: 'vscode-icons:file-type-excel'},
          {texto: 'Cómo se ve · cómo se descubre', desde: 'cosas', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
        ]},
      ],
    },
    '07': {
      fondo: 'naranja',
      paso: {n: 1, prefijo: 'TRAMPA', texto: 'El rango que no creció'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INFORME, celdas: [...datos(), {ref: 'B26', valor: 'Total', desde: 0, negrita: true},
          {ref: 'C26', valor: 16250, desde: 'dieciseis', hasta: 'real', alinear: 'right', ...AMARILLO}, {ref: 'C26', valor: 20560, desde: 'real', alinear: 'right', ...VERDE}],
          fx: '=SUMA(C2:C20)', seleccion: [{celda: 'C26', desde: 0}], zoom: [{a: 'C22', desde: 'agrego', escala: 1.35}],
          resaltes: [{rango: 'C2:C20', desde: 'sumando', hasta: 'real', color: '#3DD6C8'}, {rango: 'A21:D25', desde: 'agrego', color: '#E5197F'}],
          globos: [{a: 'D23', texto: '5 filas fuera de la suma', desde: 'agrego'}, {a: 'C26', texto: 'Faltan 4.310', desde: 'faltan'}]}},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:computer-mouse', titulo: 'Doble clic en el total', texto: 'Excel pinta el rango que suma: si no llega al final, ahí está el error.', color: 'azul'},
        {en: 'solucion', tipo: 'teclas', teclas: ['Ctrl', 'T'], texto: 'Tabla: cada fila nueva entra sola'},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'TRAMPA', texto: 'El número que reemplazó a la fórmula'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INFORME, celdas: [...datos().filter((c) => c.ref !== 'D7'), {ref: 'D7', valor: 75, desde: 0, alinear: 'right'},
          {ref: 'D7', valor: 75, desde: 'menos', alinear: 'right', ...ROJO}],
          fx: '=C2*5%', seleccion: [{celda: 'D2', desde: 0}], zoom: [{a: 'D7', desde: 'menos', escala: 1.5}],
          resaltes: [{rango: 'D2:D25', desde: 'columna', hasta: 'menos', color: '#3DD6C8'}],
          globos: [{a: 'D7', texto: 'Escrito a mano: debería ser 32', desde: 'deberia'}]}},
      ],
    },
    '10': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INFORME, celdas: [...datos().filter((c) => !c.ref.startsWith('D') || c.ref === 'D1'),
          ...MONTOS.map((_, i) => ({ref: `D${i + 2}`, valor: i + 2 === 7 ? 75 : `=C${i + 2}*5%`, desde: 0, ...(i + 2 === 7 ? ROJO : {})}))],
          pestanaActiva: [{nombre: 'Fórmulas', desde: 'mostrar'}], botones: ['Insertar función', 'Autosuma', 'Rastrear precedentes', 'Mostrar fórmulas', 'Comprobación de errores', 'Opciones para el cálculo'],
          globos: [{a: 'D7', texto: '¡Salta a la vista!', desde: 'salta'}]}},
        {en: 'alarma', tipo: 'formula', titulo: 'Alarma permanente (formato condicional)', formula: '=NO(ESFORMULA(D2))', partes: [{texto: 'ESFORMULA(D2)', nota: 'VERDADERO si la celda tiene fórmula', desde: 'formula#3'}]},
      ],
    },
    '11': {
      fondo: 'morado',
      paso: {n: 3, prefijo: 'TRAMPA', texto: '1 + 1 + 1 = 4'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Factura.xlsx', hoja: 'Items', columnas: 2, anchos: {A: 220, B: 200}, filas: 6,
          celdas: [...tabla('A1', [['Ítem', 'Valor'], ['A', 1], ['B', 1], ['C', 1]], {derecha: [1]}).map((c) => ({...c, hasta: c.ref.startsWith('B') && c.ref !== 'B1' ? 'realidad' : undefined})),
            {ref: 'A5', valor: 'Total', desde: 0, negrita: true}, {ref: 'B5', valor: 4, desde: 'cuatro', hasta: 'realidad', alinear: 'right', ...AMARILLO},
            ...[2, 3, 4].map((r) => ({ref: `B${r}`, valor: '1,4', desde: 'realidad', alinear: 'right' as const, ...VERDE})), {ref: 'B5', valor: '4,2', desde: 'realidad', alinear: 'right', ...VERDE}],
          globos: [{a: 'B5', texto: '¿Excel no sabe sumar?', desde: 'sumar', hasta: 'realidad'}]}},
        {en: 'quitar', capa: true, tipo: 'pildora', texto: 'Quitar decimales cambia cómo se ve, NO el valor', abajo: true},
      ],
    },
    '12': {
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Si el total debe coincidir con lo que se ve', formula: '=SUMA(REDONDEAR(B2:B4;0))', partes: [{texto: 'REDONDEAR(B2:B4;0)', nota: 'Redondea el VALOR: 1 + 1 + 1 = 3', desde: 'redondear'}]},
        {en: 'aumenta', capa: true, tipo: 'pildora', texto: '🔍 O aumenta los decimales antes de discutir con Excel', abajo: true},
      ],
    },
    '13': {
      paso: {n: 4, prefijo: 'TRAMPA', texto: 'El filtro que no filtra la suma'},
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Filtro: zona Norte', izq: {titulo: '=SUMA(Ventas[Monto])', icono: 'fluent-emoji:cross-mark', color: 'rojo', items: [{texto: '20.560 (¡todas las zonas!)', desde: 'veinte'}, {texto: 'Cuenta las filas ocultas', desde: 'ocultas'}]},
          der: {titulo: '=SUBTOTALES(109;Ventas[Monto])', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'visible', items: [{texto: '13.350 (solo Norte)', desde: 'trece'}, {texto: 'Código 109 = suma de lo visible', desde: 'codigo'}]}},
      ],
    },
    '14': {
      fondo: 'naranja',
      paso: {n: 5, prefijo: 'TRAMPA', texto: 'El cálculo manual'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...INFORME, celdas: [...datos().filter((c) => c.ref !== 'C2'), {ref: 'C2', valor: 1200, desde: 0, hasta: 'cambio+0.8', alinear: 'right'},
          {ref: 'C2', valor: 5000, desde: 'cambio+0.8', alinear: 'right', ...AMARILLO}, {ref: 'B26', valor: 'Total', desde: 0, negrita: true}, {ref: 'C26', valor: 20560, desde: 0, alinear: 'right', ...ROJO}],
          fx: '=SUMA(C2:C25)', seleccion: [{celda: 'C26', desde: 0}], zoom: [{a: 'C20', desde: 'mueve', escala: 1.35}], globos: [{a: 'C26', texto: 'No se movió', desde: 'mueve'}, {a: 'C2', texto: '1.200 → 5.000', desde: 'cambio+0.8'}]}},
        {en: 'manual', capa: true, tipo: 'pildora', texto: '⚠️ Libro en cálculo MANUAL', sfx: 'sfx:error'},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:light-bulb', titulo: 'La pista: la barra de estado', texto: 'Si abajo dice «Calcular», hay cálculos pendientes.', color: 'azul'},
        {en: 'formulas', tipo: 'lista', titulo: 'Fórmulas › Opciones para el cálculo', items: [{texto: 'Automático ✓', desde: 'automatico', icono: 'fluent-emoji:gear'}]},
        {en: 'salta', tipo: 'cifra', valor: '24.360', texto: 'El total real, al fin', color: 'verde', sfx: 'sfx:exito'},
      ],
    },
    '16': {
      paso: {n: 'BONUS', prefijo: '🎁', texto: 'Rastrear precedentes'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:right-arrow-curving-left', titulo: 'Fórmulas › Rastrear precedentes', texto: 'Flechas azules desde cada celda que alimenta el resultado.', color: 'azul'},
        {en: 'flecha', tipo: 'lista', titulo: 'Qué buscar', items: [{texto: 'Flechas desde lugares raros', desde: 'raro', icono: 'fluent-emoji:warning'}, {texto: 'Flechas que faltan', desde: 'faltan', icono: 'fluent-emoji:magnifying-glass-tilted-left'}]},
        {en: 'comprobacion', capa: true, tipo: 'pildora', texto: '✅ Comprobación de errores revisa toda la hoja', abajo: true},
      ],
    },
    '17': {
      bloques: [
        {en: 0, tipo: 'errores', titulo: 'Lo que llegaba a la reunión', items: [
          {mal: 'Total 16.250', bien: 'Real: 20.560', desde: 'equivocado'},
          {mal: 'Comisión 75', bien: 'Real: 32', desde: 'inflada'},
          {mal: 'Total congelado', bien: 'Real: 24.360', desde: 'desactualizados'},
        ]},
        {en: 'costo', tipo: 'titulo', lineas: [{texto: 'Revisar siempre es', color: 'blanco', tamano: 110}, {texto: 'MÁS BARATO QUE CORREGIR', color: 'amarillo', tamano: 120}]},
      ],
    },
    '18': aporte('Mi revisión antes de entregar', 'Calculo el mismo total por dos caminos distintos. Si no coinciden, no envío nada.', [
      {en: 'filas', tipo: 'comparar', izq: {titulo: 'Por filas', icono: 'fluent-emoji:left-right-arrow', items: [{texto: '20.560', desde: 'filas', icono: '✓'}]}, der: {titulo: 'Por columnas', icono: 'fluent-emoji:up-down-arrow', desde: 'columnas', items: [{texto: '20.560 ✓', desde: 'columnas'}]}},
    ]),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Doble clic al total', desde: 'doble'}, {texto: 'Mostrar fórmulas', desde: 'mostrar'}, {texto: 'Mirar los decimales', desde: 'decimales'}, {texto: 'SUBTOTALES con filtros', desde: 'subtotales'}, {texto: 'Cálculo automático', desde: 'automatico'}],
          [{texto: 'Confiar en un número porque se ve bonito', desde: 'bonito'}], 'dejar'), en: 0},
      ],
    },
    '20': debate('¿Cuál de las 5 trampas te ha pasado?'),
    '21': canalYTienda('naranja'),
    '22': cierre('¿Ya no necesitas aprender fórmulas gracias a ChatGPT?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'morado',
      escenas: {
        '01': gancho([{texto: '1 + 1 + 1', color: 'blanco', tamano: 180}, {texto: '= 4', color: 'amarillo', tamano: 240}], 'fluent-emoji:exploding-head'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Factura.xlsx', anchos: [330, 330], filas: 6,
            celdas: [...tablaV('A1', [['Ítem', 'Valor'], ['A', 1], ['B', 1], ['C', 1]], {derecha: [1]}).map((c) => ({...c, hasta: c.ref.startsWith('B') && c.ref !== 'B1' ? 'realidad' : undefined})),
              {ref: 'A5', valor: 'Total', negrita: true}, {ref: 'B5', valor: 4, hasta: 'cuatro#2', alinear: 'right', ...AMARILLO},
              ...[2, 3, 4].map((r) => ({ref: `B${r}`, valor: '1,4', desde: 'realidad', alinear: 'right' as const, ...VERDE})), {ref: 'B5', valor: '4,2', desde: 'cuatro#2', alinear: 'right', ...VERDE}],
            fx: '=SUMA(B2:B4)',
            notas: [{texto: 'El formato esconde los decimales', desde: 'formato'}, {texto: 'Usa REDONDEAR sobre los valores', desde: 'redondear', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('noche'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'noche',
      escenas: {
        '01': gancho([{texto: 'TU SUMA', color: 'blanco', tamano: 170}, {texto: 'TE MIENTE', color: 'amarillo', tamano: 190}], 'fluent-emoji:lying-face', 'cuando filtras'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: '20.560', texto: 'SUMA con filtro Norte: ¡todas las zonas!', color: 'rojo', icono: 'fluent-emoji:cross-mark'},
          {en: 'trece', tipo: 'cifra', valor: '13.350', texto: 'Lo que realmente se ve en Norte', color: 'verde', icono: 'fluent-emoji:check-mark-button'},
          {en: 'subtotales', tipo: 'formula', titulo: 'Solo lo visible', formula: '=SUBTOTALES(109;Ventas[Monto])', partes: [{texto: '109', nota: 'Suma ignorando filas ocultas', desde: 'codigo'}]},
        ]),
        '03': ctaV('morado'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿RESULTADOS', color: 'blanco', tamano: 130}, {texto: 'FALSOS?', color: 'amarillo', tamano: 200}],
    fondo: 'noche',
    apoyoA: 'izq',
    insignia: 'SIN ERRORES… Y MAL',
    sticker: '1+1+1 = 4 😱',
    marco: '#E5197F',
    formula: '=SUMA(C2:C20)',
    filas: [['Vendedor', 'Monto'], ['Ana', '1.200'], ['…', '…'], ['Total', '16.250']],
    resaltarFila: 3,
  },
};
