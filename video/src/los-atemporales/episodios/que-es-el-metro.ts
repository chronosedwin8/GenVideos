import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/que-es-el-metro/manifest.json';
import {cierre, elencoMision, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* ¿Qué es el metro? · niños 3.º–5.º · serie «Medidas que mueven el mundo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'que-es-el-metro',
  id: 'Atemporales-QueEsElMetro',
  ninos: true,
  materia: 'Ciencias y matemáticas · 3.º a 5.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'veintisiete', expresion: 'sorpresa', pose: 'quieto'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'explica', cambios: [{en: 'sofi', pose: 'senala'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'quieto', cambios: [{en: 'veintisiete', expresion: 'sorpresa', pose: 'senala'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Esto es un metro exacto!', en: 'dijo', hasta: 'sofi'},
        {quien: 'tempo', texto: 'Alarma: faltan 27 centímetros.', en: 'veintisiete', hasta: 'todos'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:straight-ruler', texto: '«¡Un metro exacto!»', tamano: 280},
        {en: 'sofi', tipo: 'operacion', titulo: 'Sofi la midió', pasos: [{expr: 'Raya de Mateo = 73 cm', desde: 'midio'}, {expr: '100 − 73 = 27 cm', desde: 'veintisiete', nota: '¡le faltaban!'}]},
        {en: 'salio', tipo: 'titulo', lineas: [{texto: '¿De dónde salió', color: 'blanco', tamano: 100}, {texto: 'EL METRO?', tamano: 160}]},
        {
          en: 'polo',
          tipo: 'piezas',
          columnas: 3,
          items: [
            {icono: 'fluent-emoji:globe-showing-europe-africa', texto: 'El Polo Norte', desde: 'polo'},
            {dibujo: 'metro-barra', texto: 'Una barra en París', desde: 'barra'},
            {icono: 'fluent-emoji:high-voltage', texto: '¡La luz!', desde: 'luz'},
          ],
        },
      ],
    },
    '02': presentacion({
      l1: '¿Qué es',
      l2: 'el METRO?',
      tamano2: 170,
      materia: 'Ciencias y matemáticas · 3.º a 5.º',
      extra: [{en: 'famosa', tipo: 'figura', icono: 'fluent-emoji:straight-ruler', texto: 'La unidad más famosa', tamano: 280}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'simbolo', pose: 'senala'}, {en: 'sencillas', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'METRO (m)', tamano: 150}, {texto: 'unidad de LONGITUD', color: 'blanco', tamano: 100}]},
        {
          en: 'largo',
          tipo: 'lista',
          titulo: 'MEDIMOS QUÉ TAN…',
          items: [
            {texto: '**Largo**', desde: 'largo', icono: 'fluent-emoji:left-right-arrow'},
            {texto: '**Alto**', desde: 'alto', icono: 'fluent-emoji:up-down-arrow'},
            {texto: '**Ancho**', desde: 'ancho', icono: 'fluent-emoji:left-right-arrow'},
            {texto: '**Lejos**', desde: 'lejos', icono: 'fluent-emoji:world-map'},
          ],
        },
        {en: 'simbolo', tipo: 'operacion', titulo: 'Símbolo: m (sin punto)', pasos: [{expr: '1 m = 100 cm', desde: 'cien'}, {expr: '1 m = 1000 mm', desde: 'mil'}]},
        {en: 'griego', tipo: 'tarjeta', titulo: 'DEL GRIEGO', texto: '«metron» = **medida**', icono: 'fluent-emoji:scroll', color: 'violeta'},
        {en: 'sencillas', tipo: 'titulo', lineas: [{texto: 'La regla que comparte', color: 'blanco', tamano: 90}, {texto: 'TODO EL PLANETA', tamano: 130}]},
      ],
    },
    '04': preguntaTempo({
      texto: 'Pregunta: ¿cuál es más largo?',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '1 m   o   90 cm'}]}],
      pasos: [
        {expr: '1 m = 100 cm', desde: 'listo'},
        {expr: '100 cm > 90 cm', desde: 'cien#2', nota: '¡10 cm más!'},
      ],
      despues: [{en: 'antes', tipo: 'titulo', lineas: [{texto: 'Primero, la', color: 'blanco', tamano: 100}, {texto: 'MISMA UNIDAD', tamano: 150}]}],
    }),
    '05': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 1 · El metro de la Tierra', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'idea', pose: 'explica'}, {en: 'seria', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'cientificos'}],
      bloques: [
        portal(1, 'El metro de la Tierra', '1791'),
        {en: 'idea', tipo: 'titulo', lineas: [{texto: '¡Sacarlo del', color: 'blanco', tamano: 110}, {texto: 'PLANETA!', tamano: 170}]},
        {en: 'tomaron', tipo: 'figura', icono: 'fluent-emoji:globe-showing-europe-africa', texto: 'Del Polo Norte al ecuador', sub: 'pasando por París', tamano: 300},
        {en: 'dividieron', tipo: 'operacion', pasos: [{expr: '(Polo → ecuador) ÷ 10 000 000', desde: 'dividieron'}, {expr: '= 1 metro', desde: 'seria'}]},
      ],
    },
    '06': {
      fondo: 'pasado',
      elenco: [profe([{en: 'delambre', pose: 'senala'}, {en: 'paciencia', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Cómo mides', color: 'blanco', tamano: 110}, {texto: 'MEDIO PLANETA?', tamano: 140}]},
        {en: 'delambre', tipo: 'tarjeta', titulo: 'DELAMBRE Y MÉCHAIN', texto: 'Midieron de **Dunkerque** (Francia) a **Barcelona** (España).', icono: 'fluent-emoji:world-map', color: 'naranja'},
        {en: 'tardaron', tipo: 'foto', src: 'img:teodolito', titulo: 'Instrumentos de la época', pie: '¡Unos 7 años midiendo!', ajuste: 'contain'},
      ],
    },
    '07': {
      fondo: 'pasado',
      elenco: [profe([{en: 'oficial', pose: 'senala'}, {en: 'literalmente', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'metro-barra', texto: 'El metro de 1889', sub: 'Platino e iridio · forma de X', tamano: 400},
        {en: 'oficial', tipo: 'tarjeta', titulo: 'EL METRO OFICIAL DEL MUNDO', texto: 'Guardado cerca de **París**. Cada país tenía **copias** para comparar.', icono: 'fluent-emoji:classical-building', color: 'violeta'},
        {en: 'literalmente', tipo: 'titulo', lineas: [{texto: 'El metro era', color: 'blanco', tamano: 100}, {texto: 'UNA BARRA DE METAL', tamano: 120}]},
      ],
    },
    '08': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · El metro de la luz', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'problema', pose: 'explica'}, {en: 'rapida', expresion: 'sorpresa', pose: 'celebra'}]),
      bloques: [
        portal(2, 'El metro de la luz', '1983'),
        {
          en: 'problema',
          tipo: 'lista',
          titulo: 'EL PROBLEMA DE LA BARRA',
          items: [
            {texto: 'Se puede **dañar**', desde: 'danar', icono: 'fluent-emoji:hammer'},
            {texto: 'Se puede **ensuciar**', desde: 'ensuciar', icono: 'fluent-emoji:cloud'},
            {texto: 'Cambia con el **calor**', desde: 'calor', icono: 'fluent-emoji:fire'},
          ],
        },
        {en: 'luz', tipo: 'tarjeta', titulo: 'DESDE 1983', texto: 'El metro se define con **la luz**, que nunca cambia.', icono: 'fluent-emoji:high-voltage', color: 'amarillo'},
        {en: 'hoy', tipo: 'operacion', titulo: 'Hoy, 1 metro =', pasos: [{expr: 'lo que recorre la luz en 1/299792458 s', desde: 'fraccion'}]},
      ],
    },
    '09': {
      fondo: 'claro',
      elenco: [profe([{en: 'igual', pose: 'senala'}, {en: 'sencillas', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'comparar',
          titulo: '¿Por qué con la luz?',
          izq: {titulo: 'BARRA DE METAL', icono: 'fluent-emoji:classical-building', color: 'naranja', items: [{texto: 'Se puede dañar', desde: 'porque'}, {texto: 'Solo existe en un lugar', desde: 'paris'}]},
          der: {titulo: 'LA LUZ', icono: 'fluent-emoji:high-voltage', color: 'turquesa', desde: 'igual', items: [{texto: 'Igual en todas partes', desde: 'igual'}, {texto: 'Cualquier laboratorio la usa', desde: 'laboratorio'}]},
        },
        {en: 'sencillas', tipo: 'foto', src: 'img:laboratorio-metrologia', titulo: 'De objeto a RECETA', pie: 'Cualquier laboratorio puede obtener un metro'},
      ],
    },
    '10': {
      fondo: 'claro',
      elenco: [profe([{en: 'punta', pose: 'senala'}, {en: 'cien', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:cinta-metrica', titulo: 'Cómo leer la cinta métrica'},
        {
          en: 'numeros',
          tipo: 'tarjetas',
          items: [
            {titulo: 'NÚMEROS GRANDES', texto: '**Centímetros**', icono: 'fluent-emoji:straight-ruler', color: 'turquesa', desde: 'numeros'},
            {titulo: 'RAYITAS PEQUEÑAS', texto: '**Milímetros** (10 en cada cm)', icono: 'fluent-emoji:pinching-hand', color: 'naranja', desde: 'rayitas'},
          ],
        },
        {en: 'punta', tipo: 'operacion', titulo: 'El lápiz', pasos: [{expr: '14 cm y 3 mm', desde: 'catorce#2'}, {expr: '= 14,3 cm', desde: 'coma'}]},
        {en: 'cien', tipo: 'titulo', lineas: [{texto: '100 cm =', tamano: 130}, {texto: '¡UN METRO!', color: 'blanco', tamano: 150}]},
      ],
    },
    '11': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'veo', pose: 'senala'}, {en: 'gastada', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'error', expresion: 'sorpresa', pose: 'quieto'}, {en: 'veo', expresion: 'pensando', pose: 'piensa'}, {en: 'restas', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Mi lápiz mide 15!', en: 'quince', hasta: 'error'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Mateo mide su lápiz', pasos: [{expr: 'Desde el 1: 15 cm', desde: 'quince', color: 'rojo', nota: '✗'}, {expr: 'Desde el 0: 14 cm', desde: 'catorce', nota: '✓'}]},
        {en: 'veo', tipo: 'titulo', lineas: [{texto: 'El CERO es la puerta', tamano: 110}, {texto: 'de entrada a la regla', color: 'blanco', tamano: 90}]},
        {en: 'gastada', tipo: 'tarjeta', titulo: 'REGLA GASTADA', texto: 'Empieza en el **1** y al final **resta 1**.', icono: 'fluent-emoji:straight-ruler', color: 'naranja'},
      ],
    },
    '12': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · 150 años midiendo igual', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'cumplieron', pose: 'explica'}, {en: 'despues', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: mayo de 2025.', en: 'tempo', hasta: 'cumplieron'}],
      bloques: [
        portal(3, '150 años midiendo igual', '2025'),
        {en: 'cumplieron', tipo: 'cifra', valor: '150 años', texto: 'de la Convención del Metro (1875 → 2025)', fuente: 'BIPM · SIC', icono: 'fluent-emoji:birthday-cake'},
        {en: 'colombia', tipo: 'tarjeta', titulo: 'EN COLOMBIA', texto: 'La Superintendencia de Industria y Comercio también lo **celebró**.', icono: 'fluent-emoji:party-popper', color: 'amarillo'},
        {en: 'veinte', tipo: 'tarjeta', titulo: '20 DE MAYO', texto: 'Día Mundial de la **Metrología**: la ciencia de medir.', icono: 'fluent-emoji:calendar', color: 'turquesa'},
        {en: 'despues', tipo: 'titulo', lineas: [{texto: 'El metro sigue', color: 'blanco', tamano: 100}, {texto: 'UNIENDO AL MUNDO', tamano: 130}]},
      ],
    },
    '13': {
      fondo: 'claro',
      elenco: [profe([{en: 'dato', pose: 'senala'}, {en: 'pruebalo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'piezas',
          titulo: '≈ 1 METRO',
          columnas: 3,
          items: [
            {icono: 'fluent-emoji:person-walking', texto: 'Un paso largo', desde: 'paso'},
            {icono: 'fluent-emoji:door', texto: 'El ancho de una puerta', desde: 'puerta'},
            {icono: 'fluent-emoji:child', texto: 'Un niño de 4 años', desde: 'nino'},
          ],
        },
        {en: 'dato', tipo: 'tarjeta', titulo: 'DATO CURIOSO', texto: 'Brazos abiertos ≈ **tu estatura**.', icono: 'fluent-emoji:person-gesturing-ok', color: 'violeta'},
      ],
    },
    '14': {
      fondo: 'noche',
      elenco: [profe([{en: 'entonces', pose: 'senala'}, {en: 'gracias', expresion: 'feliz', pose: 'celebra'}]), {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'quieto', cambios: [{en: 'cuarenta#2', pose: 'celebra'}]}],
      globos: [{quien: 'tempo', texto: '¡Cuarenta mil kilómetros!', en: 'cuarenta#2', hasta: 'modernos'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:globe-showing-americas', texto: 'La vuelta a la Tierra', tamano: 300},
        {en: 'cuarto', tipo: 'fracciones', items: [{forma: 'circulo', partes: 4, grupos: [{n: 1, color: 'turquesa'}], etiqueta: 'Polo → ecuador = 1/4 de vuelta'}]},
        {en: 'entonces', tipo: 'operacion', pasos: [{expr: '4 × 10 000 000 m = 40 000 000 m', desde: 'cuatro'}, {expr: '= 40 000 km', desde: 'cuarenta#2'}]},
        {en: 'modernos', tipo: 'sello', texto: '¡MUY CERQUITA!', bien: true, capa: true},
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'cuidado', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'feliz', pose: 'explica'},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: fabrica tu metro.', en: 0.2, hasta: 'corta'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}, {texto: 'Fabrica tu metro', color: 'blanco', tamano: 100}]},
        {en: 'corta', tipo: 'fracciones', items: [{forma: 'barra', partes: 10, grupos: [{n: 10, desde: 'pegalas'}], etiqueta: '10 tiras × 10 cm = 100 cm'}]},
        {
          en: 'busca',
          tipo: 'comparar',
          izq: {titulo: 'MÁS DE 1 METRO', icono: 'fluent-emoji:up-arrow', color: 'verde', items: [{texto: '¿La cama?', desde: 'cama'}, {texto: '¿La nevera?', desde: 'nevera'}]},
          der: {titulo: 'MENOS DE 1 METRO', icono: 'fluent-emoji:down-arrow', color: 'naranja', desde: 'mesa', items: [{texto: '¿Tu mascota?', desde: 'mascota'}]},
        },
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: 'Un metro tiene…', opciones: ['100 centímetros', '10 centímetros'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: 'Hoy el metro se define con…', opciones: ['La luz', 'El pie de un rey'], correcta: 0, respuesta: 'rey+0.4'},
      {en: 'pregunta#3', pregunta: 'Al medir con la regla empiezo en…', opciones: ['El 0', 'El 1'], correcta: 0, respuesta: 'uno#2+0.4'},
    ]),
    '17': resumen(['Metro = unidad de **longitud** (m)', 'Nació de la **Tierra** (1791), fue una **barra** (1889) y hoy es **luz** (1983)', '1 m = **100 cm** = **1000 mm**']),
    '18': cierre({
      inicio: {en: 0, tipo: 'figura', icono: 'img:cinta-metrica', texto: '¡Un metro exacto!', tamano: 300},
      siguiente: 'Múltiplos y submúltiplos del metro',
      nino: 'mateo',
    }),
  },
  shorts: [
    {id: 'short-1', escena: '05', gancho: [{texto: 'El metro salió'}, {texto: 'de medir', color: 'blanco'}, {texto: 'la TIERRA 🌍', color: 'cian'}]},
    {id: 'short-2', escena: '08', gancho: [{texto: 'Hoy el metro'}, {texto: 'se mide con', color: 'blanco'}, {texto: 'LA LUZ 💡', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '¿QUÉ ES', color: 'blanco', tamano: 110}, {texto: 'EL METRO?', tamano: 150}, {texto: 'su historia para niños', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {dibujo: 'metro-barra'},
    insignia: 'PARA NIÑOS',
  },
};
