import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/graficar-fracciones/manifest.json';
import {cierre, elencoMision, fr, portal, presentacion, profe, quiz, resumen} from './ayudas';

/* Cómo graficar fracciones con bloques y en círculo · niños 3.º–4.º · serie «Fracciones sin miedo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'graficar-fracciones',
  id: 'Atemporales-GraficarFracciones',
  ninos: true,
  materia: 'Matemáticas · 3.º y 4.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'razon', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'preocupado', pose: 'quieto', cambios: [{en: 'sofi#2', pose: 'senala'}, {en: 'hoy', expresion: 'feliz', pose: 'explica'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Te di la mitad!', en: 'mitad', hasta: 'sofi#2'},
        {quien: 'sofi', texto: '¡Esa no es la mitad!', en: 'sofi#2', hasta: 'razon'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:chocolate-bar', texto: '¿Por la mitad?', tamano: 300},
        {en: 'grande', tipo: 'fracciones', items: [{forma: 'barra', partes: 10, grupos: [{n: 7, color: 'naranja'}, {n: 3, color: 'turquesa'}], etiqueta: '7 y 3'}], nota: {texto: '¿Eso es la mitad?', desde: 'mateo#2'}},
        {en: 'razon', tipo: 'titulo', lineas: [{texto: '¿Quién tiene', color: 'blanco', tamano: 110}, {texto: 'LA RAZÓN?', tamano: 150}]},
        {en: 'dibujar', tipo: 'fracciones', titulo: 'Con BLOQUES y con CÍRCULOS', items: [fr('barra', 4, 3, '3/4'), fr('circulo', 4, 3, '3/4', {op: '·'})]},
        {en: 'reto', tipo: 'figura', icono: 'fluent-emoji:page-facing-up', texto: 'Reto: una hoja de papel', tamano: 260},
      ],
    },
    '02': presentacion({
      l1: '¿Cómo GRAFICAR',
      l2: 'una FRACCIÓN?',
      materia: 'Matemáticas · 3.º y 4.º',
      tamano2: 140,
      extra: [
        {en: 'serie', tipo: 'titulo', lineas: [{texto: 'FRACCIONES', tamano: 150}, {texto: 'sin miedo', color: 'blanco', tamano: 110}], sub: 'Serie nueva'},
        {en: 'dibujar', tipo: 'tarjeta', titulo: 'LA MISIÓN MÁS IMPORTANTE', texto: 'Si sabes **dibujar** una fracción, todo lo demás es más fácil.', icono: 'fluent-emoji:light-bulb', color: 'violeta'},
      ],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'denominador', pose: 'senala'}, {en: 'ejemplo', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'FRACCIÓN =', tamano: 130}, {texto: 'partes IGUALES de un todo', color: 'blanco', tamano: 76}]},
        {
          en: 'denominador',
          tipo: 'tarjetas',
          items: [
            {titulo: 'DENOMINADOR (abajo)', texto: 'En cuántas partes **iguales** divido el todo', icono: 'fluent-emoji:kitchen-knife', color: 'turquesa', desde: 'denominador'},
            {titulo: 'NUMERADOR (arriba)', texto: 'Cuántas de esas partes **tomo**', icono: 'fluent-emoji:raised-hand', color: 'naranja', desde: 'numerador'},
          ],
        },
        {en: 'ejemplo', tipo: 'fracciones', items: [{forma: 'circulo', partes: 4, grupos: [{n: 3, desde: 'tomamos#2'}], etiqueta: '3/4'}], nota: {texto: '4 partes iguales · tomo 3', desde: 'tomamos#2'}},
        {en: 'derechos', tipo: 'tarjeta', titulo: 'DERECHOS BÁSICOS DE APRENDIZAJE', texto: 'Entender la fracción como **una parte de un todo**.', icono: 'fluent-emoji:books', fuente: 'MEN, Matemáticas', color: 'violeta'},
      ],
    },
    '04': {
      fondo: 'cuarto',
      elenco: [
        profe([{en: 'no', expresion: 'sorpresa', pose: 'senala'}, {en: 'razon', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der2', expresion: 'feliz', pose: 'quieto', cambios: [{en: 'no', expresion: 'preocupado'}, {en: 'devolverle', expresion: 'preocupado', pose: 'explica'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'razon', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: 'Ups…', en: 'razon', hasta: 'iguales#2'}],
      bloques: [
        {en: 0, tipo: 'fracciones', titulo: 'La chocolatina de 10 cuadritos', items: [{forma: 'barra', partes: 10, grupos: [{n: 7, color: 'naranja', desde: 'siete'}, {n: 3, color: 'turquesa', desde: 'tres'}], etiqueta: '7 y 3'}]},
        {en: 'no', tipo: 'sello', texto: 'NO ES 1/2', capa: true, hasta: 'cinco'},
        {en: 'cinco', tipo: 'fracciones', titulo: 'Un medio: 2 partes IGUALES', items: [{forma: 'barra', partes: 10, grupos: [{n: 5, color: 'naranja'}, {n: 5, color: 'turquesa'}], etiqueta: '5 y 5 = 1/2'}]},
        {en: 'razon', tipo: 'sello', texto: '¡SOFI TENÍA RAZÓN!', bien: true, capa: true, hasta: 'iguales#2'},
        {en: 'iguales#2', tipo: 'titulo', lineas: [{texto: 'Sin partes IGUALES', tamano: 110}, {texto: 'no hay fracción', color: 'blanco', tamano: 100}]},
        {en: 'devolverle', tipo: 'figura', icono: 'fluent-emoji:chocolate-bar', texto: 'Devolvió 2 cuadritos', tamano: 260},
      ],
    },
    '05': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Bloques', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'dibujamos', pose: 'explica', expresion: 'normal'}, {en: 'listo', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'dibujamos'}],
      bloques: [
        portal(1, 'Graficar con bloques'),
        {en: 'dibujamos', tipo: 'fracciones', items: [{forma: 'barra', partes: 1, grupos: [], etiqueta: '1 entero'}], nota: {texto: 'La barra es EL TODO', desde: 'todo'}},
        {
          en: 'paso',
          tipo: 'fracciones',
          titulo: 'Graficar 3/4',
          items: [{forma: 'barra', partes: 4, grupos: [{n: 3, desde: 'coloreamos'}], etiqueta: '3/4', desde: 'dividimos'}],
          nota: {texto: '1. Divido en 4 · 2. Coloreo 3', desde: 'coloreamos'},
        },
        {
          en: 'primero',
          tipo: 'lista',
          titulo: 'EL SECRETO',
          numerada: true,
          items: [
            {texto: '**Divide** según el DENOMINADOR', desde: 'divides'},
            {texto: '**Colorea** según el NUMERADOR', desde: 'coloreas'},
          ],
        },
      ],
    },
    '06': {
      fondo: 'claro',
      elenco: [profe([{en: 'todos', pose: 'senala'}, {en: 'iguales#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'fracciones',
          titulo: 'Hagamos más',
          items: [fr('barra', 5, 2, '2/5', {desde: 'quintos'}), fr('barra', 2, 1, '1/2', {desde: 'medio'}), fr('barra', 6, 5, '5/6', {desde: 'sextos'})],
        },
        {en: 'todos', tipo: 'fracciones', items: [fr('barra', 4, 4, '4/4 = 1', {desde: 'pinto'})], nota: {texto: '¡La barra completa: UN ENTERO!', desde: 'entero'}},
        {en: 'iguales#2', tipo: 'tarjeta', titulo: 'NUMERADOR = DENOMINADOR', texto: 'La fracción **vale uno**: 2/2, 5/5, 8/8…', icono: 'fluent-emoji:check-mark-button', color: 'verde'},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'cuando', pose: 'senala'}]),
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'alcanzan', expresion: 'sorpresa', pose: 'quieto'}, {en: 'dibuja', expresion: 'feliz', pose: 'explica'}, {en: 'cinco#3', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Necesito otra barra! Bip.', en: 'alcanzan', hasta: 'cuando'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Reto para Tempo:', color: 'blanco', tamano: 100}, {texto: 'graficar 5/4', tamano: 140}]},
        {en: 'divide', tipo: 'fracciones', items: [fr('barra', 4, 4, '4 bloques… ¡no alcanzan!')]},
        {en: 'cuando', tipo: 'tarjeta', titulo: 'NUMERADOR MÁS GRANDE', texto: 'Necesitamos **más de un entero**.', icono: 'fluent-emoji:package', color: 'naranja'},
        {
          en: 'dibuja',
          tipo: 'fracciones',
          items: [{forma: 'barra', partes: 4, figuras: 2, grupos: [{n: 4, desde: 'pinta'}, {n: 1, color: 'naranja', desde: 'cinco#2'}], etiqueta: '5/4 = 1 1/4'}],
          nota: {texto: 'Un entero y un cuarto más', desde: 'cinco#3'},
        },
      ],
    },
    '08': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Círculos', en: 'mision'},
      elenco: [profe([{en: 'mitades', pose: 'explica'}, {en: 'esta#3', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        portal(2, 'Graficar en círculos'),
        {en: 'mira', tipo: 'foto', src: 'img:pizza-entera', titulo: 'Como una pizza', pie: 'Porciones iguales'},
        {
          en: 'mitades',
          tipo: 'fracciones',
          items: [fr('circulo', 2, 0, '1 línea', {desde: 'mitades'}), fr('circulo', 4, 0, '2 líneas', {desde: 'cuartos'}), fr('circulo', 8, 0, '4 líneas', {desde: 'octavos'})],
          nota: {texto: 'Siempre por el CENTRO', desde: 'centro'},
        },
        {en: 'grafiquemos', tipo: 'fracciones', titulo: 'Graficar 5/8', items: [{forma: 'circulo', partes: 8, grupos: [{n: 5, desde: 'coloreo'}], etiqueta: '5/8'}]},
      ],
    },
    '09': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'problema', pose: 'senala'}, {en: 'clases', expresion: 'feliz', pose: 'explica'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'problema', expresion: 'preocupado', pose: 'quieto'}, {en: 'clases', expresion: 'pensando', pose: 'piensa'}, {en: 'torcidos', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¿Por qué me quedó tan raro?', en: 'problema', hasta: 'centro'}],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'MATEO QUIERE 1/3', texto: 'Traza dos líneas **paralelas**, como cortando un pan.', icono: 'fluent-emoji:bread', color: 'naranja'},
        {en: 'medio', tipo: 'sello', texto: '¡PARTES DESIGUALES!'},
        {en: 'centro', tipo: 'titulo', lineas: [{texto: 'En un círculo, las líneas', color: 'blanco', tamano: 80}, {texto: 'salen del CENTRO', tamano: 130}]},
        {en: 'clases', tipo: 'foto', src: 'img:reloj-pared', titulo: 'El truco del RELOJ'},
        {
          en: 'tercios',
          tipo: 'fracciones',
          items: [
            {forma: 'circulo', partes: 3, grupos: [{n: 1, color: 'amarillo', desde: 'ocho'}], etiqueta: 'Tercios: 12 · 4 · 8'},
            {forma: 'circulo', partes: 4, grupos: [{n: 1, color: 'turquesa', desde: 'nueve'}], etiqueta: 'Cuartos: 12 · 3 · 6 · 9', desde: 'cuartos'},
          ],
        },
      ],
    },
    '10': {
      fondo: 'claro',
      elenco: [profe([{en: 'parto', pose: 'piensa', expresion: 'pensando'}, {en: 'mira', pose: 'senala', expresion: 'feliz'}])],
      bloques: [
        {en: 0, tipo: 'fracciones', titulo: 'Dos tercios', items: [{forma: 'circulo', partes: 3, grupos: [{n: 2, desde: 'coloreo'}], etiqueta: '2/3'}]},
        {
          en: 'parto',
          tipo: 'fracciones',
          titulo: 'Sextos: cada tercio por la mitad',
          items: [
            {forma: 'circulo', partes: 6, grupos: [{n: 5, desde: 'coloreo#2'}], etiqueta: '5/6'},
            {forma: 'barra', partes: 6, grupos: [{n: 5, desde: 'barra'}], etiqueta: '5/6', op: '=', desde: 'mira'},
          ],
        },
        {en: 'forma', tipo: 'titulo', lineas: [{texto: 'La forma cambia,', color: 'blanco', tamano: 100}, {texto: 'la fracción es la MISMA', tamano: 110}]},
      ],
    },
    '11': {
      fondo: 'aula',
      elenco: [profe([{en: 'bloques', pose: 'senala'}, {en: 'circulos', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Cuál forma', color: 'blanco', tamano: 110}, {texto: 'es MEJOR?', tamano: 150}]},
        {
          en: 'sirven',
          tipo: 'comparar',
          titulo: '¡Las dos sirven!',
          izq: {titulo: 'BLOQUES', icono: 'fluent-emoji:straight-ruler', color: 'turquesa', items: [{texto: 'Fáciles de dividir en partes iguales', desde: 'faciles'}, {texto: 'Perfectos para **comparar**', desde: 'comparar'}]},
          der: {titulo: 'CÍRCULOS', icono: 'fluent-emoji:pie', color: 'naranja', desde: 'circulos', items: [{texto: 'El todo de un vistazo', desde: 'vistazo'}, {texto: 'Gráficas de torta o pastel', desde: 'graficas'}]},
        },
      ],
    },
    '12': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · El álbum del Mundial', en: 'mision'},
      elenco: [
        profe([{en: 'album', pose: 'explica'}, {en: 'justo', expresion: 'feliz', pose: 'celebra'}]),
        {quien: 'mateo', lugar: 'der2', en: 'mateo', expresion: 'feliz', pose: 'celebra'},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'mundial', pose: 'quieto'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: año 2026.', en: 'tempo', hasta: 'mundial'}],
      bloques: [
        portal(3, 'El álbum del Mundial', '2026'),
        {en: 'mundial', tipo: 'foto', src: 'img:estadio-futbol', titulo: 'Mundial 2026: 48 selecciones'},
        {en: 'album', tipo: 'cifra', valor: '980 láminas', texto: 'El álbum más grande de la historia', fuente: 'Panini, 2026', icono: 'fluent-emoji:soccer-ball'},
        {en: 'mateo', tipo: 'operacion', titulo: '¿Qué fracción lleva Mateo?', pasos: [{expr: '490 de 980', desde: 'mateo'}, {expr: '490/980 = 1/2', desde: 'justo', nota: '¡la mitad!'}]},
        {en: 'grafica', tipo: 'fracciones', items: [{forma: 'circulo', partes: 2, grupos: [{n: 1, color: 'verde'}], etiqueta: '1/2 del álbum'}]},
      ],
    },
    '13': {
      fondo: 'claro',
      elenco: [profe([{en: 'casa', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'piezas',
          titulo: 'FRACCIONES EN TODAS PARTES',
          columnas: 3,
          items: [
            {icono: 'fluent-emoji:battery', texto: 'Batería en 3/4', desde: 'bateria'},
            {icono: 'img:reloj-pared', texto: 'Un cuarto de hora', desde: 'reloj'},
            {icono: 'fluent-emoji:soft-ice-cream', texto: 'Encuesta de helados', desde: 'encuestas'},
          ],
        },
        {en: 'casa', tipo: 'titulo', lineas: [{texto: '¿Qué fracción ves', color: 'blanco', tamano: 100}, {texto: 'EN TU CASA?', tamano: 140}]},
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'ocho', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', en: 'toma', expresion: 'feliz', pose: 'explica', cambios: [{en: 'colorea', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: dobla, abre y colorea.', en: 0.2, hasta: 'toma'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'RETO', tamano: 160}, {texto: 'Fracciones de papel', color: 'blanco', tamano: 90}]},
        {en: 'doblala', tipo: 'fracciones', items: [fr('barra', 2, 0, '1 doblez', {desde: 'doblala'}), fr('barra', 4, 0, '2 dobleces', {desde: 'otra'}), fr('barra', 8, 0, '3 dobleces', {desde: 'vez#2'})]},
        {en: 'ocho', tipo: 'titulo', lineas: [{texto: '¡8 partes', tamano: 140}, {texto: 'IGUALES!', color: 'blanco', tamano: 130}]},
        {en: 'colorea', tipo: 'fracciones', items: [fr('barra', 8, 3, '3/8'), fr('circulo', 8, 3, '3/8', {desde: 'dificil', op: '='})]},
      ],
    },
    '15': quiz([
      {en: 'pregunta', pregunta: 'En 3/4, ¿qué número dice en cuántas partes iguales divido?', opciones: ['El 3', 'El 4'], correcta: 1, cuenta: 'cinco', respuesta: 'segundos+0.4', explica: 'El denominador'},
      {en: 'pregunta#2', pregunta: 'Para graficar 1/3 en un círculo, las partes deben ser…', opciones: ['Iguales', 'De cualquier tamaño'], correcta: 0, respuesta: 'iguales#3'},
      {en: 'pregunta#3', pregunta: 'Si coloreo 4 de 4 partes, tengo…', opciones: ['Un entero', 'Cero'], correcta: 0, respuesta: 'cero+0.4'},
    ]),
    '16': resumen(['Fracción = partes **iguales** de un todo', 'Divide con el **denominador**, colorea con el **numerador**', 'En un círculo, líneas desde el **centro** (truco del reloj)'], ['uno', 'dos', 'tres#2']),
    '17': cierre({
      inicio: {en: 0, tipo: 'fracciones', titulo: '¡Esa sí es la mitad!', items: [{forma: 'barra', partes: 10, grupos: [{n: 5, color: 'naranja'}, {n: 5, color: 'turquesa'}], etiqueta: '5 y 5 = 1/2'}]},
      siguiente: 'Cómo sumar fracciones homogéneas',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '04', gancho: [{texto: '¿Esa es'}, {texto: 'la MITAD?', color: 'blanco'}, {texto: 'El error de la chocolatina 🍫', color: 'cian'}]},
    {id: 'short-2', escena: '09', desde: 'clases', gancho: [{texto: 'El truco del RELOJ'}, {texto: 'para dibujar', color: 'blanco'}, {texto: 'tercios perfectos ⏰', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '¿CÓMO GRAFICAR', color: 'blanco', tamano: 100}, {texto: 'FRACCIONES?', tamano: 140}, {texto: 'con bloques y círculos', color: 'cian', tamano: 60}],
    personaje: 'sofi',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:pizza'},
    insignia: 'PARA NIÑOS',
  },
};
