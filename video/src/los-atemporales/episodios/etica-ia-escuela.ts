import type {Manifest} from '../../comun/tipos';
import type {BloqueA, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/etica-ia-escuela/manifest.json';

/* IA en el colegio: plagio, privacidad y ética · docentes · fuentes en ficha.md (UNESCO 2023, OpenAI, Ley 1581 de 2012, Ceibal 2026, TALIS 2024). */
const TALIS = 'TALIS 2024 (OCDE) · análisis del Icfes, ago. 2026';
const dilema = (n: number, texto: string): BloqueA => ({en: 0, tipo: 'titulo', lineas: [{texto: `DILEMA ${n}`, tamano: 150}, {texto, color: 'blanco', tamano: 100}]});
const etiqueta = (n: number) => ({texto: `DILEMA ${n} DE 6`, en: 0.2});
const regla = (en: string, texto: string): BloqueA => ({en, tipo: 'tarjeta', titulo: 'REGLA PRÁCTICA', texto, icono: '📏', color: 'verde'});

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'etica-ia-escuela',
  id: 'Atemporales-EticaIAEscuela',
  ninos: false,
  materia: 'Para docentes',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      etiqueta: {texto: 'SITUACIÓN IMAGINARIA', en: 0.2},
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'ochenta', expresion: 'sorpresa', pose: 'senala'}, {en: 'espera', expresion: 'normal', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'libreta', texto: 'Un ensayo excelente', tamano: 300},
        {en: 'ochenta', tipo: 'cifra', valor: '85 %', texto: '"escrito con IA", dice el detector', icono: '🤖', color: 'rojo'},
        {en: 'sancionas', tipo: 'titulo', lineas: [{texto: '¿La', color: 'blanco', tamano: 110}, {texto: 'SANCIONAS?', tamano: 160}]},
        {en: 'espera', tipo: 'tarjeta', titulo: 'ESPERA', texto: 'Ella tiene en su cuaderno **todos los borradores**, escritos a mano.', icono: '📓', color: 'turquesa'},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'Dilemas éticos de la IA', color: 'blanco', tamano: 90}, {texto: 'EN EL COLEGIO', tamano: 140}]},
        {en: 'adelanto', tipo: 'tarjeta', titulo: '¿Y SI…?', texto: 'El que está equivocado es **el detector**.', icono: '❓', color: 'rojo'},
      ],
    },
    '02': {
      fondo: 'noche',
      elenco: [
        {quien: 'profe', lugar: 'izq', en: 'soy', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'semanas', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', en: 'seis', expresion: 'feliz', pose: 'celebra'},
      ],
      bloques: [
        {en: 0, tipo: 'cortinilla'},
        {en: 'soy', tipo: 'titulo', lineas: [{texto: 'IA en el colegio:', color: 'blanco', tamano: 100}, {texto: 'PLAGIO, PRIVACIDAD', tamano: 110}, {texto: 'y ÉTICA', tamano: 130}], sub: 'Para docentes'},
        {en: 'cara', tipo: 'tarjeta', titulo: 'HOY: LA OTRA CARA', texto: 'Los **riesgos** de la IA en el colegio.', icono: '⚖️', color: 'violeta'},
        {
          en: 'seis',
          tipo: 'tarjetas',
          items: [
            {icono: '🧩', titulo: '6 DILEMAS', texto: 'que todo docente va a enfrentar', desde: 'dilemas', color: 'naranja'},
            {icono: '📏', titulo: '6 REGLAS', texto: 'prácticas, una para cada dilema', desde: 'regla', color: 'verde'},
          ],
        },
        {en: 'miedo', tipo: 'titulo', lineas: [{texto: 'Sin miedo', tamano: 140}, {texto: 'y sin ingenuidad', color: 'blanco', tamano: 110}]},
      ],
    },
    '03': {
      fondo: 'claro',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'sesenta', pose: 'senala'}, {en: 'culpa', expresion: 'feliz', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'decisiones', expresion: 'normal', pose: 'senala'}]},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Por qué hablar', color: 'blanco', tamano: 100}, {texto: 'de ÉTICA?', tamano: 150}]},
        {en: 'salon', tipo: 'figura', icono: '🏫', texto: 'La IA ya está en el salón', tamano: 280},
        {en: 'sesenta', tipo: 'cifra', valor: '65 %', texto: 'de los docentes en Colombia dice que **no tiene suficientes conocimientos** para enseñar con IA', fuente: TALIS},
        {en: 'culpa', tipo: 'tarjeta', titulo: 'NO ES CULPA DE NADIE', texto: 'Es una tecnología **nueva**.', icono: '🤝', color: 'turquesa'},
        {en: 'decisiones', tipo: 'titulo', lineas: [{texto: 'Las decisiones éticas', color: 'blanco', tamano: 90}, {texto: 'NO PUEDEN ESPERAR', tamano: 120}]},
      ],
    },
    '04': {
      fondo: 'claro',
      etiqueta: etiqueta(1),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'unesco', pose: 'senala'}, {en: 'practica', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        dilema(1, 'La edad'),
        {en: 'unesco', tipo: 'cifra', valor: '13 años', texto: 'edad mínima propuesta para la **IA generativa en clase** (muchos piden 16)', fuente: 'UNESCO, 2023'},
        {en: 'herramientas', tipo: 'tarjeta', titulo: 'TÉRMINOS DE CHATGPT', texto: 'Mínimo **13 años**; los menores de 18, con **permiso de sus padres**.', icono: '📜', fuente: 'OpenAI, términos de uso', color: 'violeta'},
        regla('practica', 'Lee los **términos** de cada herramienta. En primaria, la IA la usas **tú**: los niños no se registran.'),
      ],
    },
    '05': {
      fondo: 'claro',
      etiqueta: etiqueta(2),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'hagas', expresion: 'preocupado', pose: 'senala'}, {en: 'practica', expresion: 'normal', pose: 'explica'}]}],
      bloques: [
        dilema(2, 'La privacidad'),
        {
          en: 'tentador',
          tipo: 'chat',
          mensajes: [{rol: 'yo', texto: 'Analiza las notas de mi curso:\nAna P. 3,2 · Juan G. 4,5 · Sara R. 2,8…', desde: 'lista'}],
          nota: 'Ejemplo de lo que NO se debe hacer',
        },
        {en: 'hagas', tipo: 'sello', texto: '¡NO LO HAGAS!', capa: true, hasta: 'colombia'},
        {en: 'colombia', tipo: 'tarjeta', titulo: 'LEY 1581 DE 2012', texto: 'Protege los datos personales, con **protección especial** a los de niños, niñas y adolescentes.', icono: '⚖️', fuente: 'Colombia, Ley 1581 de 2012', color: 'violeta'},
        {en: 'uruguay', tipo: 'tarjeta', titulo: 'CEIBAL · URUGUAY 2026', texto: 'Muchos docentes usan la IA desde **cuentas personales**, sin protección de privacidad.', icono: '⚠️', fuente: 'Ceibal, 2026', color: 'naranja'},
        {
          en: 'practica',
          tipo: 'lista',
          titulo: 'REGLA PRÁCTICA',
          items: [
            {texto: 'Nada de nombres, documentos, diagnósticos ni fotos', desde: 'nombres#2', icono: '❌'},
            {texto: 'Para analizar datos, **quita los nombres** primero', desde: 'quita', icono: '✂️'},
            {texto: 'Usa la herramienta **aprobada** por tu colegio', desde: 'aprobada', icono: '✅'},
          ],
        },
      ],
    },
    '06': {
      fondo: 'claro',
      etiqueta: etiqueta(3),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'problema', expresion: 'preocupado', pose: 'piensa'}, {en: 'practica', expresion: 'normal', pose: 'senala'}, {en: 'claras', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        dilema(3, 'El plagio'),
        {
          en: 'copiar',
          tipo: 'comparar',
          titulo: '¿QUÉ CUENTA COMO TRAMPA?',
          izq: {titulo: 'DESHONESTO', icono: '❌', color: 'rojo', items: [{texto: 'Copiar y pegar', desde: 'copiar'}, {texto: 'Entregarla como **propia**', desde: 'propia'}]},
          der: {
            titulo: 'DEPENDE DEL ACUERDO',
            icono: '🤝',
            color: 'naranja',
            desde: 'pedirle',
            items: [
              {texto: 'Pedirle ideas', desde: 'ideas'},
              {texto: 'Que te explique un tema', desde: 'explique'},
              {texto: 'Revisar la ortografía', desde: 'ortografia'},
            ],
          },
        },
        {en: 'problema', tipo: 'tarjeta', titulo: 'EL PROBLEMA', texto: 'Muchas veces **no lo acordamos**… y cada estudiante decide solo.', icono: '🤷', color: 'naranja'},
        regla('practica', 'Antes de cada trabajo, di **qué uso de la IA está permitido** y cuál no. Escríbelo en la guía o en el tablero.'),
        {en: 'claras', tipo: 'titulo', lineas: [{texto: 'Reglas claras =', color: 'blanco', tamano: 100}, {texto: 'LA MAYORÍA CUMPLE', tamano: 120}]},
      ],
    },
    '07': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'veintiseis', expresion: 'sorpresa', pose: 'senala'}, {en: 'imagina', expresion: 'preocupado', pose: 'piensa'}, {en: 'practica', expresion: 'normal', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Y los', color: 'blanco', tamano: 110}, {texto: 'DETECTORES?', tamano: 160}]},
        {en: 'empresa', tipo: 'tarjeta', titulo: 'ENERO DE 2023', texto: 'La empresa que creó ChatGPT lanza su propio **detector**.', icono: '🔍', color: 'violeta'},
        {en: 'retiro', tipo: 'tarjeta', titulo: '6 MESES DESPUÉS', texto: 'Lo **retira** por su baja precisión.', icono: '🗑️', fuente: 'OpenAI, 20 jul. 2023', color: 'rojo'},
        {
          en: 'veintiseis',
          tipo: 'barras',
          titulo: 'EL DETECTOR DE OPENAI',
          items: [
            {texto: 'Textos con IA que detectaba', valor: 26, desde: 'veintiseis'},
            {texto: 'Textos humanos marcados como IA', valor: 9, desde: 'nueve', color: 'rojo'},
          ],
          fuente: 'OpenAI, 2023',
        },
        {en: 'imagina', tipo: 'cifra', valor: '≈ 3', texto: 'de 35 estudiantes podrían ser **acusados injustamente**', icono: '😟', color: 'naranja'},
        regla('practica', 'Nunca sanciones **solo por un detector**. Conversa y pide su **proceso**: borradores, notas y fuentes.'),
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: etiqueta(4),
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'estudiante', pose: 'senala'}, {en: 'practica', expresion: 'feliz', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'actividad', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Mis archivos no tienen ese libro. Bip.', en: 'libros', hasta: 'estudiante'}],
      bloques: [
        dilema(4, 'La IA inventa'),
        {
          en: 'responde',
          tipo: 'chat',
          mensajes: [
            {rol: 'yo', texto: '¿Qué libro me recomiendas sobre el ciclo del agua para niños?', desde: 'responde'},
            {rol: 'ia', texto: 'Te recomiendo «Título X» (Editorial Y, 2019), un clásico que…', desde: 'seguridad'},
          ],
          nota: 'Ejemplo de respuesta inventada',
        },
        {en: 'existen', tipo: 'sello', texto: 'NO EXISTE', capa: true, hasta: 'alucinaciones'},
        {en: 'alucinaciones', tipo: 'titulo', lineas: [{texto: 'ALUCINACIONES', tamano: 140}]},
        {en: 'estudiante', tipo: 'figura', icono: '😎', texto: 'Mucha confianza…', sub: '…sin haber estudiado', tamano: 260},
        regla('practica', 'Todo dato importante se **verifica** en una fuente confiable.'),
        {en: 'actividad', tipo: 'tarjeta', titulo: 'CONVIÉRTELO EN ACTIVIDAD', texto: '**Cazadores de errores**: tus estudiantes encuentran los errores en una respuesta de la IA.', icono: '🕵️', color: 'violeta'},
      ],
    },
    '09': {
      fondo: 'claro',
      etiqueta: etiqueta(5),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'cientifico', pose: 'senala'}, {en: 'practica', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        dilema(5, 'Los sesgos'),
        {en: 'aprende', tipo: 'tarjeta', titulo: 'APRENDE DE INTERNET', texto: 'Y también aprende los **estereotipos**.', icono: '🌐', color: 'violeta'},
        {
          en: 'cientifico',
          tipo: 'piezas',
          items: [
            {icono: '👨‍🔬', texto: '"Un científico"', sub: 'siempre el mismo tipo de persona', desde: 'cientifico'},
            {icono: '👪', texto: '"Una familia"', sub: '¿como las de tu región?', desde: 'familia'},
          ],
        },
        regla('practica', 'Revisa los ejemplos y las imágenes **antes** de llevarlos al aula.'),
        {en: 'sesgo', tipo: 'tarjeta', titulo: '¿ENCONTRASTE UN SESGO?', texto: 'Úsalo para **conversar** con tus estudiantes: ¿por qué pasa?', icono: '💬', color: 'turquesa'},
      ],
    },
    '10': {
      fondo: 'claro',
      etiqueta: etiqueta(6),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'docente', pose: 'senala'}, {en: 'secreto', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        dilema(6, 'La transparencia'),
        {
          en: 'pedimos',
          tipo: 'comparar',
          izq: {titulo: 'ESTUDIANTES', icono: '🧑‍🎓', color: 'turquesa', items: [{texto: 'Dicen cuándo usaron IA', desde: 'digan'}]},
          der: {titulo: 'DOCENTES', icono: '🧑‍🏫', color: 'violeta', desde: 'nosotros', items: [{texto: '**También** lo decimos', desde: 'tambien'}]},
        },
        {en: 'estudiante', tipo: 'tarjeta', titulo: 'NOTA DEL ESTUDIANTE', texto: '"Usé IA para la **lluvia de ideas** y para **revisar la ortografía**."', icono: '📝', color: 'turquesa'},
        {en: 'docente', tipo: 'tarjeta', titulo: 'NOTA DEL DOCENTE', texto: '"Material elaborado con apoyo de IA y **revisado por el docente**."', icono: '🧑‍🏫', color: 'violeta'},
        {en: 'secreto', tipo: 'titulo', lineas: [{texto: 'La IA deja de ser', color: 'blanco', tamano: 100}, {texto: 'UN SECRETO', tamano: 150}]},
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'proceso', pose: 'senala'}, {en: 'quien', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Una', color: 'blanco', tamano: 110}, {texto: 'CONCLUSIÓN', tamano: 150}]},
        {en: 'ensayo', tipo: 'tarjeta', titulo: 'UN ENSAYO EN SEGUNDOS', texto: 'Evaluar **solo el producto final** ya no es suficiente.', icono: '⏱️', color: 'naranja'},
        {en: 'ceibal', tipo: 'tarjeta', titulo: 'CEIBAL 2026', texto: 'Recomienda revisar los **modelos de evaluación** tradicionales.', icono: '📋', fuente: 'Ceibal, 2026', color: 'violeta'},
        {
          en: 'proceso',
          tipo: 'lista',
          titulo: 'EVALÚA EL PROCESO',
          items: [
            {texto: 'Pide **borradores**', desde: 'borradores', icono: '📝'},
            {texto: 'Haz preguntas **en voz alta**', desde: 'voz', icono: '🗣️'},
            {texto: 'Que lo expliquen **con sus palabras**', desde: 'palabras', icono: '💬'},
          ],
        },
        {en: 'quien', tipo: 'titulo', lineas: [{texto: 'Quien hizo el trabajo,', color: 'blanco', tamano: 100}, {texto: 'LO PUEDE EXPLICAR', tamano: 120}]},
      ],
    },
    '12': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'color', pose: 'senala'}, {en: 'acabaron', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'semaforo', texto: 'EL SEMÁFORO DE LA IA', tamano: 340},
        {
          en: 'color',
          tipo: 'tarjetas',
          items: [
            {icono: '🔴', titulo: 'ROJO', texto: 'Esta actividad es **sin IA**', desde: 'rojo', color: 'rojo'},
            {icono: '🟡', titulo: 'AMARILLO', texto: 'IA solo para **ideas**, y lo declaras', desde: 'amarillo', color: 'naranja'},
            {icono: '🟢', titulo: 'VERDE', texto: 'IA permitida: la **declaras** y **verificas**', desde: 'verde', color: 'verde'},
          ],
        },
        {en: 'acabaron', tipo: 'titulo', lineas: [{texto: '¡Se acabaron', color: 'blanco', tamano: 110}, {texto: 'LAS DISCUSIONES!', tamano: 130}]},
      ],
    },
    '13': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'conversas', expresion: 'feliz', pose: 'senala'}, {en: 'etica', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Volvamos', color: 'blanco', tamano: 110}, {texto: 'AL CASO', tamano: 160}]},
        {
          en: 'conversas',
          tipo: 'lista',
          titulo: 'CONVERSAR > SANCIONAR',
          items: [
            {texto: 'Pide sus **borradores**', desde: 'borradores', icono: '📓'},
            {texto: 'Que te explique **dos ideas**', desde: 'explique', icono: '💬'},
            {texto: 'Si lo hizo ella, **lo explica**', desde: 'hizo', icono: '✅'},
            {texto: 'Si usó IA sin permiso, **lo notas**', desde: 'permiso', icono: '👀'},
          ],
        },
        {en: 'etica', tipo: 'titulo', lineas: [{texto: 'Ética = decisiones', color: 'blanco', tamano: 100}, {texto: 'JUSTAS E INFORMADAS', tamano: 110}]},
      ],
    },
    '14': {
      fondo: 'claro',
      etiqueta: {texto: 'LAS 6 REGLAS', en: 0.2},
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'captura', expresion: 'feliz', pose: 'senala'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          numerada: true,
          items: [
            {texto: 'Lee los términos y **respeta la edad**', desde: 'uno'},
            {texto: '**Sin datos** de tus estudiantes', desde: 'dos'},
            {texto: 'Acuerda **qué está permitido**', desde: 'tres'},
            {texto: 'Nunca sanciones **solo por un detector**', desde: 'cuatro'},
            {texto: '**Verifica** datos y revisa **sesgos**', desde: 'cinco'},
            {texto: '**Declara** cuándo usas IA', desde: 'seis#2'},
          ],
        },
        {
          en: 'captura',
          tipo: 'piezas',
          titulo: '📸 COMPÁRTELA CON TUS COLEGAS',
          columnas: 3,
          items: [
            {icono: '🔞', texto: '1. Edad y términos', desde: 'captura'},
            {icono: '🔒', texto: '2. Sin datos', desde: 'captura'},
            {icono: '🤝', texto: '3. Acuerdos claros', desde: 'captura'},
            {icono: '🔍', texto: '4. No solo detector', desde: 'captura+0.1'},
            {icono: '✅', texto: '5. Verifica y sesgos', desde: 'captura+0.1'},
            {icono: '📝', texto: '6. Declara', desde: 'captura+0.1'},
          ],
        },
      ],
    },
    '15': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'tempo', lugar: 'der', en: 'proximo', expresion: 'feliz', pose: 'saluda'},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Tu colegio ya tiene', color: 'blanco', tamano: 90}, {texto: 'REGLAS SOBRE LA IA?', tamano: 120}], sub: '💬 Cuéntame en los comentarios'},
        {en: 'proximo', tipo: 'cierre', siguiente: '5 estrategias para que tus estudiantes usen la IA para aprender', ninos: false, suscribir: 'suscribete'},
        {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
      ],
    },
  },
  shorts: [
    {id: 'short-1', escena: '07', gancho: [{texto: 'Los detectores de IA'}, {texto: 'fallan más', color: 'blanco'}, {texto: 'de lo que crees', color: 'cian'}]},
    {id: 'short-2', escena: '12', gancho: [{texto: 'El SEMÁFORO'}, {texto: 'de la IA', color: 'blanco'}, {texto: 'para tu salón 🚦', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'IA en el', color: 'blanco', tamano: 110}, {texto: 'COLEGIO', tamano: 160}, {texto: 'plagio · privacidad · ética', color: 'cian', tamano: 56}],
    personaje: 'profe',
    expresion: 'preocupado',
    pose: 'senala',
    figura: {dibujo: 'semaforo'},
    insignia: 'DOCENTES',
  },
};
