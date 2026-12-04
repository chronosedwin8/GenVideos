import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/que-es-hardware/manifest.json';

/* ¿Qué es el Hardware? · niños 3.º–6.º · datos con fuente en canales/los-atemporales/episodios/que-es-hardware/ficha.md */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'que-es-hardware',
  id: 'Atemporales-QueEsHardware',
  ninos: true,
  materia: 'Tecnología · 3.º a 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'preocupado', pose: 'explica'},
        {quien: 'sofi', lugar: 'der', en: 'sofi', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'hardware', expresion: 'guino', pose: 'senala'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Mi compu no prende! ¿Se dañó el internet?', en: 0.2, hasta: 'sofi'},
        {quien: 'sofi', texto: '¿Y si se dañó el hardware?', en: 'sospecha', hasta: 'quedate'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'torre', texto: '¿Por qué no prende?'},
        {en: 'hardware#2', tipo: 'titulo', lineas: [{texto: '¿HARDWARE?', tamano: 170}]},
        {en: 'quiz', tipo: 'pildora', texto: '🎯 Al final: quiz de 3 preguntas', color: 'amarillo'},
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
        {en: 'soy', tipo: 'titulo', lineas: [{texto: '¿Qué es el', color: 'blanco', tamano: 110}, {texto: 'HARDWARE?', tamano: 170}], sub: 'Tecnología · 3.º a 6.º'},
        {
          en: 'conocer',
          tipo: 'lista',
          titulo: 'LA MISIÓN DE HOY',
          numerada: true,
          items: [
            {texto: 'Las partes de **afuera**', desde: 'partes'},
            {texto: 'Las partes de **adentro**', desde: 'sirve'},
            {texto: 'Una pieza **nueva** para la IA', desde: 'pieza'},
          ],
        },
      ],
    },
    '03': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'real', pose: 'senala'}, {en: 'sencillas', pose: 'celebra', expresion: 'feliz'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'HARDWARE', tamano: 170}, {texto: '= la parte que se puede tocar', color: 'blanco', tamano: 70}]},
        {
          en: 'pantalla',
          tipo: 'piezas',
          titulo: 'LO QUE PUEDES TOCAR',
          items: [
            {dibujo: 'monitor', texto: 'Pantalla', desde: 'pantalla'},
            {icono: '⌨️', texto: 'Teclado', desde: 'teclado'},
            {icono: '🖱️', texto: 'Mouse', desde: 'mouse'},
            {icono: '🔌', texto: 'Cables', desde: 'cables'},
            {dibujo: 'chip', texto: 'Piezas de adentro', desde: 'adentro'},
          ],
        },
        {
          en: 'real',
          tipo: 'pizarra',
          titulo: 'Hardware:',
          lineas: [
            {texto: 'conjunto de los componentes', desde: 'conjunto'},
            {texto: 'que integran la parte material', desde: 'integran'},
            {texto: 'de una computadora.', desde: 'computadora'},
            {texto: 'Integrar = formar, ser sus piezas', desde: 'integran#2', color: 'amarillo'},
          ],
          fuente: 'Real Academia Española',
        },
        {en: 'sencillas', tipo: 'titulo', lineas: [{texto: 'Si lo puedes TOCAR,', color: 'blanco', tamano: 100}, {texto: 'es HARDWARE', tamano: 150}]},
      ],
    },
    '04': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'cuerpo', pose: 'senala'}, {en: 'falla', pose: 'piensa', expresion: 'pensando'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'comparar',
          izq: {titulo: 'HARDWARE', icono: '🖐️', color: 'turquesa', items: [{texto: 'Se puede **tocar**', desde: 0.4}, {texto: 'Teclado, pantalla', desde: 1}]},
          der: {
            titulo: 'SOFTWARE',
            icono: '☁️',
            color: 'violeta',
            desde: 'software',
            items: [
              {texto: 'Juegos', desde: 'juegos', icono: '🎮'},
              {texto: 'Aplicaciones', desde: 'aplicaciones', icono: '📲'},
              {texto: 'Sistema operativo', desde: 'sistema', icono: '🪟'},
            ],
          },
        },
        {
          en: 'piensalo',
          tipo: 'analogia',
          titulo: 'PIÉNSALO ASÍ',
          items: [
            {icono: '🧍', texto: 'Tu cuerpo', es: 'Hardware', icono2: '🖥️', desde: 'cuerpo', color: 'amarillo'},
            {icono: '💭', texto: 'Tus ideas', es: 'Software', icono2: '📲', desde: 'ideas', color: 'cian'},
          ],
        },
        {en: 'computador', tipo: 'titulo', lineas: [{texto: 'El computador', color: 'blanco', tamano: 100}, {texto: 'necesita LAS DOS', tamano: 130}]},
        {en: 'falla', tipo: 'tarjeta', titulo: '¿QUÉ FALLA?', texto: '¿Algo que **se toca**, o algo que **no se toca**?', icono: '🔍', color: 'rojo'},
      ],
    },
    '05': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Las partes de afuera', en: 'mision'},
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala'},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'perifericos', pose: 'explica'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'portal', hasta: 'perifericos'}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 1', sub: 'Las partes de afuera'},
        {en: 'perifericos', tipo: 'titulo', lineas: [{texto: 'PERIFÉRICOS', tamano: 150}], sub: 'Se conectan al computador'},
        {
          en: 'algunas',
          tipo: 'lista',
          titulo: 'EL TRUCO',
          items: [
            {texto: 'Unos le **dan** información al computador', desde: 'algunas', icono: '⬅️'},
            {texto: 'Otros nos **devuelven** información', desde: 'otras', icono: '➡️'},
            {texto: '¡Dos equipos!', desde: 'equipos', icono: '👥'},
          ],
        },
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'segundo', pose: 'senala'}, {en: 'pantalla#2', expresion: 'sorpresa'}, {en: 'juega', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'piezas',
          titulo: 'ENTRADA ⬅️ le damos información',
          columnas: 4,
          items: [
            {icono: '⌨️', texto: 'Teclado', sub: 'para escribir', desde: 'teclado', color: 'cian'},
            {icono: '🖱️', texto: 'Mouse', sub: 'señalar y clic', desde: 'mouse', color: 'cian'},
            {icono: '🎤', texto: 'Micrófono', sub: 'para hablar', desde: 'microfono', color: 'cian'},
            {icono: '📷', texto: 'Cámara', sub: 'para que nos vea', desde: 'camara', color: 'cian'},
          ],
        },
        {
          en: 'segundo',
          tipo: 'piezas',
          titulo: 'SALIDA ➡️ el computador responde',
          items: [
            {dibujo: 'monitor', texto: 'Pantalla', sub: 'imágenes', desde: 'pantalla'},
            {icono: '🔊', texto: 'Parlantes', sub: 'sonido', desde: 'parlantes'},
            {icono: '🖨️', texto: 'Impresora', sub: 'trabajo en papel', desde: 'impresora'},
          ],
        },
        {
          en: 'pantalla#2',
          tipo: 'figura',
          icono: '📱',
          texto: 'ENTRADA y SALIDA',
          sub: 'Pantalla táctil',
          etiquetas: [
            {texto: '➡️ Te **muestra** imágenes', desde: 'muestra#2'},
            {texto: '⬅️ **Recibe** tus toques', desde: 'recibe'},
          ],
        },
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'quieto', cambios: [{en: 'casi', expresion: 'feliz', pose: 'explica'}, {en: 'gabinete', pose: 'senala'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'senala', cambios: [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}, {en: 'chip', expresion: 'pensando', pose: 'piensa'}, {en: 'abrir', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Esta torre es la CPU!', en: 0.1, hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'torre', texto: '¿Esto es la CPU?'},
        {en: 'casi', tipo: 'sello', texto: '¡CASI!', capa: true, hasta: 'clases'},
        {en: 'clases', tipo: 'tarjeta', titulo: 'EN MIS CLASES', texto: 'Pregunto: ¿dónde está la CPU? Y casi todos señalan **la torre completa**.', icono: '🙋'},
        {en: 'gabinete', tipo: 'figura', dibujo: 'torre', texto: 'GABINETE (case)', sub: 'La caja que guarda las piezas'},
        {en: 'chip', tipo: 'figura', dibujo: 'chip', etiqueta: 'CPU', texto: 'La CPU', sub: 'Un chip pequeñito adentro'},
        {
          en: 'casa',
          tipo: 'tarjetas',
          items: [
            {icono: '🏠', titulo: 'GABINETE', texto: 'Como la **casa**: guarda, pero no piensa', color: 'turquesa', desde: 'casa'},
            {icono: '🧠', titulo: 'CPU', texto: 'El **cerebro** que piensa', color: 'rojo', desde: 'piensa'},
          ],
        },
      ],
    },
    '08': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Adentro del computador', en: 'mision'},
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'sorpresa', pose: 'senala', cambios: [{en: 'tarjeta', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 2', sub: 'Adentro del computador'},
        {en: 'abrimos', tipo: 'figura', dibujo: 'torre', texto: 'Abrimos el gabinete'},
        {en: 'ciudad', tipo: 'figura', dibujo: 'placa', texto: '¡Una ciudad en miniatura!'},
        {
          en: 'tarjeta',
          tipo: 'figura',
          dibujo: 'placa',
          texto: 'TARJETA MADRE',
          etiquetas: [
            {texto: '🏙️ Es como la **ciudad**', desde: 'ciudad#2'},
            {texto: '🛣️ Sus caminitos son **calles** para la información', desde: 'calles'},
            {texto: '🔗 Todas las piezas se conectan a ella', desde: 'todas'},
          ],
        },
      ],
    },
    '09': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'sofi', pose: 'senala'}, {en: 'dentro', expresion: 'feliz', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'muy#3', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'sofi', texto: '¿Y dónde se guardan mis dibujos?', en: 'sofi', hasta: 'muy#3'}],
      bloques: [
        {
          en: 0,
          tipo: 'analogia',
          titulo: 'LOS TRES MÁS IMPORTANTES',
          items: [
            {dibujo: 'chip', etiqueta: 'CPU', texto: 'CPU', es: 'Cerebro', icono2: '🧠', desde: 'cpu', color: 'amarillo'},
            {dibujo: 'ram', texto: 'RAM', es: 'Mesa de trabajo', icono2: '📝', desde: 'ram', color: 'cian'},
            {dibujo: 'ssd', texto: 'Almacenamiento', es: 'Armario', icono2: '🗄️', desde: 'almacenamiento', color: 'naranja'},
          ],
        },
        {
          en: 'disco',
          tipo: 'piezas',
          titulo: 'EL ARMARIO PUEDE SER…',
          items: [
            {dibujo: 'disco', texto: 'Disco duro', desde: 'disco'},
            {dibujo: 'ssd', texto: 'SSD', desde: 'ssd'},
            {icono: '🎨', texto: 'Guarda aunque apagues', desde: 'apagues'},
          ],
        },
        {en: 'muy#3', tipo: 'figura', dibujo: 'ssd', texto: 'En el armario', sub: 'El almacenamiento'},
        {en: 'dentro', tipo: 'tarjeta', titulo: 'MUY PRONTO', texto: 'Un video solo de **CPU, RAM y almacenamiento**', icono: '📅', color: 'violeta'},
      ],
    },
    '10': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'ojo', pose: 'senala', expresion: 'preocupado'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'analogia',
          titulo: 'FALTAN TRES PIEZAS',
          items: [
            {dibujo: 'fuente', texto: 'Fuente de poder', es: 'Corazón', icono2: '❤️', desde: 'fuente', color: 'rojo'},
            {dibujo: 'gpu', texto: 'Tarjeta gráfica', es: 'Artista', icono2: '🎨', desde: 'grafica', color: 'violeta'},
            {dibujo: 'ventilador', texto: 'Ventilador', es: 'Sudor', icono2: '💦', desde: 'ventilador', color: 'cian'},
          ],
        },
        {en: 'ojo', tipo: 'tarjeta', titulo: '¡OJO!', texto: 'Nunca abras un computador **sin un adulto**, y nunca si está **conectado**.', icono: '⚠️', color: 'rojo'},
      ],
    },
    '11': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · Viaje en el tiempo', en: 'mision'},
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'sorpresa', pose: 'senala', cambios: [{en: 'hoy', expresion: 'feliz', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'eniac', pose: 'senala'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo histórico: año 1946.', en: 'tempo', hasta: 'eniac'}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 3', anio: '1946'},
        {
          en: 'eniac',
          tipo: 'figura',
          dibujo: 'eniac',
          texto: 'ENIAC · 1946',
          etiquetas: [
            {texto: '🏛️ Ocupaba un **salón entero**', desde: 'salon'},
            {texto: '⚖️ Unas **27 toneladas**', desde: 'pesaba'},
            {texto: '🐘 Como **5 elefantes**', desde: 'elefantes'},
            {texto: '💡 Miles de **tubos de vidrio**', desde: 'tubos'},
          ],
        },
        {
          en: 'hoy',
          tipo: 'comparar',
          izq: {titulo: '1946', icono: '🏛️', color: 'naranja', items: [{texto: 'Un salón entero', desde: 'hoy'}, {texto: '27 toneladas', desde: 'hoy+0.3'}]},
          der: {titulo: 'HOY', icono: '📱', color: 'turquesa', desde: 'celular', items: [{texto: 'Cabe en tu **bolsillo**', desde: 'bolsillo'}, {texto: 'Hace **mucho más**', desde: 'mas'}]},
        },
        {en: 'hardware', tipo: 'titulo', lineas: [{texto: 'PEQUEÑO, RÁPIDO', tamano: 120}, {texto: 'y barato', color: 'blanco', tamano: 110}]},
      ],
    },
    '12': {
      fondo: 'noche',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'npu', pose: 'senala', expresion: 'sorpresa'}, {en: 'cuarenta#2', expresion: 'sorpresa', pose: 'celebra'}, {en: 'internet', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Un dato de', color: 'blanco', tamano: 100}, {texto: 'ESTE TIEMPO', tamano: 150}]},
        {en: 'pieza', tipo: 'figura', dibujo: 'portatil', texto: 'Desde 2024…', sub: 'una pieza nueva'},
        {en: 'npu', tipo: 'figura', dibujo: 'chip', etiqueta: 'NPU', texto: 'NPU', sub: 'Unidad de procesamiento neuronal', etiquetas: [{texto: '🤖 Un chip especial para la **inteligencia artificial**', desde: 'especial'}]},
        {en: 'microsoft', tipo: 'tarjeta', titulo: 'PC COPILOT+', texto: 'Su NPU debe hacer **más de 40 billones** de operaciones por segundo.', dibujo: 'chip', etiqueta: 'NPU', fuente: 'Microsoft, 2024', color: 'violeta'},
        {en: 'cuarenta#2', tipo: 'cifra', valor: '40.000.000.000.000', texto: 'operaciones por segundo: ¡**40 millones de millones**!', color: 'amarillo'},
        {en: 'internet', tipo: 'tarjeta', titulo: 'DENTRO DEL COMPUTADOR', texto: 'Algunas tareas de IA se hacen **sin depender tanto de internet**.', icono: '🏠', color: 'turquesa'},
        {en: 'cambiando', tipo: 'titulo', lineas: [{texto: 'El hardware', color: 'blanco', tamano: 100}, {texto: 'SIGUE CAMBIANDO', tamano: 130}]},
      ],
    },
    '13': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'celular', pose: 'explica'}, {en: 'cada', pose: 'senala'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'piezas',
          titulo: '¿DÓNDE HAY HARDWARE?',
          items: [
            {icono: '📱', texto: 'Celular', sub: 'pantalla, cámara, batería, chip', desde: 'celular'},
            {icono: '🎮', texto: 'Consola', sub: 'CPU, memoria, tarjeta gráfica', desde: 'consola'},
            {icono: '🚗', texto: 'Carro moderno', sub: 'computadores por dentro', desde: 'carros'},
            {icono: '🧺', texto: 'Lavadora', desde: 'lavadoras'},
            {icono: '⌚', texto: 'Reloj inteligente', desde: 'relojes'},
            {icono: '🤖', texto: 'Robot aspiradora', desde: 'robots'},
          ],
        },
        {en: 'cada', tipo: 'titulo', lineas: [{texto: 'PIENSA · GUARDA · MUESTRA', tamano: 100}, {texto: '= hay hardware', color: 'blanco', tamano: 100}]},
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'exacto', pose: 'celebra'}]},
        {quien: 'mateo', lugar: 'der2', en: 'busca', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'exacto', expresion: 'feliz', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', en: 'busca', expresion: 'feliz', pose: 'senala'},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: encuentra 3 de entrada y 3 de salida.', en: 0.2, hasta: 'busca'}],
      bloques: [
        {
          en: 0,
          tipo: 'comparar',
          titulo: 'CACERÍA DE HARDWARE',
          izq: {titulo: '3 DE ENTRADA', icono: '⬅️', color: 'cian', items: [{texto: '1. ______', desde: 'tres'}, {texto: '2. ______', desde: 'tres+0.2'}, {texto: '3. ______', desde: 'tres+0.4'}]},
          der: {titulo: '3 DE SALIDA', icono: '➡️', color: 'naranja', desde: 'salida', items: [{texto: '1. ______', desde: 'salida'}, {texto: '2. ______', desde: 'salida+0.2'}, {texto: '3. ______', desde: 'salida+0.4'}]},
        },
        {
          en: 'piensa',
          tipo: 'piezas',
          titulo: 'PISTAS',
          columnas: 4,
          items: [
            {icono: '📺', texto: 'Televisor', desde: 'televisor'},
            {icono: '🎛️', texto: 'Control remoto', desde: 'control'},
            {icono: '📱', texto: 'Celular', desde: 'celular'},
            {icono: '🔊', texto: 'Parlante', desde: 'parlante'},
          ],
        },
        {en: 'pista', tipo: 'figura', icono: '🎛️', texto: 'Control remoto', sub: '¿Entrada o salida?'},
        {en: 'exacto', tipo: 'sello', texto: '¡ENTRADA!', bien: true, capa: true, hasta: 'escribelos'},
        {en: 'escribelos', tipo: 'figura', dibujo: 'libreta', texto: '¡Escríbelos en tu cuaderno!'},
      ],
    },
    '15': {
      fondo: 'rojo',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica'},
        {quien: 'mateo', lugar: 'der', expresion: 'normal', pose: 'quieto', cambios: [{en: 'pregunta#3', expresion: 'pensando', pose: 'piensa'}, {en: 'chip#2', expresion: 'feliz', pose: 'celebra'}]},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¡QUIZ!', tamano: 200}]},
        {en: 'pregunta', tipo: 'quiz', n: 1, total: 3, pregunta: '¿Qué es el hardware?', opciones: ['Los juegos', 'Lo que se puede tocar', 'El internet'], correcta: 1, cuenta: 'cinco', respuesta: 'respuesta'},
        {en: 'pregunta#2', tipo: 'quiz', n: 2, total: 3, pregunta: 'La impresora es de…', opciones: ['Entrada', 'Salida'], correcta: 1, respuesta: 'salida#2', explica: 'Nos entrega el trabajo en papel'},
        {en: 'pregunta#3', tipo: 'quiz', n: 3, total: 3, pregunta: '¿Dónde está la CPU?', opciones: ['Es toda la torre', 'Es un chip dentro de la torre'], correcta: 1, respuesta: 'chip#2'},
        {en: 'cuantas', tipo: 'titulo', lineas: [{texto: '¿Cuántas', color: 'blanco', tamano: 120}, {texto: 'ACERTASTE?', tamano: 150}]},
      ],
    },
    '16': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica'}],
      bloques: [
        {
          en: 0,
          tipo: 'resumen',
          ideas: [
            {texto: 'Hardware = todo lo que se puede **tocar**', desde: 'uno'},
            {texto: 'Entrada **da** información · Salida la **devuelve**', desde: 'dos'},
            {texto: 'CPU 🧠 cerebro · RAM 📝 mesa · Almacenamiento 🗄️ armario', desde: 'tres#2'},
          ],
        },
      ],
    },
    '17': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'mateo', lugar: 'der2', expresion: 'sorpresa', pose: 'quieto', cambios: [{en: 'problema', expresion: 'feliz', pose: 'celebra'}, {en: 'recuerda', pose: 'saluda'}]},
        {quien: 'tempo', lugar: 'der', en: 'proximo', expresion: 'feliz', pose: 'saluda'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'fuente', texto: '¡Estaba desconectado!', sub: 'El cable de la fuente de poder'},
        {en: 'problema', tipo: 'sello', texto: '¡HARDWARE!', bien: true, capa: true, hasta: 'proximo'},
        {en: 'proximo', tipo: 'cierre', siguiente: '¿Qué es programar? Algoritmos para niños', ninos: true, suscribir: 'pidele'},
        {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
      ],
    },
  },
  shorts: [
    {id: 'short-1', escena: '07', gancho: [{texto: '¿La torre'}, {texto: 'es la CPU?', color: 'blanco'}, {texto: '❌ Casi todos fallan', color: 'cian'}]},
    {id: 'short-2', escena: '11', desde: 'este', gancho: [{texto: 'Este computador'}, {texto: 'pesaba como', color: 'blanco'}, {texto: '5 ELEFANTES 🐘'}]},
  ],
  miniatura: {
    lineas: [{texto: '¿QUÉ ES EL', color: 'blanco', tamano: 100}, {texto: 'HARDWARE?', tamano: 150}, {texto: 'Partes del computador', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {dibujo: 'torre'},
    insignia: 'PARA NIÑOS',
  },
};
