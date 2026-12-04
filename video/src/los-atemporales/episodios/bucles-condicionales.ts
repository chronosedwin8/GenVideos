import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/bucles-condicionales/manifest.json';

/* Bucles y condicionales · niños 3.º–6.º · texto de bloques según scratch-l10n es.json; semáforos de Bogotá: bogota.gov.co (ver ficha.md). */
const SI_FLECHA = 'si <¿tecla (flecha derecha) presionada?> entonces';

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'bucles-condicionales',
  id: 'Atemporales-BuclesCondicionales',
  ninos: true,
  materia: 'Programación · 3.º a 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'palido', expresion: 'sorpresa', pose: 'quieto'}, {en: 'tranquilo', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'sofi', lugar: 'der', en: 'sofi', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'tranquilo', expresion: 'feliz', pose: 'explica'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Listo! Solo tuve que poner el bloque diez veces.', en: 0.1, hasta: 'sofi'},
        {quien: 'sofi', texto: '¿Y si quieres que salte mil veces?', en: 'pregunta', hasta: 'palido'},
      ],
      bloques: [
        {
          en: 0,
          tipo: 'scratch',
          pila: Array.from({length: 10}, (_, i) => ({texto: 'mover (10) pasos', cat: 'movimiento' as const, desde: `puso+${(i * 0.15).toFixed(2)}`})),
        },
        {
          en: 'tranquilo',
          tipo: 'piezas',
          items: [
            {icono: '🔁', texto: 'Un truco para REPETIR', desde: 'truco'},
            {icono: '🔀', texto: 'Otro para DECIDIR', desde: 'decisiones'},
          ],
        },
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'BUCLES y', tamano: 140}, {texto: 'CONDICIONALES', color: 'blanco', tamano: 120}]},
      ],
    },
    '02': {
      fondo: 'noche',
      elenco: [
        {quien: 'profe', lugar: 'izq', en: 'soy', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'video', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', en: 'listos', expresion: 'feliz', pose: 'celebra'},
      ],
      bloques: [
        {en: 0, tipo: 'cortinilla'},
        {en: 'soy', tipo: 'titulo', lineas: [{texto: 'BUCLES y', tamano: 150}, {texto: 'CONDICIONALES', color: 'blanco', tamano: 120}], sub: 'Programación · 3.º a 6.º'},
        {
          en: 'bucles',
          tipo: 'tarjetas',
          items: [
            {icono: '🔁', titulo: 'BUCLES', texto: 'Sirven para **repetir**', desde: 'bucles', color: 'naranja'},
            {icono: '🔀', titulo: 'CONDICIONALES', texto: 'Sirven para **decidir**', desde: 'condicionales', color: 'cian'},
          ],
        },
        {en: 'juegos', tipo: 'titulo', lineas: [{texto: '¡Ya puedes hacer', color: 'blanco', tamano: 100}, {texto: 'TUS PROPIOS JUEGOS!', tamano: 120}]},
      ],
    },
    '03': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'secuencias', expresion: 'pensando', pose: 'piensa'}, {en: 'bucles', expresion: 'feliz', pose: 'senala'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'scratch',
          titulo: 'SECUENCIA',
          pila: [
            {texto: 'al hacer clic en 🏁', cat: 'evento', sombrero: true},
            {texto: 'mover (10) pasos', cat: 'movimiento'},
            {texto: 'girar ↻ (15) grados', cat: 'movimiento'},
            {texto: 'decir (¡Hola!)', cat: 'apariencia'},
            {texto: 'siguiente disfraz', cat: 'apariencia'},
          ],
          resaltar: [
            {fila: 1, desde: 'primero', hasta: 'segundo'},
            {fila: 2, desde: 'segundo', hasta: 'tercero'},
            {fila: 3, desde: 'tercero', hasta: 'final'},
            {fila: 4, desde: 'final', hasta: 'secuencias'},
          ],
          notas: [{texto: 'Un paso **detrás del otro**', desde: 'fila', icono: '➡️'}],
        },
        {en: 'secuencias', tipo: 'tarjeta', titulo: 'SOLO CON SECUENCIAS', texto: 'Programas **larguísimos**… que **siempre hacen lo mismo**.', icono: '😴', color: 'naranja'},
        {en: 'robot', tipo: 'figura', icono: '🤖', texto: '¡Camina aunque haya una pared!', tamano: 280},
        {en: 'bucles', tipo: 'titulo', lineas: [{texto: 'Para eso existen', color: 'blanco', tamano: 100}, {texto: 'LOS BUCLES', tamano: 150}]},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Los bucles', en: 'mision'},
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'imagina', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'bucle', pose: 'quieto'}, {en: 'vida', pose: 'senala'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'portal', hasta: 'bucle'}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 1', sub: 'Los bucles'},
        {en: 'bucle', tipo: 'titulo', lineas: [{texto: 'BUCLE 🔁', tamano: 150}, {texto: 'repite otras instrucciones', color: 'blanco', tamano: 80}]},
        {
          en: 'imagina',
          tipo: 'comparar',
          izq: {
            titulo: 'SIN BUCLE',
            icono: '😵',
            color: 'rojo',
            items: [
              {texto: 'Da una vuelta', desde: 'dice#2'},
              {texto: 'Da una vuelta', desde: 'dice#2+0.8'},
              {texto: 'Da una vuelta… (¡x10!)', desde: 'dice#2+1.6'},
            ],
          },
          der: {titulo: 'CON BUCLE', icono: '🔁', color: 'verde', desde: 'repite', items: [{texto: '**Repite 10 veces:**', desde: 'repite'}, {texto: 'da una vuelta', desde: 'repite+1'}]},
        },
        {
          en: 'vida',
          tipo: 'piezas',
          titulo: 'BUCLES EN TU VIDA',
          items: [
            {icono: '🏃', texto: 'Vueltas a la cancha', desde: 'vida'},
            {icono: '🪥', texto: 'Cepillarte los dientes', desde: 'cepillarse'},
            {icono: '🎵', texto: 'El coro de una canción', desde: 'coro'},
          ],
        },
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'abraza', pose: 'senala'}, {en: 'mil', expresion: 'feliz'}, {en: 'listo', pose: 'celebra'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'scratch',
          titulo: 'EL BLOQUE REPETIR',
          pila: [
            {texto: 'al hacer clic en 🏁', cat: 'evento', sombrero: true, desde: 'clic'},
            {texto: 'repetir (10)', cat: 'control', c: true, desde: 'repetir#2'},
            {texto: 'mover (10) pasos', cat: 'movimiento', nivel: 1, desde: 'mover'},
            {texto: 'esperar (0.2) segundos', cat: 'control', nivel: 1, desde: 'esperar'},
            {texto: 'siguiente disfraz', cat: 'apariencia', nivel: 1, desde: 'disfraz'},
          ],
          notas: [
            {texto: 'Bloque **naranja**', desde: 'naranja', icono: '🟧'},
            {texto: '**Abraza** a otros bloques', desde: 'abraza', icono: '🤗'},
            {texto: 'Lo de adentro **se repite**', desde: 'adentro', icono: '🔁'},
          ],
        },
        {
          en: 'mil',
          tipo: 'scratch',
          titulo: '¿MIL SALTOS?',
          pila: [
            {texto: 'al hacer clic en 🏁', cat: 'evento', sombrero: true},
            {texto: 'repetir (1000)', cat: 'control', c: true},
            {texto: 'mover (10) pasos', cat: 'movimiento', nivel: 1},
            {texto: 'esperar (0.2) segundos', cat: 'control', nivel: 1},
            {texto: 'siguiente disfraz', cat: 'apariencia', nivel: 1},
          ],
          resaltar: [{fila: 1, desde: 'cambia'}],
          notas: [{texto: 'Cambia el **10** por **1000**', desde: 'cambia', icono: '✏️'}],
        },
        {en: 'listo', tipo: 'sello', texto: '¡LISTO!', bien: true, capa: true},
      ],
    },
    '06': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'segundo', pose: 'senala'}, {en: 'fijo', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'scratch',
          titulo: 'POR SIEMPRE',
          pila: [
            {texto: 'por siempre', cat: 'control', c: true, desde: 'siempre'},
            {texto: 'mover (10) pasos', cat: 'movimiento', nivel: 1, desde: 'siempre'},
            {texto: 'si toca un borde, rebotar', cat: 'movimiento', nivel: 1, desde: 'siempre'},
          ],
          notas: [
            {texto: 'Repite **sin parar**', desde: 'repite', icono: '♾️'},
            {texto: 'Perfecto para los **juegos**', desde: 'juegos', icono: '🎮'},
          ],
        },
        {
          en: 'segundo',
          tipo: 'scratch',
          titulo: 'REPETIR HASTA QUE',
          pila: [
            {texto: 'repetir hasta que <¿tocando (borde)?>', cat: 'control', c: true},
            {texto: 'mover (10) pasos', cat: 'movimiento', nivel: 1},
          ],
          notas: [
            {texto: 'Repite **hasta que pase algo**', desde: 'pase', icono: '⏳'},
            {texto: 'Toca el borde… **¡y se detiene!**', desde: 'detiene', icono: '🧱'},
          ],
        },
        {
          en: 'fijo',
          tipo: 'comparar',
          izq: {titulo: 'REPETIR (10)', icono: '🔢', color: 'naranja', items: [{texto: 'Un número **fijo**', desde: 'fijo'}]},
          der: {titulo: 'REPETIR HASTA QUE', icono: '⏳', color: 'cian', desde: 'depende', items: [{texto: 'Depende de **lo que pase**', desde: 'depende'}]},
        },
      ],
    },
    '07': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Los condicionales', en: 'mision'},
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'pregunta', pose: 'explica'}, {en: 'cerebro', pose: 'senala'}]},
        {quien: 'sofi', lugar: 'der', en: 'sofi', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'gorra', expresion: 'feliz', pose: 'explica'}]},
      ],
      globos: [{quien: 'sofi', texto: 'Si llueve, llevo paraguas. Si no, gorra.', en: 'piensa', hasta: 'eso'}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 2', sub: 'Los condicionales'},
        {en: 'condicional', tipo: 'titulo', lineas: [{texto: 'CONDICIONAL 🔀', tamano: 130}, {texto: 'sirve para decidir', color: 'blanco', tamano: 90}]},
        {
          en: 'sofi',
          tipo: 'tarjetas',
          titulo: '¿LLUEVE?',
          items: [
            {icono: '☔', titulo: 'SÍ', texto: 'Llevo **paraguas**', desde: 'paraguas', color: 'cian'},
            {icono: '🧢', titulo: 'NO', texto: 'Llevo **gorra**', desde: 'gorra', color: 'naranja'},
          ],
        },
        {en: 'pregunta', tipo: 'tarjeta', titulo: 'UNA PREGUNTA DE SÍ O NO', texto: 'Y según la respuesta, hace **una cosa o la otra**.', icono: '❓', color: 'violeta'},
        {
          en: 'ejemplo',
          tipo: 'lista',
          titulo: 'MÁS EJEMPLOS',
          items: [
            {texto: 'Si tengo hambre → **como algo**', desde: 'hambre', icono: '🍎'},
            {texto: 'Si el semáforo está en rojo → **espero**', desde: 'semaforo', icono: '🚦'},
          ],
        },
        {en: 'cerebro', tipo: 'titulo', lineas: [{texto: 'Tu cerebro hace', color: 'blanco', tamano: 100}, {texto: 'CONDICIONALES TODO EL DÍA', tamano: 100}]},
      ],
    },
    '08': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'ejemplo', pose: 'senala'}, {en: 'preguntas', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'SI…', tamano: 150}, {texto: 'ENTONCES', color: 'blanco', tamano: 130}]},
        {
          en: 'ejemplo',
          tipo: 'scratch',
          titulo: 'EL BLOQUE «SI… ENTONCES»',
          pila: [
            {texto: SI_FLECHA, cat: 'control', c: true, desde: 'ejemplo'},
            {texto: 'mover (10) pasos', cat: 'movimiento', nivel: 1, desde: 'mover'},
          ],
          notas: [
            {texto: 'La pregunta va en el **rombo**', desde: 'ejemplo', icono: '🔷'},
            {texto: '**Sí** → el gato avanza', desde: 'avanza', icono: '✅'},
            {texto: '**No** → no hace nada', desde: 'nada', icono: '❌'},
          ],
        },
        {en: 'preguntas', tipo: 'titulo', lineas: [{texto: 'Preguntas de SÍ o NO', tamano: 110}, {texto: '= forma de rombo', color: 'blanco', tamano: 100}]},
      ],
    },
    '09': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'ejemplo', pose: 'senala'}, {en: 'casi', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Y cuando es NO?', color: 'blanco', tamano: 110}, {texto: 'SI NO', tamano: 160}]},
        {
          en: 'ejemplo',
          tipo: 'scratch',
          titulo: 'SI… ENTONCES… SI NO',
          pila: [
            {texto: 'si <¿tocando (manzana)?> entonces', cat: 'control', c: true, desde: 'tocando'},
            {texto: 'sumar a (puntos) (1)', cat: 'variables', nivel: 1, desde: 'sumar'},
            {texto: 'decir (¡Ñam!)', cat: 'apariencia', nivel: 1, desde: 'nam'},
            {texto: 'si no', cat: 'control', c: true, desde: 'busco-1'},
            {texto: 'decir (Busco manzanas…)', cat: 'apariencia', nivel: 1, desde: 'busco'},
          ],
          notas: [
            {texto: 'Toca la manzana → **+1 punto**', desde: 'sumar', icono: '🍎'},
            {texto: 'Si no → **sigue buscando**', desde: 'busco', icono: '🔍'},
          ],
        },
        {en: 'casi', tipo: 'titulo', lineas: [{texto: '¡Ya casi tenemos', color: 'blanco', tamano: 100}, {texto: 'UN JUEGO!', tamano: 160}]},
      ],
    },
    '10': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'quieto', cambios: [{en: 'error', expresion: 'feliz', pose: 'explica'}, {en: 'solucion', pose: 'senala'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'nada', expresion: 'preocupado', pose: 'quieto'}, {en: 'solucion', expresion: 'pensando', pose: 'piensa'}, {en: 'otra', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Profe, no funciona!', en: 'profe', hasta: 'error'}],
      bloques: [
        {
          en: 0,
          tipo: 'scratch',
          titulo: 'EL JUEGO DE MATEO',
          pila: [
            {texto: 'al hacer clic en 🏁', cat: 'evento', sombrero: true, desde: 'clic'},
            {texto: SI_FLECHA, cat: 'control', c: true, desde: 'flecha'},
            {texto: 'mover (10) pasos', cat: 'movimiento', nivel: 1, desde: 'mover'},
          ],
          sello: {tipo: 'mal', desde: 'nada'},
        },
        {en: 'error', tipo: 'tarjeta', titulo: 'EN MIS CLASES DE SCRATCH', texto: 'Es el error que **más veo**.', icono: '🙋', color: 'turquesa'},
        {en: 'pregunta', tipo: 'tarjeta', titulo: 'PREGUNTA UNA SOLA VEZ', texto: 'Justo cuando haces clic en la bandera… y ahí **se acabó**.', icono: '1️⃣', color: 'naranja'},
        {
          en: 'solucion',
          tipo: 'scratch',
          titulo: 'LA SOLUCIÓN',
          pila: [
            {texto: 'al hacer clic en 🏁', cat: 'evento', sombrero: true},
            {texto: 'por siempre', cat: 'control', c: true, desde: 'siempre'},
            {texto: SI_FLECHA, cat: 'control', c: true, nivel: 1},
            {texto: 'mover (10) pasos', cat: 'movimiento', nivel: 2},
          ],
          resaltar: [{fila: 1, desde: 'siempre', hasta: 'receta'}],
          sello: {tipo: 'bien', desde: 'receta'},
        },
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'juego', pose: 'celebra'}, {en: 'videojuegos', pose: 'senala'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'juego', pose: 'celebra'}]},
      ],
      bloques: [
        {
          en: 0,
          tipo: 'scratch',
          titulo: 'NUESTRO JUEGO',
          pila: [
            {texto: 'al hacer clic en 🏁', cat: 'evento', sombrero: true, desde: 'clic'},
            {texto: 'por siempre', cat: 'control', c: true, desde: 'siempre'},
            {texto: SI_FLECHA, cat: 'control', c: true, nivel: 1, desde: 'flecha'},
            {texto: 'mover (10) pasos', cat: 'movimiento', nivel: 2, desde: 'mover'},
            {texto: 'si <¿tocando (manzana)?> entonces', cat: 'control', c: true, nivel: 1, desde: 'tocando'},
            {texto: 'sumar a (puntos) (1)', cat: 'variables', nivel: 2, desde: 'sumar'},
          ],
        },
        {en: 'juego', tipo: 'titulo', lineas: [{texto: '1 BUCLE + 2 CONDICIONALES', tamano: 90}, {texto: '= ¡UN JUEGO!', tamano: 150}]},
        {en: 'videojuegos', tipo: 'tarjeta', titulo: 'LOS VIDEOJUEGOS', texto: 'Revisan **una y otra vez** qué está pasando… y **deciden** qué hacer.', icono: '🎮', color: 'violeta'},
      ],
    },
    '12': {
      fondo: 'claro',
      etiqueta: {texto: 'MISIÓN 3 · En tu ciudad', en: 'mision'},
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'ves', pose: 'senala'}, {en: 'alguien#2', expresion: 'feliz'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'septiembre', pose: 'senala'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Bip! Noticia del presente.', en: 'tempo', hasta: 'septiembre'}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 3', sub: 'En tu ciudad'},
        {en: 'septiembre', tipo: 'tarjeta', titulo: 'BOGOTÁ · 20 SEP 2026', texto: 'Glorieta de la **calle 63 con carrera 50**: semáforos para bicicletas y pasos peatonales con botón.', dibujo: 'semaforo', fuente: 'Alcaldía de Bogotá', color: 'turquesa'},
        {
          en: 'idea',
          tipo: 'scratch',
          titulo: 'UNA IDEA SENCILLA',
          pila: [
            {texto: 'por siempre', cat: 'control', c: true, desde: 'ciclo'},
            {texto: 'verde → amarillo → rojo', cat: 'apariencia', nivel: 1, desde: 'colores'},
            {texto: 'si <¿botón presionado?> entonces', cat: 'control', c: true, nivel: 1, desde: 'presiona'},
            {texto: 'turno del peatón 🚶', cat: 'movimiento', nivel: 2, desde: 'peaton'},
          ],
          notas: [
            {texto: '**Bucle**: el ciclo de colores', desde: 'bucle', icono: '🔁'},
            {texto: '**Condicional**: ¿presionaron el botón?', desde: 'condicional', icono: '🔀'},
          ],
        },
        {en: 'alguien#2', tipo: 'titulo', lineas: [{texto: 'Alguien tuvo que', color: 'blanco', tamano: 100}, {texto: 'PROGRAMAR ESAS DECISIONES', tamano: 100}]},
      ],
    },
    '13': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'inventa', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der2', en: 'ejemplo', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'sientan', pose: 'quieto'}]},
        {quien: 'mateo', lugar: 'der', en: 'ejemplo', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'quedan', pose: 'saluda'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: programa a tu familia con un bucle.', en: 0.1, hasta: 'ejemplo'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'PROGRAMA', tamano: 140}, {texto: 'A TU FAMILIA', color: 'blanco', tamano: 120}]},
        {
          en: 'ejemplo',
          tipo: 'scratch',
          pila: [
            {texto: 'repetir (3)', cat: 'control', c: true, desde: 'repetir'},
            {texto: 'aplaudir 👏', cat: 'sonido', nivel: 1, desde: 'aplaudir'},
            {texto: 'saltar', cat: 'movimiento', nivel: 1, desde: 'saltar'},
            {texto: 'si <¿alguien dice ¡ya!?> entonces', cat: 'control', c: true, desde: 'dice'},
            {texto: 'sentarse', cat: 'apariencia', nivel: 1, desde: 'sientan'},
            {texto: 'si no', cat: 'control', c: true, desde: 'quedan-0.6'},
            {texto: 'quedarse de pie', cat: 'apariencia', nivel: 1, desde: 'quedan'},
          ],
        },
        {en: 'inventa', tipo: 'titulo', lineas: [{texto: '¡Inventa tus propios', color: 'blanco', tamano: 100}, {texto: 'BUCLES Y CONDICIONALES!', tamano: 100}]},
        {en: 'scratch', tipo: 'tarjeta', titulo: 'SCRATCH ES GRATIS', texto: 'Arma el juego del **gato y la manzana**… ¡con la ayuda de un adulto!', icono: '🧩', color: 'naranja'},
      ],
    },
    '14': {
      fondo: 'rojo',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica'},
        {quien: 'mateo', lugar: 'der', expresion: 'normal', pose: 'quieto', cambios: [{en: 'pregunta#3', expresion: 'pensando', pose: 'piensa'}, {en: 'cansado', expresion: 'feliz', pose: 'celebra'}]},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¡QUIZ!', tamano: 200}]},
        {en: 'pregunta', tipo: 'quiz', n: 1, total: 3, pregunta: 'Un bucle sirve para…', opciones: ['Decidir', 'Repetir'], correcta: 1, respuesta: 'es'},
        {en: 'pregunta#2', tipo: 'quiz', n: 2, total: 3, pregunta: '¿Qué bloque usas para tomar una decisión?', opciones: ['Repetir (10)', 'Si… entonces'], correcta: 1, respuesta: 'entonces+0.5'},
        {en: 'pregunta#3', tipo: 'quiz', n: 3, total: 3, pregunta: '¿Por qué no funcionaba el juego de Mateo?', opciones: ['Faltaba el «por siempre»', 'El gato estaba cansado'], correcta: 0, respuesta: 'cansado+0.6'},
        {en: 'cuantas', tipo: 'titulo', lineas: [{texto: '¿Cuántas', color: 'blanco', tamano: 120}, {texto: 'ACERTASTE?', tamano: 150}]},
      ],
    },
    '15': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'secreto', expresion: 'guino', pose: 'senala'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'resumen',
          ideas: [
            {texto: 'Secuencia = pasos **en fila**', desde: 'uno'},
            {texto: 'Bucle = **repetir** (repetir, por siempre, repetir hasta que)', desde: 'dos'},
            {texto: 'Condicional = **decidir** (si… entonces, si no)', desde: 'tres#2'},
          ],
        },
        {en: 'secreto', tipo: 'titulo', lineas: [{texto: 'El secreto de los juegos:', color: 'blanco', tamano: 90}, {texto: 'BUCLE + CONDICIONALES', tamano: 110}]},
      ],
    },
    '16': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'eres', pose: 'celebra'}, {en: 'recuerda', pose: 'saluda'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
      ],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          titulo: 'SERIE: PROGRAMACIÓN PARA NIÑOS',
          items: [
            {texto: 'Algoritmo', desde: 'algoritmo', icono: '📜'},
            {texto: 'Programa', desde: 'programa', icono: '💻'},
            {texto: 'Bug', desde: 'bug', icono: '🐛'},
            {texto: 'Repetir', desde: 'repetir', icono: '🔁'},
            {texto: 'Decidir', desde: 'decidir', icono: '🔀'},
          ],
        },
        {en: 'eres', tipo: 'titulo', lineas: [{texto: '¡Eres programador', color: 'blanco', tamano: 100}, {texto: 'o PROGRAMADORA!', tamano: 120}]},
        {en: 'lista', tipo: 'tarjeta', titulo: '¿TE PERDISTE UN VIDEO?', texto: 'Búscalo en la lista **Programación para niños**.', icono: '📺', color: 'violeta'},
        {en: 'pidele', tipo: 'cierre', siguiente: '¡Muchas más misiones en 2027!', ninos: true, suscribir: 'pidele'},
        {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
      ],
    },
  },
  shorts: [
    {id: 'short-1', escena: '10', gancho: [{texto: 'Si pones el SI'}, {texto: 'por fuera del', color: 'blanco'}, {texto: 'POR SIEMPRE… 😅', color: 'cian'}]},
    {id: 'short-2', escena: '12', desde: 'tempo', gancho: [{texto: '¿Un semáforo tiene'}, {texto: 'un BUCLE y un', color: 'blanco'}, {texto: 'CONDICIONAL? 🚦', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'BUCLES y', tamano: 130}, {texto: 'CONDICIONALES', color: 'blanco', tamano: 110}, {texto: 'para niños · con Scratch', color: 'cian', tamano: 56}],
    personaje: 'mateo',
    expresion: 'feliz',
    pose: 'celebra',
    figura: {icono: '🔁'},
    insignia: 'PARA NIÑOS',
  },
};
