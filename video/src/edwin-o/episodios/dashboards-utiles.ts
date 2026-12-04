import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/dashboards-utiles/manifest.json';
import m1 from '../../../public/edwin-o/dashboards-utiles/short-1/manifest.json';
import m2 from '../../../public/edwin-o/dashboards-utiles/short-2/manifest.json';
import {aporte, canalYTienda, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, veredicto} from './sinfiltros/ayudas';

/* Gráficos reales creados y exportados en Excel 365 (COM): canales/edwin-o/episodios/dashboards-utiles/codigo/ */

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'dashboards-utiles',
  id: 'EdwinO-Dashboards',
  manifest: manifest as Manifest,
  fondoBase: 'cuadricula',
  escenas: {
    '01': {
      fondo: 'oscuro',
      bloques: [
        {en: 0, tipo: 'imagenes', titulo: 'Gráfico real de Excel', items: [{src: 'img:excel-eje-recortado', pie: 'Norte 980 · Sur 1.000', desde: 0, ancho: 900, alto: 600}]},
        {en: 'dos', capa: true, tipo: 'pildora', texto: 'Diferencia real: 2 %', abajo: true},
      ],
    },
    '02': presentacion(28, {titulo: 'Quédate hasta el final', texto: 'Las 5 preguntas que debe responder cualquier tablero.', icono: 'fluent-emoji:bar-chart'}),
    '03': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:microscope', titulo: '«Truncating the Y-Axis: Threat or Menace?» · conferencia CHI', texto: 'Recortar el eje agranda las diferencias… incluso cuando el gráfico avisa el corte.', color: 'azul'},
      ],
    },
    '04': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'Un tablero se mira, no se lee', items: [
        {icono: 'fluent-emoji:stopwatch', texto: 'Segundos', desde: 'segundos'},
        {icono: 'fluent-emoji:busts-in-silhouette', texto: 'En una reunión', desde: 'reunion'},
        {icono: 'fluent-emoji:bullseye', texto: 'Una decisión', desde: 'decisiones'},
      ]}],
    },
    '05': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Un tablero de ventas'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Tablero.xlsx', hoja: 'Datos', columnas: 6, anchos: {A: 140, B: 110, C: 40, D: 180, E: 110, F: 40}, filas: 8, altoFila: 30,
          celdas: [...tabla('A1', [['Sede', 'Ventas'], ['Norte', 980], ['Sur', 1000]], {derecha: [1]}), ...tabla('D1', [['Canal', 'Ventas'], ['Tienda', 30], ['Web', 25], ['Distribuidores', 25], ['Teléfono', 20]], {derecha: [1]})]}},
        {en: 'bonito', capa: true, tipo: 'pildora', texto: '«Quiero un tablero bonito para la junta»', abajo: true},
      ],
    },
    '06': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las reglas', items: [
        {texto: 'Cada gráfico hecho en Excel y exportado tal cual', desde: 'exporte', icono: 'vscode-icons:file-type-excel'},
        {texto: 'Tres trampas comunes', desde: 'trampas', icono: 'fluent-emoji:warning'},
        {texto: 'Y la versión útil de cada una', desde: 'util', icono: 'fluent-emoji:check-mark-button'},
      ]}],
    },
    '07': {
      paso: {n: 1, prefijo: 'TRAMPA', texto: 'El eje recortado'},
      bloques: [{en: 0, tipo: 'imagenes', titulo: 'Mismos datos, dos ejes', items: [
        {src: 'img:excel-eje-cero', pie: 'Eje desde 0: casi iguales ✓', desde: 'cero', ancho: 760, alto: 510},
        {src: 'img:excel-eje-recortado', pie: 'Eje desde 970: Sur parece ×3,5 ✗', desde: 'setenta', ancho: 760, alto: 510},
      ]}],
    },
    '08': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:straight-ruler', titulo: 'Formato del eje › Límites › Mínimo', texto: 'En columnas y barras, el eje empieza en 0: comparamos el largo de la barra.', color: 'azul'},
      ],
    },
    '09': {
      paso: {n: 2, prefijo: 'TRAMPA', texto: 'La torta 3D'},
      bloques: [
        {en: 0, tipo: 'imagenes', titulo: 'Tienda 30 · Web 25 · Distribuidores 25 · Teléfono 20', items: [
          {src: 'img:excel-torta-3d', pie: 'Torta 3D: Distribuidores (25) parece mayor que Tienda (30) ✗', desde: 0, ancho: 760, alto: 510},
          {src: 'img:excel-barras-canal', pie: 'Barras: el orden es obvio ✓', desde: 'barras', ancho: 760, alto: 510},
        ]},
        {en: 'plana', capa: true, tipo: 'pildora', texto: 'Si usas torta: plana, pocas porciones y con porcentajes', abajo: true},
      ],
    },
    '10': {
      paso: {n: 3, prefijo: 'TRAMPA', texto: 'El gráfico que no se actualiza'},
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Se agregan meses nuevos',
          izq: {titulo: 'Rango fijo A1:B7', icono: 'fluent-emoji:cross-mark', color: 'rojo', items: [{texto: 'Se agrega julio → 6 puntos (julio no aparece)', desde: 'julio', icono: '✗'}]},
          der: {titulo: 'Tabla (Ctrl+T)', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'tabla', items: [{texto: 'Se agrega agosto → 8 puntos', desde: 'agosto', icono: '✓'}]}},
        {en: 'peligrosos', capa: true, tipo: 'pildora', texto: 'No se ve roto: se ve completo', abajo: true},
      ],
    },
    '11': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'El tablero «profesional»', items: [
        {icono: 'fluent-emoji:chart-increasing', texto: 'Una sede que parece vender el triple', desde: 'sede'},
        {icono: 'fluent-emoji:pie', texto: 'Un canal más grande de lo que es', desde: 'canal'},
        {icono: 'fluent-emoji:calendar', texto: 'Un mes que no aparece', desde: 'mes'},
      ]}, {en: 'mensaje', capa: true, tipo: 'pildora', texto: 'Tres errores · ningún mensaje de Excel', abajo: true}],
    },
    '12': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
        {titulo: 'Eje recortado', texto: '2 % se ve como ×3,5', icono: 'fluent-emoji:straight-ruler', desde: 'recortado'},
        {titulo: 'Torta 3D', texto: '25 parece mayor que 30', icono: 'fluent-emoji:pie', desde: 'torta'},
        {titulo: 'Rango fijo', texto: 'Un mes desaparece', icono: 'fluent-emoji:calendar', desde: 'rango'},
        {titulo: 'Advertencias de Excel', texto: '0', icono: 'fluent-emoji:see-no-evil-monkey', desde: 'advertencia'},
      ]}],
    },
    '13': {
      bloques: [{en: 0, tipo: 'lista', titulo: 'Un tablero útil', items: [
        {texto: 'Responde una pregunta concreta', desde: 'primero', icono: 'fluent-emoji:keycap-1'},
        {texto: 'Compara con algo (meta, mes anterior)', desde: 'segundo', icono: 'fluent-emoji:keycap-2'},
        {texto: 'Pocas cifras clave', desde: 'tercero', icono: 'fluent-emoji:keycap-3'},
        {texto: 'Está al día', desde: 'cuarto', icono: 'fluent-emoji:keycap-4'},
        {texto: 'Dice de dónde salen los datos', desde: 'quinto', icono: 'fluent-emoji:keycap-5'},
      ]}, {en: 'ejemplo', tipo: 'cifra', valor: '105 %', texto: 'de la meta · +4 puntos vs. el mes pasado', color: 'verde'}],
    },
    '14': {
      bloques: [{en: 0, tipo: 'tarjetas', titulo: '¿Qué gráfico usar?', items: [
        {titulo: 'Comparar categorías', texto: 'Barras', icono: 'fluent-emoji:bar-chart', desde: 'barras'},
        {titulo: 'Evolución en el tiempo', texto: 'Líneas', icono: 'fluent-emoji:chart-increasing', desde: 'lineas'},
        {titulo: 'Partes de un total', texto: 'Barras apiladas o torta plana', icono: 'fluent-emoji:pie', desde: 'partes'},
        {titulo: 'Una cifra clave', texto: 'Tarjeta grande con comparación', icono: 'fluent-emoji:input-numbers', desde: 'tarjeta'},
      ]}],
    },
    '15': {
      bloques: [{en: 0, tipo: 'cuadricula', titulo: 'El tablero que se actualiza solo', items: [
        {icono: 'vscode-icons:file-type-excel', texto: 'Datos en una Tabla', desde: 'tabla'},
        {icono: 'fluent-emoji:counterclockwise-arrows-button', texto: 'Tabla dinámica o AGRUPARPOR', desde: 'dinamicas'},
        {icono: 'fluent-emoji:bar-chart', texto: 'Gráficos encima', desde: 'graficos'},
        {icono: 'fluent-emoji:inbox-tray', texto: 'Power Query si son varios archivos', desde: 'archivos'},
      ]}, {en: 'actualizar', capa: true, tipo: 'pildora', texto: 'Datos › Actualizar todo', abajo: true}],
    },
    '16': {
      bloques: [{en: 0, tipo: 'errores', titulo: 'Títulos que dicen la conclusión', items: [{mal: 'Ventas por sede', bien: 'Sur supera a Norte por 2 %', desde: 'titulo'}]}],
    },
    '17': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'lista', titulo: 'Las 5 preguntas', items: [
        {texto: '¿Qué pregunta responde?', desde: 'pregunta', icono: 'fluent-emoji:red-question-mark'},
        {texto: '¿Contra qué compara?', desde: 'compara', icono: 'fluent-emoji:balance-scale'},
        {texto: '¿Los ejes de barras empiezan en cero?', desde: 'ejes', icono: 'fluent-emoji:straight-ruler'},
        {texto: '¿Está al día?', desde: 'dia', icono: 'fluent-emoji:calendar'},
        {texto: '¿De dónde salen los datos?', desde: 'salen', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
      ]}],
    },
    '18': aporte('Primero la pregunta', 'Empiezo cada tablero con una hoja en blanco y una sola pregunta del cliente.'),
    '19': {
      bloques: [
        {...veredicto([{texto: 'Una pregunta clara', desde: 'clara'}, {texto: 'Barras y líneas', desde: 'barras'}, {texto: 'Datos en tablas', desde: 'tablas'}, {texto: 'Títulos con la conclusión', desde: 'titulos'}],
          [{texto: 'Ejes recortados en barras', desde: 'recortar'}, {texto: 'Tortas en 3D', desde: 'tortas'}, {texto: 'Gráficos con rangos fijos', desde: 'rangos'}], 'deberias'), en: 0},
      ],
    },
    '20': {
      fondo: 'oscuro',
      bloques: [{en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto: 'Pasa las 5 preguntas a un tablero de tu trabajo. ¿Cuántas cumple?', color: 'magenta'}],
    },
    '21': debate('¿Tus tableros son útiles o solo bonitos?'),
    '22': canalYTienda('azul'),
    '23': cierre('Excel no es una base de datos'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'oscuro',
      escenas: {
        '01': gancho([{texto: 'ESTE', color: 'blanco', tamano: 180}, {texto: 'GRÁFICO', color: 'blanco', tamano: 180}, {texto: 'MIENTE', color: 'amarillo', tamano: 200}], 'fluent-emoji:bar-chart'),
        '02': escenaV([
          {en: 0, tipo: 'foto', src: 'img:excel-eje-recortado', titulo: 'Eje desde 970', texto: 'Norte 980 · Sur 1.000: parece ×3,5'},
          {en: 'cero', tipo: 'foto', src: 'img:excel-eje-cero', titulo: 'Eje desde 0 ✓', texto: 'La diferencia real: 2 %'},
        ]),
        '03': ctaV('cuadricula'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'cuadricula',
      escenas: {
        '01': gancho([{texto: '¿Y JULIO?', color: 'amarillo', tamano: 200}], 'fluent-emoji:calendar', 'El gráfico se ve completo'),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: 'Rango fijo (ene–jun)', texto: 'Julio no entra · nadie lo nota ✗', icono: 'fluent-emoji:cross-mark', color: 'rojo'},
            abajo: {titulo: 'Gráfico sobre una Tabla', texto: 'Agosto apareció solo ✓', icono: 'fluent-emoji:check-mark-button', color: 'verde', desde: 'solucion'}},
          {en: 'control', tipo: 'teclas', teclas: ['Ctrl', 'T'], texto: 'Convertir en tabla'},
        ]),
        '03': ctaV('naranja'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿BONITO', color: 'blanco', tamano: 180}, {texto: 'O ÚTIL?', color: 'amarillo', tamano: 200}],
    fondo: 'oscuro',
    apoyoA: 'der',
    insignia: 'GRÁFICOS REALES',
    sticker: '2 % → ×3,5',
    marco: '#E5197F',
    figura: 'img:excel-eje-recortado',
  },
};
