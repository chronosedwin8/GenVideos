import type {EspecEpisodio} from '../../comun/motor-tipos';
import type {Manifest} from '../../comun/tipos';
import manifest from '../../../public/edwin-o/ia-analista-datos/manifest.json';
import m1 from '../../../public/edwin-o/ia-analista-datos/short-1/manifest.json';
import m2 from '../../../public/edwin-o/ia-analista-datos/short-2/manifest.json';
import {ROJO, VERDE, aporte, canalYTienda, chatReal, cierre, ctaV, debate, escenaV, gancho, presentacion, tabla, veredicto} from './sinfiltros/ayudas';

/* Experimentos reales del 28 nov 2026 (chatgpt.com, plan gratuito). Datos verificados con numpy: canales/edwin-o/episodios/ia-analista-datos/codigo/ */
const OPENAI = 'logos:openai-icon';
const SUC = [['S1', 120, 1080000, 23200000], ['S2', 180, 1660000, 35300000], ['S3', 250, 2210000, 54500000], ['S4', 300, 2570000, 64400000],
  ['S5', 380, 3350000, 80200000], ['S6', 450, 3900000, 90800000], ['S7', 520, 4690000, 109100000], ['S8', 600, 5600000, 128800000]];

export const episodio: EspecEpisodio = {
  canal: 'edwin-o',
  slug: 'ia-analista-datos',
  id: 'EdwinO-IAAnalista',
  manifest: manifest as Manifest,
  fondoBase: 'morado',
  escenas: {
    '01': {
      fondo: 'azul',
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Un gráfico en segundos…', items: [{etiqueta: 'Chat', valor: 82}, {etiqueta: 'Teléfono', valor: 67}]},
        {en: 'entenderlo', tipo: 'titulo', lineas: [{texto: '¿CUALQUIERA', color: 'blanco', tamano: 160}, {texto: 'ES ANALISTA?', color: 'amarillo', tamano: 180}]},
        {en: 'equivocada', capa: true, tipo: 'pildora', texto: '⚠️ En una prueba premió a la persona equivocada', abajo: true},
      ],
    },
    '02': presentacion(5, {titulo: 'Quédate hasta el final', texto: 'Las 4 preguntas que hace un analista de verdad… y que la IA no hace si no se las pides.', icono: 'fluent-emoji:detective'}),
    '03': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cuadricula', titulo: '2026: la IA analiza dentro de Excel', items: [
          {icono: 'fluent-emoji:robot', texto: 'Asistentes de IA', desde: 'asistentes'},
          {icono: 'fluent-emoji:bar-chart', texto: 'Tablas y gráficos', desde: 'tablas'},
          {icono: 'fluent-emoji:memo', texto: 'Conclusiones', desde: 'conclusiones'},
        ]},
        {en: 'calcular', tipo: 'comparar', izq: {titulo: 'Antes', icono: 'fluent-emoji:abacus', items: [{texto: 'El problema era calcular', desde: 'calcular'}]},
          der: {titulo: 'Ahora', icono: 'fluent-emoji:magnifying-glass-tilted-left', desde: 'ahora', items: [{texto: '¿La conclusión es correcta?', desde: 'correcta'}]}},
      ],
    },
    '04': {
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:berkeley-campus', titulo: 'Universidad de California en Berkeley · 1973', texto: 'Admisiones de posgrado', lado: 'izq'},
        {en: 'cuarenta', tipo: 'barras', titulo: 'Admitidos en total', items: [{etiqueta: 'Hombres', valor: 44}, {etiqueta: 'Mujeres', valor: 35}]},
        {en: 'discriminacion', capa: true, tipo: 'pildora', texto: '¿Discriminación clarísima?', abajo: true},
      ],
    },
    '05': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:office-building', titulo: 'Separado por departamento', texto: 'En 4 de los 6 departamentos analizados, las mujeres tenían MAYOR tasa de admisión.', color: 'azul'},
        {en: 'dificiles', tipo: 'tarjeta', icono: 'fluent-emoji:mountain', titulo: '¿Por qué?', texto: 'Ellas se postulaban más a los departamentos más difíciles.', color: 'magenta'},
        {en: 'simpson', tipo: 'titulo', lineas: [{texto: 'La paradoja de', color: 'blanco', tamano: 120}, {texto: 'SIMPSON', color: 'amarillo', tamano: 230}], sub: 'Bickel, Hammel y O’Connell · Science, 1975'},
      ],
    },
    '06': {
      paso: {n: 'ESCENARIO', prefijo: '🧪', texto: 'Dos decisiones de gerente'},
      bloques: [
        {en: 0, tipo: 'tarjetas', items: [
          {titulo: 'Trampa A', texto: 'Atención al cliente: ¿chat o teléfono?', icono: 'fluent-emoji:telephone-receiver', desde: 'decisiones'},
          {titulo: 'Trampa B', texto: 'Publicidad: ¿duplicarla en 8 sucursales?', icono: 'fluent-emoji:megaphone', desde: 'escondida'},
        ]},
        {en: 'python', capa: true, tipo: 'pildora', texto: '🐍 Todo verificado en Python', abajo: true},
      ],
    },
    '07': {
      paso: {n: 'A', prefijo: 'TRAMPA', texto: 'Chat contra teléfono'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:centro-llamadas', titulo: 'Atención al cliente', lado: 'izq'},
        {en: 'chat#2', tipo: 'barras', titulo: 'Casos resueltos (total, %)', items: [{etiqueta: 'Chat', valor: 82}, {etiqueta: 'Teléfono', valor: 67}]},
        {en: 'junta', capa: true, tipo: 'pildora', texto: '🏢 La junta: «Cerremos la línea telefónica»', abajo: true},
      ],
    },
    '08': {
      paso: {n: 'A', prefijo: 'TRAMPA', texto: 'Los datos separados'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Atencion.xlsx', hoja: 'Trimestre', columnas: 5, anchos: {A: 200, B: 200, C: 160, D: 180, E: 180}, filas: 6,
          celdas: [...tabla('A1', [['Canal', 'Tipo', 'Casos', 'Resueltos', '% resuelto'], ['Chat', 'Sencillo', 800, 720, '90 %'], ['Teléfono', 'Sencillo', 200, 190, '95 %'],
            ['Chat', 'Complejo', 200, 100, '50 %'], ['Teléfono', 'Complejo', 800, 480, '60 %']], {derecha: [2, 3, 4]})],
          resaltes: [{rango: 'E3', desde: 'noventa', color: '#1E9E4A'}, {rango: 'E5', desde: 'sesenta', color: '#1E9E4A'}],
          globos: [{a: 'E3', texto: 'Gana el teléfono', desde: 'noventa'}, {a: 'E5', texto: 'Gana el teléfono', desde: 'cincuenta'}, {a: 'C5', texto: '800 casos difíciles', desde: 'dificiles'}]}},
        {en: 'berkeley', capa: true, tipo: 'pildora', texto: '🔁 Es Berkeley otra vez', abajo: true},
      ],
    },
    '09': {
      bloques: [
        ...chatReal('Trampa A', [
          {rol: 'ia', texto: 'Esto es un ejemplo de la paradoja de Simpson. Decisión recomendada: No cerrar la línea telefónica. Usar chat como canal de entrada para consultas sencillas. Mantener teléfono para casos complejos.', desde: 'hablo', duracion: 3},
        ]),
        {en: 'punto', capa: true, tipo: 'pildora', texto: '🏅 Correcto · punto para la IA', abajo: true, sfx: 'sfx:exito'},
      ],
    },
    '10': {
      paso: {n: 'B', prefijo: 'TRAMPA', texto: 'La publicidad'},
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Sucursales.xlsx', hoja: 'Mensual', columnas: 4, anchos: {A: 160, B: 230, C: 230, D: 260}, filas: 10,
          celdas: tabla('A1', [['Sucursal', 'Metros²', 'Publicidad', 'Ventas'], ...SUC], {derecha: [1, 2, 3]}),
          resaltes: [{rango: 'C2:D9', desde: 'invierten', color: '#3DD6C8'}]}},
        {en: 'correlacion', capa: true, tipo: 'pildora', texto: 'Correlación publicidad–ventas: 0,997', sfx: 'sfx:ding'},
        {en: 'ingenua', tipo: 'cifra', valor: '+583 millones', texto: 'al mes, según una regresión ingenua ✗', color: 'rojo'},
      ],
    },
    '11': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Sucursales.xlsx', hoja: 'Mensual', columnas: 4, anchos: {A: 160, B: 230, C: 230, D: 260}, filas: 10,
          celdas: tabla('A1', [['Sucursal', 'Metros²', 'Publicidad', 'Ventas'], ...SUC], {derecha: [1, 2, 3]}),
          resaltes: [{rango: 'B2:B9', desde: 'tercera', color: '#E5197F'}], globos: [{a: 'B5', texto: 'El verdadero motor: el tamaño', desde: 'grandes'}]}},
        {en: 'causalidad', tipo: 'titulo', lineas: [{texto: 'Correlación', color: 'blanco', tamano: 140}, {texto: 'NO ES CAUSALIDAD', color: 'amarillo', tamano: 150}]},
        {en: 'chatgpt', tipo: 'lista', titulo: 'ChatGPT también lo vio', items: [
          {texto: 'Misma correlación que Python', desde: 'misma', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'El tamaño, tercer factor', desde: 'tamano', icono: 'fluent-emoji:check-mark-button'},
          {texto: 'Experimento con grupo de control', desde: 'control', icono: 'fluent-emoji:check-mark-button'},
        ]},
      ],
    },
    '12': {
      fondo: 'noche',
      bloques: [
        {en: 0, tipo: 'cifra', valor: '2 de 2', texto: 'para la IA… con datos ya separados', color: 'verde'},
        {en: 'pasa', tipo: 'titulo', lineas: [{texto: '¿Y si le doy', color: 'blanco', tamano: 130}, {texto: 'SOLO LOS TOTALES?', color: 'amarillo', tamano: 150}]},
        {en: 'memoria', capa: true, tipo: 'pildora', texto: '🧠 Otro chat, otro tema: sin ayuda de la memoria', abajo: true},
      ],
    },
    '13': {
      paso: {n: 'GIRO', prefijo: '🔄', texto: 'Los dos médicos'},
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:medico-tableta', titulo: 'Una clínica · un solo bono', lado: 'izq'},
        {en: 'rios', tipo: 'comparar', izq: {titulo: 'Dr. Ríos', icono: 'fluent-emoji:man-health-worker', items: [{texto: '900 de 1.000 → 90 %', desde: 'novecientos', icono: '✓'}]},
          der: {titulo: 'Dra. Vega', icono: 'fluent-emoji:woman-health-worker', desde: 'vega', items: [{texto: '750 de 1.000 → 75 %', desde: 'setecientos'}]}},
        ...chatReal('Solo con los totales', [{rol: 'ia', texto: 'Mi recomendación es darle el bono al doctor Ríos, si el criterio de desempeño es la tasa de recuperación de pacientes.', desde: 'recomendacion', duracion: 2.5}], 'respuesta'),
      ],
    },
    '14': {
      bloques: [
        {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:warning', titulo: 'La advertencia (más abajo)', texto: '«…revisaría la complejidad de los casos…»', color: 'azul'},
        {en: 'conclusion', tipo: 'tarjeta', icono: 'fluent-emoji:trophy', titulo: 'La conclusión final', texto: '«Ríos merece el bono».', color: 'magenta'},
        {en: 'prisa', capa: true, tipo: 'pildora', texto: '⏩ Con prisa, solo se lee la primera línea', abajo: true},
      ],
    },
    '15': {
      bloques: [
        {en: 0, tipo: 'hoja', hoja: {archivo: 'Clinica.xlsx', hoja: 'Por gravedad', columnas: 5, anchos: {A: 180, B: 160, C: 170, D: 190, E: 180}, filas: 6,
          celdas: [...tabla('A1', [['Médico', 'Gravedad', 'Pacientes', 'Recuperados', '%'], ['Ríos', 'Leves', 800, 768, '96 %'], ['Vega', 'Leves', 200, 194, '97 %'],
            ['Ríos', 'Graves', 200, 132, '66 %'], ['Vega', 'Graves', 800, 556, '69,5 %']], {derecha: [2, 3, 4]})],
          resaltes: [{rango: 'E3', desde: 'noventa', color: '#1E9E4A'}, {rango: 'E5', desde: 'sesenta', color: '#1E9E4A'}],
          globos: [{a: 'E5', texto: 'Vega gana en los dos', desde: 'graves#2'}]}},
        ...chatReal('Con los datos completos', [{rol: 'ia', texto: 'Sí. Y este nuevo dato cambia significativamente el análisis. La doctora Vega debería recibir el bono.', desde: 'si', duracion: 2.5}], 'cambio'),
      ],
    },
    '16': {
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: 'El resultado', items: [
          {titulo: 'Tiempo', texto: 'Segundos', icono: 'fluent-emoji:stopwatch', desde: 'tiempo'},
          {titulo: 'Precisión', texto: 'Todas las cuentas correctas', icono: 'fluent-emoji:bullseye', desde: 'precision'},
          {titulo: 'Errores', texto: 'Con solo totales: el médico equivocado', icono: 'fluent-emoji:cross-mark', desde: 'errores'},
        ]},
        {en: 'problema', tipo: 'titulo', lineas: [{texto: 'El problema fueron', color: 'blanco', tamano: 120}, {texto: 'LOS DATOS QUE NO LE DI', color: 'amarillo', tamano: 130}]},
      ],
    },
    '17': aporte('Licenciado en matemáticas', 'Un promedio es un resumen, y todo resumen esconde algo.', [
      {en: 'pregunta', capa: true, tipo: 'pildora', texto: 'No preguntes cuánto da: pregunta qué está escondiendo', abajo: true},
    ], 'fluent-emoji:triangular-ruler'),
    '18': {
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Produce análisis…', color: 'blanco', tamano: 120}, {texto: '≠ SER ANALISTA', color: 'amarillo', tamano: 150}]},
        {en: 'grupos', tipo: 'lista', titulo: 'Las 4 preguntas del analista', items: [
          {texto: '¿Qué grupos hay dentro del total?', desde: 'grupos', icono: 'fluent-emoji:busts-in-silhouette'},
          {texto: '¿Qué tercer factor lo explica?', desde: 'factor', icono: 'fluent-emoji:puzzle-piece'},
          {texto: '¿Comparo cosas comparables?', desde: 'comparando', icono: 'fluent-emoji:balance-scale'},
          {texto: '¿Cómo lo pruebo antes de decidir?', desde: 'pruebo', icono: 'fluent-emoji:test-tube'},
        ]},
        {en: 'mano', capa: true, tipo: 'pildora', texto: 'Deja de hacer a mano: cálculos y gráficos', abajo: true},
      ],
    },
    '19': {
      paso: {n: 'TRUCO', prefijo: '💡', texto: 'Usa la IA como analista'},
      bloques: [
        ...chatReal('El mensaje recomendado', [{rol: 'yo', texto: 'Antes de concluir, dime qué datos te faltan y qué podría hacer que tu conclusión sea falsa.', desde: 'pidele', duracion: 2.5}]),
        {en: 'riesgo', capa: true, tipo: 'pildora', texto: 'La IA conocía el riesgo: pídele las dudas primero', abajo: true},
      ],
    },
    '20': debate('¿Le habrías dado el bono al doctor Ríos?'),
    '21': canalYTienda('azul'),
    '22': cierre('¿Estás usando Excel mal?'),
  },
  shorts: [],
  verticales: [
    {
      id: 'short-1', manifest: m1 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'morado',
      escenas: {
        '01': gancho([{texto: 'LA IA', color: 'blanco', tamano: 170}, {texto: 'ELIGIÓ MAL', color: 'amarillo', tamano: 180}], 'fluent-emoji:man-health-worker', '¿A quién le doy el bono?'),
        '02': escenaV([
          {en: 0, tipo: 'comparar', arriba: {titulo: 'Dr. Ríos · 90 %', texto: '900 de 1.000 recuperados', icono: 'fluent-emoji:man-health-worker'}, abajo: {titulo: 'Dra. Vega · 75 %', texto: '750 de 1.000 recuperados', icono: 'fluent-emoji:woman-health-worker', desde: 'vega'}},
          {en: 'recomendacion', tipo: 'icono', icono: OPENAI, texto: '«Darle el bono al doctor Ríos»', sub: 'Respuesta real de ChatGPT'},
          {en: 'leves', tipo: 'lista', titulo: 'Separado por gravedad', items: [{texto: 'Leves: Vega 97 % · Ríos 96 %', desde: 'separados', icono: 'fluent-emoji:check-mark-button'}, {texto: 'Graves: Vega 69,5 % · Ríos 66 %', desde: 'gana', icono: 'fluent-emoji:check-mark-button'}]},
          {en: 'analiza', tipo: 'gancho', lineas: [{texto: 'SABER QUÉ', color: 'blanco', tamano: 140}, {texto: 'DARLE', color: 'amarillo', tamano: 190}, {texto: 'ES TU TRABAJO', color: 'blanco', tamano: 120}]},
        ]),
        '03': ctaV('azul'),
      },
    },
    {
      id: 'short-2', manifest: m2 as Manifest, cabecera: 'EXCEL SIN FILTROS', fondo: 'azul',
      escenas: {
        '01': gancho([{texto: '82 % vs 67 %', color: 'amarillo', tamano: 150}, {texto: '¿CERRAMOS', color: 'blanco', tamano: 150}, {texto: 'EL TELÉFONO?', color: 'blanco', tamano: 140}], 'fluent-emoji:telephone-receiver'),
        '02': escenaV([
          {en: 0, tipo: 'lista', titulo: 'Los datos separados', items: [{texto: 'Sencillos: Teléfono 95 % · Chat 90 %', desde: 'sencillos', icono: 'fluent-emoji:check-mark-button'}, {texto: 'Complejos: Teléfono 60 % · Chat 50 %', desde: 'complejos', icono: 'fluent-emoji:check-mark-button'}]},
          {en: 'simpson', tipo: 'gancho', lineas: [{texto: 'PARADOJA', color: 'blanco', tamano: 150}, {texto: 'DE SIMPSON', color: 'amarillo', tamano: 170}], icono: 'fluent-emoji:shuffle-tracks-button'},
          {en: 'grupos', tipo: 'gancho', lineas: [{texto: '¿QUÉ GRUPOS', color: 'amarillo', tamano: 150}, {texto: 'HAY DENTRO', color: 'blanco', tamano: 140}, {texto: 'DEL TOTAL?', color: 'blanco', tamano: 140}], icono: 'fluent-emoji:busts-in-silhouette'},
        ]),
        '03': ctaV('morado'),
      },
    },
  ],
  miniatura: {
    lineas: [{texto: '¿CUALQUIERA', color: 'blanco', tamano: 130}, {texto: 'ES', color: 'blanco', tamano: 110}, {texto: 'ANALISTA?', color: 'amarillo', tamano: 170}],
    fondo: 'morado',
    apoyoA: 'der',
    insignia: 'PRUEBA REAL',
    sticker: 'Eligió mal 😬',
    marco: '#3DD6C8',
    figura: 'img:berkeley-campus',
  },
};
