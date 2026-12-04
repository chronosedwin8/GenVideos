import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/ocultar-filas-no-protege/manifest.json';
import m1 from '../../../public/edwin-o/ocultar-filas-no-protege/short-1/manifest.json';
import m2 from '../../../public/edwin-o/ocultar-filas-no-protege/short-2/manifest.json';
import {ROJO, VERDE, aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, tablaV, veredicto} from './sinfiltros/ayudas';

/* Pruebas en Excel 365 real (COM): canales/edwin-o/episodios/ocultar-filas-no-protege/codigo/resultados_com.txt · caso Barclays/Lehman (oct 2008) */
const NOM = [['Empleado', 'Salario'], ['Ana', 2800], ['Luis', 3100], ['Gerente', 9500], ['Directora', 12000], ['Pedro', 2900]];
const H = {archivo: 'Nomina.xlsx', hoja: 'Nomina', columnas: 4, anchos: {A: 260, B: 200, C: 60, D: 300}, filas: 8};
/** Hoja con las filas 4 y 5 «ocultas»: se omiten de la vista (los números de fila no se pueden saltar, así que se muestran sin ellas). */
const visibles = tabla('A1', [NOM[0], NOM[1], NOM[2], NOM[5]], {derecha: [1]});

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'ocultar-filas-no-protege',
  id: 'EdwinO-OcultarFilas',
  manifest: manifest as Manifest,
  fondoBase: 'oscuro',
  escenas: {
    '01': {
      fondo: 'naranja',
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: visibles, globos: [{a: 'B3', texto: 'Dirección: oculta 🙈', desde: 'ocultas'}]}},
        {en: 'seguro', tipo: 'titulo', lineas: [{texto: '¡TUS DATOS', color: 'blanco', tamano: 170}, {texto: 'ESTÁN EXPUESTOS!', color: 'amarillo', tamano: 150}]},
        {en: 'cuatro', capa: true, tipo: 'pildora', texto: '🔓 4 formas de ver lo oculto · y cómo proteger de verdad', abajo: true},
      ],
    },
    '02': presentacion(12, {titulo: 'Quédate hasta el final', texto: 'La hoja protegida con contraseña tampoco se salva.', icono: 'fluent-emoji:locked'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:bolsa-nueva-york', titulo: 'Barclays · Lehman Brothers · 2008', texto: 'Una compra de activos en plena crisis financiera', lado: 'izq'},
        {en: 'origen', capa: true, tipo: 'pildora', texto: '¿El origen? Una hoja de cálculo con filas ocultas', abajo: true},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'cronologia', titulo: 'Qué pasó (según lo informado en el tribunal)', items: [
          {fecha: 'Sep 2008', texto: 'Lista de contratos con filas ocultas marcadas para NO incluir', desde: 'lista', icono: 'fluent-emoji:page-facing-up'},
          {fecha: 'Esa noche', texto: 'Al ajustar el alto de las filas para el PDF, reaparecen sin su marca', desde: 'reformatear', icono: 'fluent-emoji:eyes'},
          {fecha: '22 sep', texto: 'Se cierra la venta con 179 contratos de más', desde: 'veintidos', icono: 'fluent-emoji:handshake'},
          {fecha: '1 oct', texto: 'Se descubre el error · moción ante el tribunal', desde: 'primero', icono: 'fluent-emoji:balance-scale'},
        ]},
        {en: 'ocultar', capa: true, tipo: 'pildora', texto: 'Ocultar no es lo mismo que quitar', abajo: true},
      ],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Una nómina'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: tabla('A1', NOM, {derecha: [1]}), resaltes: [{rango: 'A4:B5', desde: 'oculto', color: '#E5197F'}]}, hasta: 'pantalla'},
        {en: 'pantalla', tipo: 'hoja', hoja: {...H, celdas: visibles}},
        {en: 'jefe', capa: true, tipo: 'pildora', texto: '«Envíamela sin los salarios de dirección»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: '4 intentos de ver lo oculto', desde: 'cuatro', icono: 'fluent-emoji:detective'},
        {texto: 'Sin descifrar contraseñas', desde: 'contrasenas', icono: 'fluent-emoji:key'},
        {texto: 'Solo con Excel', desde: 'excel', icono: 'vscode-icons:file-type-excel'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'INTENTO', texto: 'La suma delata'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, celdas: [...visibles, {ref: 'D1', valor: 'SUMA de la columna', desde: 'suma', negrita: true}, {ref: 'D2', valor: 30300, desde: 'treinta', alinear: 'right', ...ROJO}],
          fx: '=SUMA(B2:B6)', seleccion: [{celda: 'D2', desde: 0}], globos: [{a: 'D2', texto: 'Visibles: 8.800 → ocultos: 21.500', desde: 'resta'}]}},
      ],
    },
    '08': {
      paso: {n: 2, prefijo: 'INTENTO', texto: 'Copiar y pegar'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {...H, hoja: 'Hoja2', celdas: tabla('A1', NOM, {derecha: [1], desde: 'pego', estilo: (f) => (f === 3 || f === 4 ? ROJO : undefined)}),
          globos: [{a: 'B5', texto: '¡Aparecieron!', desde: 'aparecen'}]}},
        {en: 'viajan', capa: true, tipo: 'pildora', texto: 'Las filas ocultas a mano viajan con la copia', abajo: true},
      ],
    },
    '09': {
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'En pantalla se ven igual…', izq: {titulo: 'Ocultas a mano', icono: 'fluent-emoji:clipboard', items: [{texto: 'Copiar copia las 5 filas', desde: 'filtro', icono: '✗'}]},
          der: {titulo: 'Filtradas', icono: 'lucide:filter', desde: 'copia#2', items: [{texto: 'Copiar copia solo las visibles', desde: 'visibles', icono: '✓'}]}},
        {en: 'especial', tipo: 'teclas', teclas: ['Alt', ','], texto: 'Solo celdas visibles (Excel en español)'},
      ],
    },
    '10': {
      paso: {n: 3, prefijo: 'INTENTO', texto: 'Mostrar'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Dos clics', items: [
          {texto: 'Los números de fila saltan del 3 al 6', desde: 'saltan', icono: 'fluent-emoji:eyes'},
          {texto: 'Selecciona alrededor › clic derecho › Mostrar', desde: 'derecho', icono: 'fluent-emoji:computer-mouse'},
          {texto: 'Igual con las columnas', desde: 'columnas', icono: 'fluent-emoji:left-right-arrow'},
        ]},
      ],
    },
    '11': {
      paso: {n: 'BONUS', prefijo: '🎁', texto: 'La columna oculta'},
      bloques: [
        {en: 0, tipo: 'formula', titulo: 'Desde otra hoja', formula: '=BUSCARX("Directora";Nomina!A:A;Nomina!B:B)', partes: [{texto: 'Nomina!B:B', nota: 'Columna oculta… → 12.000', desde: 'resultado'}]},
        {en: 'igual', capa: true, tipo: 'pildora', texto: 'Para una fórmula, oculta = visible', abajo: true},
      ],
    },
    '12': {
      fondo: 'naranja',
      paso: {n: 4, prefijo: 'INTENTO', texto: 'Hoja oculta y protegida'},
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'Hoja «Nomina»', items: [{texto: 'Oculta ✓', desde: 'oculto', icono: 'fluent-emoji:see-no-evil-monkey'}, {texto: 'Protegida con contraseña ✓', desde: 'protejo', icono: 'fluent-emoji:locked'}]},
        {en: 'escribo', tipo: 'formula', titulo: 'Desde otra hoja', formula: '=Nomina!B5', partes: [{texto: 'B5', nota: '→ 12.000 (la directora)', desde: 'doce'}]},
        {en: 'proteger', capa: true, tipo: 'pildora', texto: 'Proteger evita que la modifiquen, no que la lean', abajo: true, sfx: 'sfx:error'},
      ],
    },
    '13': {
      bloques: [
        {en: 0, tipo: 'cifra', valor: '4 de 4', texto: 'intentos para ver lo oculto · ninguno necesitó contraseña', color: 'rojo'},
        {en: 'cortina', tipo: 'titulo', lineas: [{texto: 'Ocultar es como', color: 'blanco', tamano: 120}, {texto: 'CERRAR UNA CORTINA', color: 'amarillo', tamano: 140}]},
      ],
    },
    '14': {
      fondo: 'azul',
      paso: {n: 1, prefijo: 'PROTEGER', texto: 'No lo envíes'},
      bloques: [{en: 0, tipo: 'lista', titulo: 'Una copia limpia', items: [
        {texto: 'Haz una copia del archivo', desde: 'copia', icono: 'fluent-emoji:clipboard'},
        {texto: 'Elimina las filas sensibles (no las ocultes)', desde: 'elimina', icono: 'fluent-emoji:wastebasket'},
        {texto: 'Pega como valores', desde: 'valores', icono: 'fluent-emoji:check-mark-button'},
      ]}],
    },
    '15': {
      fondo: 'azul',
      paso: {n: 2, prefijo: 'PROTEGER', texto: 'Inspeccionar'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:magnifying-glass-tilted-left', titulo: 'Archivo › Información › Comprobar si hay problemas › Inspeccionar documento', texto: 'Avisa de filas, columnas y hojas ocultas, comentarios y datos personales.', color: 'azul'},
      ],
    },
    '16': {
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:building-construction', titulo: 'Revisar › Proteger libro', texto: 'Protege la estructura (mostrar, ocultar, mover hojas). No cifra el contenido.', color: 'magenta'}],
    },
    '17': {
      fondo: 'azul',
      paso: {n: 3, prefijo: 'PROTEGER', texto: 'Cifrar'},
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:locked-with-key', titulo: 'Archivo › Información › Proteger libro › Cifrar con contraseña', texto: 'Nadie lo abre sin la contraseña.', color: 'verde'},
        {en: 'olvides', capa: true, tipo: 'pildora', texto: '⚠️ No la olvides: no hay forma sencilla de recuperarla', abajo: true},
      ],
    },
    '18': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Protecciones.xlsx', hoja: 'Resumen', columnas: 2, anchos: {A: 380, B: 560}, filas: 5,
          celdas: [...tabla('A1', [['Opción', 'Qué hace de verdad']]),
            {ref: 'A2', valor: 'Ocultar', desde: 'ocultar'}, {ref: 'B2', valor: 'Solo cambia lo que se ve', desde: 'ocultar', ...ROJO},
            {ref: 'A3', valor: 'Proteger la hoja', desde: 'proteger'}, {ref: 'B3', valor: 'Evita cambios, no la lectura', desde: 'proteger', ...ROJO},
            {ref: 'A4', valor: 'Cifrar el libro', desde: 'cifrar'}, {ref: 'B4', valor: 'Evita abrirlo sin contraseña', desde: 'cifrar', ...VERDE},
            {ref: 'A5', valor: 'Eliminar antes de enviar', desde: 'eliminar'}, {ref: 'B5', valor: 'El dato ni siquiera viaja', desde: 'eliminar', ...VERDE}]}},
      ],
    },
    '19': aporte('Mi regla en cualquier empresa', 'Si un archivo sale de tus manos, asume que todo lo que contiene, oculto o no, lo va a ver alguien.'),
    '20': {
      bloques: [
        {...veredicto([{texto: 'Ocultar para ordenar la vista', desde: 'ordenar'}, {texto: 'Inspeccionar el documento', desde: 'inspeccionar'}, {texto: 'Cifrar lo confidencial', desde: 'cifrar'}],
          [{texto: 'Ocultar datos sensibles antes de enviar', desde: 'sensibles'}], 'dejar'), en: 0},
      ],
    },
    '21': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Pasa el inspector de documentos al último archivo que enviaste.', color: 'magenta'}],
    },
    '22': debate('¿Has descubierto datos ocultos en un archivo?'),
    '23': canalYTienda('naranja'),
    '24': cierre('BUSCARV tiene un problema'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'oscuro',
      escenas: {
        '01': gancho([{texto: 'OCULTAR', color: 'blanco', tamano: 170}, {texto: 'NO PROTEGE', color: 'amarillo', tamano: 170}], 'fluent-emoji:see-no-evil-monkey'),
        '02': escenaV([
          {en: 0, tipo: 'hoja', archivo: 'Copia.xlsx', anchos: [440, 400], filas: 7, celdas: tablaV('A1', NOM, {derecha: [1], estilo: (f) => (f === 3 || f === 4 ? ROJO : undefined)}),
            notas: [{texto: 'Copiar y pegar → aparecen las ocultas', desde: 'copie', color: '#B3261E'}, {texto: 'No lo envíes: elimínalo de la copia ✓', desde: 'envies', color: '#1E9E4A'}]},
        ]),
        '03': ctaV('naranja'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'naranja',
      escenas: {
        '01': gancho([{texto: 'CON CONTRASEÑA…', color: 'blanco', tamano: 140}, {texto: 'Y LA LEÍ', color: 'amarillo', tamano: 190}], 'fluent-emoji:locked'),
        '02': escenaV([
          {en: 0, tipo: 'formula', titulo: 'Desde otra hoja', formula: '=Nomina!B5', partes: [{texto: 'B5', nota: '→ 12.000', desde: 'directora'}]},
          {en: 'modifiquen', tipo: 'comparar', arriba: {titulo: 'Proteger la hoja', texto: 'Evita cambios, no la lectura', icono: 'fluent-emoji:cross-mark'}, abajo: {titulo: 'Cifrar el libro', texto: 'Nadie lo abre sin contraseña', icono: 'fluent-emoji:locked-with-key', desde: 'cifralo'}},
        ]),
        '03': ctaV('oscuro'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: 'OCULTAR', color: 'blanco', tamano: 150}, {texto: 'NO', color: 'rojo', tamano: 190}, {texto: 'PROTEGE', color: 'amarillo', tamano: 160}],
    fondo: 'oscuro',
    apoyoA: 'der',
    insignia: '4 DE 4 VISTOS',
    sticker: '🔓 ¡Expuestos!',
    marco: '#FFE500',
    filas: [['Empleado', 'Salario'], ['Ana', '2.800'], ['Directora', '12.000'], ['Pedro', '2.900']],
    resaltarFila: 2,
  },
};
