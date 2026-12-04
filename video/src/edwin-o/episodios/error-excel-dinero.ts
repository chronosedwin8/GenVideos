import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/error-excel-dinero/manifest.json';
import m1 from '../../../public/edwin-o/error-excel-dinero/short-1/manifest.json';
import m2 from '../../../public/edwin-o/error-excel-dinero/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Réplicas en Excel 365 real (COM): canales/edwin-o/episodios/error-excel-dinero/codigo/resultados_com.txt · fuentes en ficha.md */
const PRECIOS = {archivo: 'Lista_precios.xlsx', hoja: 'Precios', columnas: 2, anchos: {A: 300, B: 220}, filas: 6};
const antes = tabla('A1', [['Producto', 'Precio'], ['Cable', 12], ['Tornillo', 1], ['Motor', 450], ['Batería', 80]], {derecha: [1]});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'error-excel-dinero',
  id: 'EdwinO-ErrorDinero',
  manifest: manifest as Manifest,
  fondoBase: 'oscuro',
  escenas: {
    '01': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Tres errores de un lunes cualquiera', items: [
          {texto: 'Un signo menos', desde: 'signo', icono: 'fluent-emoji:minus'},
          {texto: 'Una división mal hecha', desde: 'division', icono: 'fluent-emoji:divide'},
          {texto: 'Filas pegadas en el lugar equivocado', desde: 'filas', icono: 'fluent-emoji:clipboard'},
        ]},
        {en: 'millones', tipo: 'titulo', lineas: [{texto: '¡MILLONES', color: 'amarillo', tamano: 200}, {texto: 'PERDIDOS!', color: 'blanco', tamano: 190}], sfx: 'sfx:caja'},
        {en: 'controles', capa: true, tipo: 'pildora', texto: '🛡️ 3 casos reales · réplica en Excel · 5 controles', abajo: true},
      ],
    },
    '02': presentacion(8, {titulo: 'Quédate hasta el final', texto: '5 controles para cualquier archivo que maneje dinero.', icono: 'fluent-emoji:shield'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Los tres casos', items: [
          {icono: 'fluent-emoji:chart-decreasing', texto: 'Un fondo de inversión', desde: 'casos'},
          {icono: 'fluent-emoji:bank', texto: 'Un banco', desde: 'casos+0.4'},
          {icono: 'fluent-emoji:high-voltage', texto: 'Una empresa de energía', desde: 'casos+0.8'},
        ]},
        {en: 'virus', capa: true, tipo: 'pildora', texto: 'Ni virus ni ataques: errores humanos que nadie revisó', abajo: true},
      ],
    },
    '04': {
      fondo: 'naranja',
      paso: {n: 1, prefijo: 'CASO', texto: 'Fidelity · 1994'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:bolsa-nueva-york', titulo: 'Diciembre de 1994', texto: 'El fondo Magellan, de Fidelity, cancela el dividendo de fin de año que había estimado', lado: 'izq'},
        {en: 'razon', capa: true, tipo: 'pildora', texto: '¿La razón? Una hoja de cálculo de impuestos', abajo: true},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'Lo que debía ser', icono: 'fluent-emoji:chart-decreasing', items: [{texto: 'Pérdida: −1.300 millones', desde: 'perdida', icono: '✓'}]},
          der: {titulo: 'Lo que quedó', icono: 'fluent-emoji:chart-increasing', desde: 'convirtio', items: [{texto: 'Ganancia: +1.300 millones', desde: 'ganancia', icono: '✗'}]}},
        {en: 'diferencia', tipo: 'cifra', valor: '2.600 millones', texto: 'de dólares de diferencia en la estimación', fuente: 'RISKS Digest, 1995 · prensa de dic 1994', color: 'rojo', sfx: 'sfx:error'},
      ],
    },
    '06': {
      paso: {n: 1, prefijo: 'RÉPLICA', texto: 'Un solo carácter'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Impuestos.xlsx', hoja: 'Dividendo', columnas: 3, anchos: {A: 320, B: 220, C: 220}, filas: 5,
          celdas: [...tabla('A1', [['Concepto', 'Debía ser', 'Quedó']]), {ref: 'A2', valor: 'Resultado de capital (miles de millones)', desde: 0},
            {ref: 'B2', valor: '-1,3', desde: 'menos', alinear: 'right', ...VERDE}, {ref: 'C2', valor: '1,3', desde: 'contra', alinear: 'right', ...ROJO},
            {ref: 'A3', valor: 'Diferencia', desde: 'diferencia', negrita: true}, {ref: 'C3', valor: '2,6', desde: 'seis', alinear: 'right', ...AMARILLO}],
          fx: '=C2-B2', seleccion: [{celda: 'C3', desde: 'diferencia'}], zoom: [{a: 'B2', desde: 'caracter', escala: 1.6}],
          globos: [{a: 'C2', texto: 'Se ve perfectamente normal', desde: 'normales'}]}},
      ],
    },
    '07': {
      paso: {n: 2, prefijo: 'CASO', texto: 'JPMorgan · 2012'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:rascacielos-banco', titulo: '2012 · «La ballena de Londres»', texto: 'Pérdidas de unos 6.200 millones de dólares', lado: 'der'},
        {en: 'causas', tipo: 'tarjeta', icono: 'fluent-emoji:magnifying-glass-tilted-left', titulo: 'El informe interno del banco', texto: 'Encontró un error en la hoja de cálculo que medía el riesgo.', color: 'azul'},
      ],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Un paso del modelo de riesgo', izq: {titulo: 'Debía', icono: 'fluent-emoji:check-mark-button', items: [{texto: 'Dividir entre el PROMEDIO', desde: 'promedio', icono: '✓'}]},
          der: {titulo: 'Hacía', icono: 'fluent-emoji:cross-mark', desde: 'dividia', items: [{texto: 'Dividir entre la SUMA', desde: 'suma', icono: '✗'}]}},
        {en: 'volatilidad', tipo: 'cifra', valor: '½', texto: 'la volatilidad calculada: el riesgo se veía más pequeño', fuente: 'Informe del grupo de trabajo de JPMorgan (ene 2013)', color: 'rojo'},
        {en: 'copiar', tipo: 'tarjeta', icono: 'fluent-emoji:clipboard', titulo: 'Copiar y pegar a mano', texto: '«Un proceso propenso a errores». El banco dejó de usar ese modelo en 2012.', color: 'magenta'},
        {en: 'ojo', capa: true, tipo: 'pildora', texto: 'No causó la pérdida por sí solo… pero escondió el riesgo', abajo: true},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'RÉPLICA', texto: 'Suma en vez de promedio'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Riesgo.xlsx', hoja: 'Modelo', columnas: 4, anchos: {A: 220, B: 220, C: 300, D: 300}, filas: 4,
          celdas: [...tabla('A1', [['Tasa vieja', 'Tasa nueva', '÷ PROMEDIO', '÷ SUMA']]), {ref: 'A2', valor: '2 %', desde: 'vieja', alinear: 'right'}, {ref: 'B2', valor: '3 %', desde: 'nueva', alinear: 'right'},
            {ref: 'C2', valor: '0,4', desde: 'cuatro', alinear: 'right', ...VERDE}, {ref: 'D2', valor: '0,2', desde: 'dos#2', alinear: 'right', ...ROJO}],
          globos: [{a: 'D2', texto: '¡Exactamente la mitad!', desde: 'mitad'}]}},
        {en: 'palabra', tipo: 'formula', titulo: 'Una sola palabra distinta', formula: '=(B2-A2)/SUMA(A2:B2)', partes: [{texto: 'SUMA', nota: 'Debía ser PROMEDIO', desde: 'suma#2'}]},
      ],
    },
    '10': {
      paso: {n: 3, prefijo: 'CASO', texto: 'TransAlta · 2003'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:torres-electricas', titulo: 'Junio de 2003', texto: 'Pérdida de 24 millones de dólares en una subasta de contratos de transmisión', lado: 'izq'},
        {en: 'literalmente', tipo: 'tarjeta', icono: 'fluent-emoji:scissors', titulo: '«Literalmente un error de cortar y pegar»', texto: 'Así lo describió su director ejecutivo.', color: 'magenta'},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Qué pasó', items: [
          {texto: 'Filas desalineadas en las ofertas', desde: 'desalineadas', icono: 'fluent-emoji:shuffle-tracks-button'},
          {texto: 'Más contratos de los que quería', desde: 'contratos', icono: 'fluent-emoji:page-facing-up'},
          {texto: 'A precios más altos', desde: 'precios', icono: 'fluent-emoji:money-with-wings'},
        ]},
        {en: 'retirar', capa: true, tipo: 'pildora', texto: '⛔ Las ofertas no se podían retirar', abajo: true},
      ],
    },
    '12': {
      paso: {n: 3, prefijo: 'RÉPLICA', texto: 'Ordenar una sola columna'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PRECIOS, celdas: [...antes.map((c) => (c.ref.startsWith('B') && c.ref !== 'B1' ? {...c, hasta: 'ordeno+0.8'} : c)),
          ...[450, 80, 12, 1].map((v, i) => ({ref: `B${i + 2}`, valor: v, desde: 'ordeno+0.8', alinear: 'right' as const, ...ROJO}))],
          resaltes: [{rango: 'B2:B5', desde: 'selecciono', hasta: 'ordeno+0.8', color: '#3DD6C8'}],
          globos: [{a: 'B2', texto: '¡El cable cuesta 450!', desde: 'ahora'}, {a: 'B4', texto: 'Y el motor, 12', desde: 'motor#2'}]}},
        {en: 'advierte', capa: true, tipo: 'pildora', texto: 'Excel pregunta: «Ampliar la selección» ✓ · «Continuar con la selección actual» ✗', abajo: true, tamano: 42},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Se cometen en menos de un segundo', items: [
          {titulo: 'Borrar un signo', texto: '−1,3 → 1,3', icono: 'fluent-emoji:minus', desde: 'borrar'},
          {titulo: 'SUMA por PROMEDIO', texto: '0,4 → 0,2', icono: 'fluent-emoji:divide', desde: 'escribir'},
          {titulo: 'Ordenar una columna', texto: 'Precios mezclados', icono: 'fluent-emoji:shuffle-tracks-button', desde: 'ordenar'},
        ]},
        {en: 'validas', capa: true, tipo: 'pildora', texto: 'Para Excel son operaciones válidas: ningún error', abajo: true},
        {en: 'leccion', tipo: 'comparar', izq: {titulo: 'Detectado en 5 minutos', icono: 'fluent-emoji:stopwatch', items: [{texto: 'Cuesta 5 minutos', desde: 'cinco', icono: '✓'}]},
          der: {titulo: 'Detectado meses después', icono: 'fluent-emoji:money-with-wings', desde: 'despues', items: [{texto: 'Puede costar millones', desde: 'costar', icono: '✗'}]}},
        {en: 'senal', tipo: 'lista', titulo: 'Casi siempre hubo una señal', items: [
          {texto: 'Un número que no cuadraba', desde: 'cuadraba', icono: 'fluent-emoji:warning'},
          {texto: 'Una cifra demasiado buena', desde: 'buena', icono: 'fluent-emoji:warning'},
          {texto: 'Un riesgo de pronto muy pequeño', desde: 'riesgo', icono: 'fluent-emoji:warning'},
        ]},
      ],
    },
    '14': {
      fondo: 'azul',
      paso: {n: '1 · 2', prefijo: 'CONTROL', texto: ''},
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'Los 5 controles', items: [
          {titulo: '1. Totales de control', texto: 'El mismo resultado por dos caminos', icono: 'fluent-emoji:balance-scale', desde: 'uno'},
          {titulo: '2. Cuatro ojos', texto: 'Que otra persona revise', icono: 'fluent-emoji:eyes', desde: 'dos'},
        ]},
      ],
    },
    '15': {
      fondo: 'azul',
      paso: {n: '3 · 4', prefijo: 'CONTROL', texto: ''},
      bloques: [
        {en: 0, tipo: 'tarjetas', items: [
          {titulo: '3. Conecta, no copies', texto: 'Power Query y tablas', icono: 'fluent-emoji:link', desde: 'tres'},
          {titulo: '4. Reglas de signo', texto: 'Validación + formato condicional', icono: 'fluent-emoji:triangular-flag', desde: 'cuatro'},
        ]},
      ],
    },
    '16': {
      fondo: 'azul',
      paso: {n: 5, prefijo: 'CONTROL', texto: 'Protege las fórmulas'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:locked', titulo: 'Revisar › Proteger hoja', texto: 'Desbloquea solo las celdas de datos y protege el resto.', color: 'azul'},
        {en: 'ordenes', tipo: 'teclas', teclas: ['Ctrl', 'T'], texto: 'Una tabla ordena todas las columnas juntas'},
      ],
    },
    '17': aporte('Como consultor', 'El error más caro casi nunca fue una fórmula complicada: fue una sencilla que nadie revisó.', [
      {en: 'confiaban', capa: true, tipo: 'pildora', texto: '«Todos confiaban en el archivo»', abajo: true},
    ]),
    '18': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Excel hace exactamente', color: 'blanco', tamano: 110}, {texto: 'LO QUE LE PIDES', color: 'amarillo', tamano: 150}]},
        {...veredicto([{texto: 'Totales de control', desde: 'totales'}, {texto: 'Otra persona', desde: 'persona'}, {texto: 'Datos conectados', desde: 'conectados'}, {texto: 'Reglas de signos', desde: 'reglas'}, {texto: 'Fórmulas protegidas', desde: 'protegidas'}],
          [{texto: 'Confiar porque «siempre ha funcionado»', desde: 'confiar'}], 'dejar'), en: 'disciplina'},
      ],
    },
    '19': debate('¿Cuál es el error más caro que has visto en Excel?'),
    '20': canalYTienda('naranja'),
    '21': cierre('Excel sin filtros · lote 2'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'oscuro',
      escenas: {
        '01': gancho([{texto: 'UN SIGNO −', color: 'blanco', tamano: 170}, {texto: '2.600', color: 'amarillo', tamano: 220}, {texto: 'MILLONES', color: 'amarillo', tamano: 160}], 'fluent-emoji:money-with-wings'),
        '02': escenaV([
          {en: 0, tipo: 'foto', src: 'img:bolsa-nueva-york', titulo: '1994 · Fidelity Magellan'},
          {en: 'contador', tipo: 'comparar', arriba: {titulo: 'Debía ser', texto: 'Pérdida de −1.300 millones', icono: 'fluent-emoji:chart-decreasing'}, abajo: {titulo: 'Quedó', texto: 'Ganancia de +1.300 millones', icono: 'fluent-emoji:chart-increasing', desde: 'ganancia'}},
          {en: 'reglas', tipo: 'lista', titulo: 'Para que no te pase', items: [{texto: 'Reglas de signo', desde: 'reglas', icono: 'fluent-emoji:triangular-flag'}, {texto: 'Otra persona revisa', desde: 'persona', icono: 'fluent-emoji:eyes'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: 'NUNCA', color: 'rojo', tamano: 200}, {texto: 'ORDENES', color: 'blanco', tamano: 160}, {texto: 'UNA COLUMNA', color: 'amarillo', tamano: 150}], 'fluent-emoji:warning'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Precios.xlsx', anchos: [420, 400], filas: 5,
            celdas: [...tablaV('A1', [['Producto', 'Precio'], ['Cable', 12], ['Tornillo', 1], ['Motor', 450], ['Batería', 80]], {derecha: [1]}).map((c) => (c.ref.startsWith('B') && c.ref !== 'B1' ? {...c, hasta: 'ordeno+0.8'} : c)),
              ...[450, 80, 12, 1].map((v, i) => ({ref: `B${i + 2}`, valor: v, desde: 'ordeno+0.8', alinear: 'right' as const, ...ROJO}))],
            notas: [{texto: 'El cable cuesta 450 ✗', desde: 'ahora'}, {texto: '«Ampliar la selección» ✓', desde: 'advierte', color: '#1E9E4A'}, {texto: 'O mejor: tabla con Ctrl+T', desde: 'tabla', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('oscuro'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¡MILLONES', color: 'amarillo', tamano: 170}, {texto: 'PERDIDOS!', color: 'blanco', tamano: 170}],
    fondo: 'oscuro',
    apoyoA: 'der',
    insignia: 'CASOS VERDADEROS',
    sticker: '−1,3 → +1,3 = 2.600 M',
    marco: '#FFE500',
    figura: 'img:bolsa-nueva-york',
  },
};
