import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/excel-cambia-fechas/manifest.json';
import m1 from '../../../public/edwin-o/excel-cambia-fechas/short-1/manifest.json';
import m2 from '../../../public/edwin-o/excel-cambia-fechas/short-2/manifest.json';
import {AMARILLO, ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas reales en el Excel 365 de Edwin (COM): canales/edwin-o/episodios/excel-cambia-fechas/codigo/resultados.md */
const PRUEBA = {archivo: 'Prueba.xlsx', hoja: 'Escribí', columnas: 3, anchos: {A: 380, B: 300, C: 420}, filas: 5};
const fila = (escribi: string, muestra: string, valor: string, desde: string) => [
  {ref: 'A', valor: escribi, desde}, {ref: 'B', valor: muestra, desde: `${desde}+0.6`, ...ROJO}, {ref: 'C', valor: valor, desde: `${desde}+1`},
];
const filasPrueba = (items: [string, string, string, string][]) => [
  ...tabla('A1', [['Escribí', 'Excel muestra', 'Valor guardado']]),
  ...items.flatMap((it, i) => fila(...it).map((c) => ({...c, ref: `${c.ref}${i + 2}`, ...(c.ref === 'C' ? {alinear: 'right' as const} : {})}))),
];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'excel-cambia-fechas',
  id: 'EdwinO-CambiaFechas',
  manifest: manifest as Manifest,
  fondoBase: 'verde',
  escenas: {
    '01': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Libro1.xlsx', hoja: 'Hoja1', columnas: 3, anchos: {A: 300, B: 260, C: 260}, filas: 4,
          celdas: [{ref: 'A1', valor: 'sep-01', desde: 'enter', ...ROJO}], escritura: [{celda: 'A1', texto: 'SEPT1', desde: 'escribo', duracion: 1, enter: 'enter'}],
          seleccion: [{celda: 'A1', desde: 0}], zoom: [{a: 'A1', desde: 0, escala: 2.2}], globos: [{a: 'A1', texto: '¡Septiembre de 2001!', desde: 'septiembre'}]}},
        {en: 'pregunto', tipo: 'titulo', lineas: [{texto: '¡FECHAS', color: 'blanco', tamano: 180}, {texto: 'INCORRECTAS!', color: 'amarillo', tamano: 170}], sub: 'Sin pedirte permiso'},
      ],
    },
    '02': presentacion(4, {titulo: 'Quédate hasta el final', texto: 'Un archivo que deja media columna con fechas equivocadas y la otra mitad en texto.', icono: 'fluent-emoji:calendar'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:adn-modelo', titulo: 'Genética + Excel', texto: 'Listas de genes publicadas en artículos científicos', lado: 'izq'},
        {en: 'cinco', tipo: 'cifra', valor: '1 de cada 5', texto: 'artículos con nombres de genes convertidos en fechas', fuente: 'Ziemann et al., Genome Biology (2016)', color: 'rojo'},
        {en: 'veintiuno', tipo: 'cifra', valor: 'más del 30 %', texto: 'en más de 11 000 artículos (2014–2020)', fuente: 'Abeysooriya et al., PLOS Comp. Biology (2021)', color: 'rojo'},
      ],
    },
    '04': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:laboratorio-pipeta', titulo: 'Agosto de 2020', texto: 'El comité que nombra los genes humanos (HGNC) renombra unos 27 genes', lado: 'der'},
        {en: 'septin', tipo: 'cronologia', titulo: 'Más fácil cambiar los genes que cambiar Excel', items: [
          {fecha: 'Ago 2020', texto: 'SEPT1 → SEPTIN1 · MARCH1 → MARCHF1', desde: 'septin', icono: 'fluent-emoji:dna'},
          {fecha: 'Oct 2023', texto: 'Excel agrega la opción para desactivar las conversiones', desde: 'octubre', icono: 'vscode-icons:file-type-excel'},
        ]},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Doce datos de oficina'},
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: 'Lo que tú escribes', items: [
          {icono: 'fluent-emoji:label', texto: 'Códigos de producto', desde: 'codigos'},
          {icono: 'fluent-emoji:identification-card', texto: 'Números de documento', desde: 'documento'},
          {icono: 'fluent-emoji:credit-card', texto: 'Cuentas y tarjetas', desde: 'cuentas'},
          {icono: 'fluent-emoji:calendar', texto: 'Fechas', desde: 'fechas'},
        ]},
        {en: 'experimento', capa: true, tipo: 'pildora', texto: '🧪 12 datos escritos a mano · Excel 365 en español', abajo: true},
      ],
    },
    '06': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'La regla', izq: {titulo: 'Lo que ves', icono: 'fluent-emoji:eye', items: [{texto: 'El formato de la celda', desde: 'mirar'}]},
          der: {titulo: 'Lo que hay adentro', icono: 'fluent-emoji:magnifying-glass-tilted-left', desde: 'revisar', items: [{texto: 'El valor guardado de verdad', desde: 'guardo'}]}},
      ],
    },
    '07': {
      paso: {n: 1, prefijo: 'GRUPO', texto: 'Todo parece una fecha'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PRUEBA, celdas: filasPrueba([['1-2', '1-feb', '1 de febrero', 'escribo'], ['3/4', '3-abr', '3 de abril', 'tres'], ['12-10', '12-oct', '12 de octubre', 'doce']]),
          globos: [{a: 'A2', texto: 'Era una talla', desde: 'talla'}, {a: 'A3', texto: 'Era una fracción', desde: 'fraccion'}]}},
        {en: 'parezca', capa: true, tipo: 'pildora', texto: 'Si parece una fecha… para Excel ES una fecha', abajo: true},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'GRUPO', texto: 'Los códigos con mes'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PRUEBA, celdas: [...filasPrueba([['SEPT1', 'sep-01', 'septiembre de 2001', 'sept'], ['MAR1', 'mar-01', 'marzo de 2001', 'mar'], ['DIC1', 'dic-01', 'diciembre de 2001', 'dic']]),
          {ref: 'A5', valor: 'MARCH1', desde: 'march'}, {ref: 'B5', valor: 'MARCH1', desde: 'march+0.6', ...VERDE}, {ref: 'C5', valor: 'texto (no cambió)', desde: 'march+1', alinear: 'right'}],
          globos: [{a: 'C5', texto: 'En español «march» no es un mes', desde: 'espanol'}]}},
        {en: 'idioma', capa: true, tipo: 'pildora', texto: '🌎 Depende del idioma de tu Excel', abajo: true},
      ],
    },
    '09': {
      paso: {n: 3, prefijo: 'GRUPO', texto: 'Los ceros que desaparecen'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PRUEBA, celdas: filasPrueba([['00123', '123', '123 (número)', 'cero'], ['0012345678', '12345678', '12345678 (número)', 'documento']])}},
        {en: 'buscas', tipo: 'tarjeta', icono: 'fluent-emoji:magnifying-glass-tilted-left', titulo: 'BUSCARX ya no lo encuentra', texto: 'Buscas «00123» y en la celda hay 123.', color: 'magenta'},
      ],
    },
    '10': {
      fondo: 'oscuro',
      paso: {n: 4, prefijo: 'GRUPO', texto: 'El dígito que se vuelve cero'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PRUEBA, celdas: filasPrueba([['4111111111111111', '4,1111E+15', '4111111111111110', 'escribo']]),
          zoom: [{a: 'C2', desde: 'reviso', escala: 1.6}], globos: [{a: 'C2', texto: '¡El último dígito es 0!', desde: 'cero'}]}},
        {en: 'quince', tipo: 'cifra', valor: '15 dígitos', texto: 'La precisión de Excel: lo demás se pierde para siempre', color: 'rojo', sfx: 'sfx:error'},
      ],
    },
    '11': {
      paso: {n: 5, prefijo: 'GRUPO', texto: 'La letra E'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PRUEBA, celdas: filasPrueba([['2E3', '2,00E+03', '2000', 'codigo']]), zoom: [{a: 'B2', desde: 'convierte', escala: 1.6}]}},
        {en: 'notacion', tipo: 'formula', titulo: 'Notación científica', formula: '2E3 = 2 × 10³ = 2000', partes: [{texto: 'E3', nota: '«por diez a la tres»', desde: 'diez'}]},
      ],
    },
    '12': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:centro-datos', titulo: 'El sistema de la empresa', texto: 'Configurado en inglés: mes / día / año', lado: 'izq'},
        {en: 'mando', tipo: 'tarjeta', icono: 'fluent-emoji:e-mail', titulo: 'pedidos.csv', texto: '«Te mando el archivo de pedidos. Ábrelo y saca los pedidos por mes.»', color: 'azul'},
        {en: 'ingles', tipo: 'comparar', izq: {titulo: 'El sistema escribe', icono: 'fluent-emoji:desktop-computer', items: [{texto: 'MES / DÍA / AÑO', desde: 'mes'}]},
          der: {titulo: 'Tu Excel lee', icono: 'vscode-icons:file-type-excel', desde: 'lee', items: [{texto: 'DÍA / MES / AÑO', desde: 'lee+0.4'}]}},
      ],
    },
    '13': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'pedidos.csv', hoja: 'pedidos', columnas: 3, anchos: {A: 220, B: 300, C: 460}, filas: 6,
          celdas: [...tabla('A1', [['Pedido', 'Fecha', 'Lo que era']]),
            {ref: 'A2', valor: 'P-1', desde: 0}, {ref: 'B2', valor: '4/03/2026', desde: 0, alinear: 'right', ...ROJO}, {ref: 'C2', valor: '3 de abril → quedó 4 de marzo', desde: 'abril'},
            {ref: 'A3', valor: 'P-2', desde: 0}, {ref: 'B3', valor: '04/13/2026', desde: 0, ...AMARILLO}, {ref: 'C3', valor: 'texto (no existe el mes 13)', desde: 'texto'},
            {ref: 'A4', valor: 'P-3', desde: 0}, {ref: 'B4', valor: '12/01/2026', desde: 0, alinear: 'right', ...ROJO}, {ref: 'C4', valor: '1 de diciembre → quedó 12 de enero', desde: 'diciembre'},
            {ref: 'A5', valor: 'P-4', desde: 0}, {ref: 'B5', valor: '01/25/2026', desde: 0, ...AMARILLO}, {ref: 'C5', valor: 'texto', desde: 'texto'}],
          globos: [{a: 'B3', texto: 'Alineado a la izquierda = texto', desde: 'textos'}]}},
        {en: 'silencio', capa: true, tipo: 'pildora', texto: '🤫 Filtros, orden y sumas por mes: todo falla en silencio', abajo: true},
      ],
    },
    '14': {
      paso: {n: 1, prefijo: 'SOLUCIÓN', texto: 'Antes de escribir'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...PRUEBA, celdas: [...tabla('A1', [['Escribí', 'Con formato Texto', '']]),
          {ref: 'A2', valor: '00123', desde: 'cero'}, {ref: 'B2', valor: '00123', desde: 'cero+0.6', ...VERDE},
          {ref: 'A3', valor: '1234567890123456789', desde: 'dieciseis'}, {ref: 'B3', valor: '1234567890123456789', desde: 'dieciseis+0.6', ...VERDE},
          {ref: 'A4', valor: "'00123", desde: 'apostrofo'}, {ref: 'B4', valor: '00123', desde: 'apostrofo+0.6', ...VERDE}]}},
        {en: 'texto', capa: true, tipo: 'pildora', texto: 'Inicio › Formato de número › Texto (antes de escribir)', abajo: true},
      ],
    },
    '15': {
      paso: {n: 2, prefijo: 'SOLUCIÓN', texto: 'La opción de 2023'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Archivo › Opciones › Datos › Conversión automática de datos', items: [
          {texto: 'Quitar los ceros a la izquierda', desde: 'ceros', icono: 'fluent-emoji:white-large-square'},
          {texto: 'Números largos en notación científica', desde: 'largos', icono: 'fluent-emoji:white-large-square'},
          {texto: 'Convertir la letra «E»', desde: 'letra', icono: 'fluent-emoji:white-large-square'},
          {texto: 'Convertir en fechas', desde: 'fechas', icono: 'fluent-emoji:white-large-square'},
        ]},
        {en: 'repara', capa: true, tipo: 'pildora', texto: '⚠️ Aplica a lo nuevo: no repara lo que ya cambió', abajo: true},
      ],
    },
    '16': {
      paso: {n: 3, prefijo: 'SOLUCIÓN', texto: 'Importar, no abrir'},
      bloques: [
        {en: 0, tipo: 'errores', titulo: 'Archivos de otros sistemas', items: [
          {mal: 'Doble clic al CSV', bien: 'Datos › desde texto o CSV', desde: 'importalos'},
          {mal: 'Confiar en la columna de fecha', bien: 'Cambiar tipo › Usar configuración regional', desde: 'editor'},
        ]},
        {en: 'estados', capa: true, tipo: 'pildora', texto: '🌐 Configuración regional: Inglés (Estados Unidos)', abajo: true},
      ],
    },
    '17': {
      paso: {n: 'ARREGLOS', prefijo: '🩹', texto: 'Lo que ya se dañó'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Devolver los ceros', formula: '=TEXTO(A1;"00000")', partes: [{texto: '"00000"', nota: '123 → 00123', desde: 'ceros'}]},
        {en: 'reves', tipo: 'formula', titulo: 'Día y mes al revés', formula: '=FECHA(AÑO(A2);DIA(A2);MES(A2))', partes: [{texto: 'DIA(A2);MES(A2)', nota: '4 de marzo → 3 de abril', desde: 'intercambiando'}]},
        {en: 'texto#2', tipo: 'formula', titulo: 'Las que quedaron como texto', formula: '=FECHA(DERECHA(A3;4);IZQUIERDA(A3;2);EXTRAE(A3;4;2))', partes: [{texto: 'IZQUIERDA(A3;2)', nota: '04/13/2026 → 13 de abril', desde: 'izquierda'}]},
        {en: 'perdio', capa: true, tipo: 'pildora', texto: '💀 El dígito 16 no tiene arreglo', abajo: true},
      ],
    },
    '18': {
      bloques: [
        {en: 0, tipo: 'cifra', valor: '10 de 12', texto: 'datos cambiados sin avisar', color: 'rojo'},
        {en: 'perdio', tipo: 'cifra', valor: '1', texto: 'perdido para siempre: el dígito 16', color: 'rojo'},
        {en: 'adivinar', tipo: 'titulo', lineas: [{texto: 'Excel intenta adivinar…', color: 'blanco', tamano: 110}, {texto: 'Y A VECES ADIVINA MAL', color: 'amarillo', tamano: 130}]},
      ],
    },
    '19': aporte('Un consejo que doy siempre', 'Los números que no se suman (documentos, teléfonos, códigos) no son números: son textos.', [
      {en: 'principio', capa: true, tipo: 'pildora', texto: '📌 Guárdalos como texto desde el principio', abajo: true},
    ]),
    '20': {
      bloques: [
        {...veredicto([{texto: 'Entender los tipos de datos', desde: 'tipos'}, {texto: 'Número · fecha · texto', desde: 'numero'}],
          [{texto: 'Abrir CSV con doble clic', desde: 'abrir'}, {texto: 'Confiar en lo que ves', desde: 'confiar'}], 'dejar'), en: 0},
      ],
    },
    '21': debate('¿Qué dato te ha cambiado Excel sin permiso?'),
    '22': canalYTienda('oscuro'),
    '23': cierre('¿La IA convierte a cualquiera en analista de datos?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'verde',
      escenas: {
        '01': gancho([{texto: 'SEPT1', color: 'blanco', tamano: 200}, {texto: '→ SEP-01', color: 'amarillo', tamano: 170}], 'fluent-emoji:calendar', 'Excel lo volvió fecha'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Prueba.xlsx', anchos: [360, 470], filas: 5,
            celdas: [...tablaV('A1', [['Escribí', 'Excel guardó']]), {ref: 'A2', valor: 'MAR1', desde: 'mar'}, {ref: 'B2', valor: 'marzo 2001', desde: 'mar+0.5', ...ROJO},
              {ref: 'A3', valor: '1-2', desde: 'guion'}, {ref: 'B3', valor: '1 de febrero', desde: 'guion+0.5', ...ROJO},
              {ref: 'A4', valor: '2E3', desde: 'tres'}, {ref: 'B4', valor: '2000', desde: 'mil#2', ...ROJO}],
            notas: [{texto: 'Formato Texto antes de escribir ✓', desde: 'solucion', color: '#1E9E4A'}, {texto: "O un apóstrofo: '2E3", desde: 'apostrofo', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('oscuro'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'oscuro',
      escenas: {
        '01': gancho([{texto: '16 DÍGITOS', color: 'blanco', tamano: 160}, {texto: 'MIRA EL ÚLTIMO', color: 'amarillo', tamano: 140}], 'fluent-emoji:eyes'),
        '02': escenaV([
          {en: 0, tipo: 'cifra', valor: '…1110', texto: 'Escribí 4111111111111111: el último dígito se volvió 0', color: 'rojo', icono: 'fluent-emoji:cross-mark'},
          {en: 'quince', tipo: 'cifra', valor: '15', texto: 'dígitos de precisión: lo demás se pierde', color: 'rojo'},
          {en: 'regla', tipo: 'gancho', lineas: [{texto: 'SI NO SE SUMA,', color: 'blanco', tamano: 130}, {texto: 'ES TEXTO', color: 'amarillo', tamano: 190}], icono: 'fluent-emoji:light-bulb'},
        ]),
        '03': ctaV('verde'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¡FECHAS', color: 'blanco', tamano: 160}, {texto: 'INCORRECTAS!', color: 'amarillo', tamano: 150}],
    fondo: 'verde',
    apoyoA: 'izq',
    insignia: '10 DE 12 CAMBIADOS',
    sticker: 'SEPT1 → sep-01',
    marco: '#B3261E',
    filas: [['Escribí', 'Excel guardó'], ['SEPT1', 'sep-01'], ['00123', '123'], ['2E3', '2000']],
    resaltarFila: 1,
  },
};
