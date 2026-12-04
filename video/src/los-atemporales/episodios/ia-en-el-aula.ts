import type {Manifest} from '../../comun/tipos';
import type {BloqueA, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/ia-en-el-aula/manifest.json';

/* 7 formas de usar la IA en el aula · docentes · cifras de TALIS 2024 (OCDE) con análisis del Icfes, ago. 2026 (ver ficha.md). */
const TALIS = 'TALIS 2024 (OCDE) · análisis del Icfes, ago. 2026';
const forma = (n: number, texto: string): BloqueA => ({en: 0, tipo: 'titulo', lineas: [{texto: `FORMA ${n}`, tamano: 150}, {texto, color: 'blanco', tamano: 84}]});
const etiqueta = (n: number) => ({texto: `FORMA ${n} DE 7`, en: 0.2});

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'ia-en-el-aula',
  id: 'Atemporales-IAenElAula',
  ninos: false,
  materia: 'Para docentes',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'preocupado', pose: 'quieto', cambios: [{en: 'dato', expresion: 'sorpresa', pose: 'senala'}, {en: 'pregunta', expresion: 'normal', pose: 'explica'}, {en: 'siete', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '35', texto: 'estudiantes', icono: '🧑‍🎓'},
        {en: 'cuarenta', tipo: 'cifra', valor: '45 min', texto: 'por clase', icono: '⏱️'},
        {
          en: 'planes',
          tipo: 'lista',
          items: [
            {texto: 'Planes de clase', desde: 'planes', icono: '📋'},
            {texto: 'Guías', desde: 'guias', icono: '📄'},
            {texto: 'Calificaciones', desde: 'calificaciones', icono: '✅'},
            {texto: 'Reuniones', desde: 'reuniones', icono: '👥'},
            {texto: '¡Y ahora, la **inteligencia artificial**!', desde: 'inteligencia', icono: '🤖'},
          ],
        },
        {en: 'dato', tipo: 'cifra', valor: '53 %', texto: 'de los docentes en Colombia ya usa IA', fuente: TALIS},
        {en: 'pregunta', tipo: 'titulo', lineas: [{texto: 'No es SI usarla…', color: 'blanco', tamano: 100}, {texto: 'es CÓMO usarla bien', tamano: 120}]},
        {en: 'siete', tipo: 'titulo', lineas: [{texto: '7 FORMAS', tamano: 180}, {texto: '+ 1 que mejor no hagas', color: 'blanco', tamano: 80}]},
      ],
    },
    '02': {
      fondo: 'noche',
      elenco: [
        {quien: 'profe', lugar: 'izq', en: 'soy', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'video', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', en: 'ideas', expresion: 'feliz', pose: 'celebra'},
      ],
      bloques: [
        {en: 0, tipo: 'cortinilla'},
        {en: 'soy', tipo: 'titulo', lineas: [{texto: '7 FORMAS de usar', color: 'blanco', tamano: 110}, {texto: 'la IA en el AULA', tamano: 140}], sub: 'Para docentes'},
        {
          en: 'vender',
          tipo: 'tarjetas',
          items: [
            {icono: '🪄', titulo: 'NO', texto: 'Herramientas mágicas', color: 'rojo', desde: 'vender'},
            {icono: '💡', titulo: 'SÍ', texto: 'Ideas para usar **mañana**', color: 'verde', desde: 'ideas'},
            {icono: '📊', titulo: 'CON', texto: 'Datos reales', color: 'violeta', desde: 'datos'},
          ],
        },
      ],
    },
    '03': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'colombia', pose: 'senala', expresion: 'sorpresa'}, {en: 'solo', pose: 'explica', expresion: 'feliz'}]}],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'TALIS 2024', texto: 'Encuesta internacional de la **OCDE** a docentes: ¿usó IA en su enseñanza el último año?', icono: '🌎', color: 'violeta'},
        {en: 'colombia', tipo: 'cifra', valor: '53 %', texto: 'de los docentes en **Colombia** dijo que sí', fuente: TALIS},
        {
          en: 'promedio',
          tipo: 'barras',
          titulo: 'USO DE IA EN LA ENSEÑANZA',
          items: [
            {texto: 'Brasil', valor: 56},
            {texto: 'Chile', valor: 55},
            {texto: 'Colombia', valor: 53, color: 'rojo'},
            {texto: 'Costa Rica', valor: 52},
            {texto: 'Promedio OCDE', valor: 36, color: 'violeta'},
          ],
          fuente: TALIS,
        },
        {en: 'solo', tipo: 'titulo', lineas: [{texto: 'No estás SOLO', tamano: 140}]},
        {en: 'pero', tipo: 'titulo', lineas: [{texto: 'Usarla ≠', color: 'blanco', tamano: 120}, {texto: 'usarla BIEN', tamano: 150}]},
      ],
    },
    '04': {
      fondo: 'claro',
      etiqueta: etiqueta(1),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'error', pose: 'senala', expresion: 'preocupado'}]}],
      bloques: [
        forma(1, 'Aprende el tema antes de enseñarlo'),
        {en: 'setenta', tipo: 'cifra', valor: '79 %', texto: 'de los que usan IA la usa para **aprender un tema**', fuente: TALIS},
        {
          en: 'ejemplo',
          tipo: 'chat',
          mensajes: [
            {rol: 'yo', texto: 'Explícame la fotosíntesis como a un docente de 5.º, con ejemplos y los errores más comunes de los niños.', desde: 'pides'},
            {rol: 'ia', texto: 'La fotosíntesis es el proceso con el que las plantas fabrican su alimento con luz, agua y dióxido de carbono.\nError común: creer que la planta "come" tierra.', desde: 'errores'},
          ],
        },
        {en: 'error', tipo: 'tarjeta', titulo: 'CONTRASTA SIEMPRE', texto: 'Con el **libro de texto** o con una **fuente confiable**.', icono: '📚', color: 'rojo'},
        {en: 'segura', tipo: 'titulo', lineas: [{texto: 'Puede sonar SEGURA…', tamano: 110}, {texto: '…y estar equivocada', color: 'blanco', tamano: 100}]},
      ],
    },
    '05': {
      fondo: 'claro',
      etiqueta: etiqueta(2),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'conoces', pose: 'senala'}, {en: 'semana', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        forma(2, 'Planea más rápido'),
        {en: 'ochenta', tipo: 'cifra', valor: '80 %', texto: 'la usa para generar **planes de clase o actividades**', fuente: TALIS},
        {
          en: 'das',
          tipo: 'chat',
          mensajes: [
            {rol: 'yo', texto: 'Diseña una clase de 50 minutos para 4.º sobre el ciclo del agua. Tengo tablero, 35 estudiantes y no hay internet.', desde: 'das'},
            {rol: 'ia', texto: 'INICIO (10 min): pregunta detonante…\nDESARROLLO (30 min): experimento en grupos…\nCIERRE (10 min): dibujo del ciclo…', desde: 'segundos'},
          ],
        },
        {en: 'borrador#2', tipo: 'sello', texto: 'BORRADOR', capa: true, hasta: 'conoces'},
        {
          en: 'conoces',
          tipo: 'lista',
          titulo: 'TÚ CONOCES',
          items: [
            {texto: 'Tu grupo', desde: 'grupo', icono: '👥'},
            {texto: 'Tus tiempos reales', desde: 'tiempos', icono: '⏱️'},
            {texto: 'Tu contexto', desde: 'contexto', icono: '🏫'},
          ],
        },
        {en: 'semana', tipo: 'tarjeta', titulo: 'LA PRÓXIMA SEMANA', texto: 'Planea una clase con IA en **10 minutos**, sin perder tu criterio.', icono: '📅', color: 'violeta'},
      ],
    },
    '06': {
      fondo: 'claro',
      etiqueta: etiqueta(3),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'hago', pose: 'senala', expresion: 'feliz'}, {en: 'veces', pose: 'piensa', expresion: 'pensando'}, {en: 'minuto', pose: 'explica', expresion: 'normal'}]}],
      bloques: [
        forma(3, 'Un tema, tres niveles'),
        {
          en: 'salon',
          tipo: 'piezas',
          titulo: 'EN UN SALÓN DE 35…',
          items: [
            {icono: '🚀', texto: 'Van adelante', desde: 'unos'},
            {icono: '🤝', texto: 'Necesitan apoyo', desde: 'otros'},
          ],
        },
        {
          en: 'basico',
          tipo: 'tarjetas',
          titulo: 'FRACCIONES EN 3 NIVELES',
          items: [
            {icono: '🟢', titulo: 'BÁSICO', texto: '`1/4 + 2/4 = ?`', color: 'verde', desde: 'basico'},
            {icono: '🟡', titulo: 'INTERMEDIO', texto: '`1/2 + 1/4 = ?`', color: 'naranja', desde: 'intermedio'},
            {icono: '🔴', titulo: 'RETO', texto: 'Ana comió 1/3 de la pizza y Luis 1/4. ¿Cuánto queda?', color: 'rojo', desde: 'reto'},
          ],
        },
        {en: 'hago', tipo: 'tarjeta', titulo: 'EN MIS CLASES', texto: 'Pido **tres versiones** del mismo ejercicio y reviso **una por una** antes de imprimir.', icono: '🔍', color: 'turquesa'},
        {
          en: 'veces',
          tipo: 'lista',
          titulo: 'POR QUÉ REVISAR',
          items: [
            {texto: 'La fácil sale **demasiado fácil**', desde: 'facil#2', icono: '😴'},
            {texto: 'La difícil trae **un error**', desde: 'dificil', icono: '⚠️'},
          ],
        },
        {en: 'minuto', tipo: 'titulo', lineas: [{texto: 'Ese minuto de revisión', color: 'blanco', tamano: 90}, {texto: 'es TU TRABAJO', tamano: 140}]},
      ],
    },
    '07': {
      fondo: 'claro',
      etiqueta: etiqueta(4),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'ojo', pose: 'senala', expresion: 'preocupado'}, {en: 'necesidad', expresion: 'normal', pose: 'explica'}]}],
      bloques: [
        forma(4, 'Apoya la inclusión'),
        {en: 'sesenta', tipo: 'cifra', valor: '60 %', texto: 'la usa para apoyar a estudiantes con **necesidades educativas especiales**', fuente: TALIS},
        {
          en: 'ejemplo',
          tipo: 'comparar',
          izq: {titulo: 'GUÍA LARGA', icono: '📄', color: 'naranja', items: [{texto: 'Párrafos largos', desde: 'ejemplo'}, {texto: 'Instrucciones juntas', desde: 'ejemplo+0.5'}]},
          der: {titulo: 'LECTURA FÁCIL', icono: '📗', color: 'verde', desde: 'version', items: [{texto: 'Frases cortas', desde: 'frases', icono: '✂️'}, {texto: 'Pasos numerados', desde: 'pasos', icono: '🔢'}]},
        },
        {
          en: 'pictogramas',
          tipo: 'piezas',
          items: [
            {icono: '🖼️', texto: 'Pictogramas', sub: 'para una rutina', desde: 'pictogramas'},
            {icono: '👁️', texto: 'Apoyo visual', sub: 'en las preguntas', desde: 'visual'},
          ],
        },
        {
          en: 'ojo',
          tipo: 'comparar',
          titulo: '¡OJO!',
          izq: {titulo: 'NO ESCRIBAS', icono: '🚫', color: 'rojo', items: [{texto: 'El diagnóstico', desde: 'diagnostico'}, {texto: 'El nombre', desde: 'nombre'}]},
          der: {titulo: 'DESCRIBE', icono: '✅', color: 'verde', desde: 'necesidad', items: [{texto: 'La **necesidad**', desde: 'necesidad'}, {texto: '"Necesita instrucciones cortas, paso a paso"', desde: 'instrucciones'}]},
        },
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: etiqueta(5),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'regla', pose: 'senala', expresion: 'sorpresa'}]}],
      bloques: [
        forma(5, 'Simula la vida real'),
        {en: 'sesenta', tipo: 'cifra', valor: '64 %', texto: 'la usa para practicar **habilidades en escenarios reales**', fuente: TALIS},
        {
          en: 'tendero',
          tipo: 'chat',
          titulo: 'Juego de roles: la tienda',
          mensajes: [
            {rol: 'ia', texto: '🧺 Tendero: Son 3.500 pesos. ¿Con cuánto me paga?', desde: 'tendero'},
            {rol: 'yo', texto: 'Con un billete de 5.000.', desde: 'cambio'},
            {rol: 'ia', texto: 'Tendero: ¿Y cuánto le tengo que devolver?', desde: 'cambio+1.5'},
          ],
        },
        {
          en: 'turista',
          tipo: 'piezas',
          items: [
            {icono: '🧺', texto: 'Tendero', sub: 'dar el cambio', desde: 'turista-0.5'},
            {icono: '🧳', texto: 'Turista', sub: 'direcciones en inglés', desde: 'turista'},
            {icono: '🎩', texto: 'Personaje histórico', sub: 'una entrevista', desde: 'personaje'},
          ],
        },
        {en: 'regla', tipo: 'tarjeta', titulo: 'REGLA DE ORO', texto: 'Dile a tus estudiantes que es una **ficción creada con IA**: lo que dice se contrasta con fuentes.', icono: '⭐', color: 'naranja'},
      ],
    },
    '09': {
      fondo: 'claro',
      etiqueta: etiqueta(6),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'lees', pose: 'senala'}, {en: 'fijate', pose: 'piensa', expresion: 'pensando'}]}],
      bloques: [
        forma(6, 'Retroalimenta más rápido'),
        {
          en: 'decides',
          tipo: 'comparar',
          izq: {titulo: 'TÚ', icono: '🧑‍🏫', color: 'turquesa', items: [{texto: 'Decides la **nota**', desde: 'nota'}, {texto: 'Decides los **criterios**', desde: 'criterios'}]},
          der: {titulo: 'LA IA', icono: '🤖', color: 'violeta', desde: 'ayuda', items: [{texto: 'Te ayuda a **redactar**', desde: 'redactar'}]},
        },
        {
          en: 'rubrica',
          tipo: 'piezas',
          items: [
            {icono: '📋', texto: 'Tu rúbrica', desde: 'rubrica'},
            {icono: '📝', texto: 'Texto sin nombre', desde: 'texto'},
            {icono: '💬', texto: 'Comentario', desde: 'comentario'},
          ],
        },
        {
          en: 'fortaleza',
          tipo: 'lista',
          titulo: 'EL COMENTARIO',
          items: [
            {texto: 'Una **fortaleza**', desde: 'fortaleza', icono: '💪'},
            {texto: 'Una **mejora**', desde: 'mejora', icono: '🔧'},
            {texto: 'Un **siguiente paso**', desde: 'siguiente', icono: '👣'},
          ],
        },
        {
          en: 'lees',
          tipo: 'lista',
          titulo: 'Y TÚ…',
          items: [
            {texto: 'Lo **lees**', desde: 'lees', icono: '👀'},
            {texto: 'Lo **corriges**', desde: 'corriges', icono: '✏️'},
            {texto: 'Lo **firmas**', desde: 'firmas', icono: '✍️'},
          ],
        },
        {en: 'fijate', tipo: 'titulo', lineas: [{texto: 'La IA NO califica', tamano: 120}, {texto: '¿Por qué?', color: 'blanco', tamano: 110}]},
      ],
    },
    '10': {
      fondo: 'claro',
      etiqueta: etiqueta(7),
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'sello', pose: 'senala'}, {en: 'mejor', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'FORMA 7', tamano: 150}, {texto: 'Crea tu propio material', color: 'blanco', tamano: 84}], sub: 'La de mayor impacto'},
        {
          en: 'bancos',
          tipo: 'piezas',
          columnas: 4,
          items: [
            {icono: '❓', texto: 'Bancos de preguntas', desde: 'bancos'},
            {icono: '🗺️', texto: 'Ejemplos de tu región', desde: 'region'},
            {icono: '📖', texto: 'Lecturas cortas', desde: 'lecturas'},
            {icono: '💻', texto: 'OVA', sub: 'objetos virtuales de aprendizaje', desde: 'ova'},
          ],
        },
        {en: 'blanco', tipo: 'titulo', lineas: [{texto: 'Adiós a la', color: 'blanco', tamano: 100}, {texto: 'HOJA EN BLANCO', tamano: 140}]},
        {
          en: 'sello',
          tipo: 'lista',
          titulo: 'TU SELLO',
          items: [
            {texto: 'Verificas **cada dato**', desde: 'verificas', icono: '✅'},
            {texto: 'Ajustas el **lenguaje**', desde: 'ajustas', icono: '🗣️'},
            {texto: 'Lo **pruebas** antes de usarlo', desde: 'pruebas', icono: '🧪'},
          ],
        },
        {en: 'mejor', tipo: 'sello', texto: 'VERIFICADO POR EL DOCENTE', bien: true, capa: true},
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'preocupado', pose: 'senala', cambios: [{en: 'proceso', pose: 'explica', expresion: 'normal'}, {en: 'evaluacion', pose: 'senala'}]}],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LA QUE MEJOR NO HAGAS', texto: 'Dejar que la IA **califique por ti**.', icono: '🚫', color: 'rojo'},
        {en: 'treinta', tipo: 'cifra', valor: '39 %', texto: 'la usa para **evaluar o calificar**: de los usos menos frecuentes', fuente: TALIS},
        {
          en: 'proceso',
          tipo: 'lista',
          titulo: 'LA IA NO CONOCE',
          items: [
            {texto: 'El **proceso** del estudiante', desde: 'proceso', icono: '🛤️'},
            {texto: 'Su **esfuerzo**', desde: 'esfuerzo', icono: '💪'},
            {texto: 'Su **contexto**', desde: 'contexto', icono: '🏠'},
          ],
        },
        {en: 'injusta', tipo: 'titulo', lineas: [{texto: 'Puede ser INJUSTA', tamano: 120}, {texto: 'sin que te des cuenta', color: 'blanco', tamano: 90}]},
        {en: 'evaluacion', tipo: 'tarjeta', titulo: 'LA EVALUACIÓN', texto: 'Es una **decisión pedagógica**. Y esa decisión es **tuya**.', icono: '⚖️', color: 'violeta'},
      ],
    },
    '12': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'preocupado', pose: 'explica', cambios: [{en: 'nunca', pose: 'senala'}, {en: 'aprobada', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'figura', icono: '🔒', texto: 'Los datos de tus estudiantes', tamano: 300},
        {
          en: 'nunca',
          tipo: 'lista',
          titulo: 'NUNCA EN HERRAMIENTAS PÚBLICAS',
          items: [
            {texto: 'Nombres', desde: 'nombres', icono: '❌'},
            {texto: 'Documentos', desde: 'documentos', icono: '❌'},
            {texto: 'Diagnósticos', desde: 'diagnosticos', icono: '❌'},
            {texto: 'Fotos de estudiantes', desde: 'fotos', icono: '❌'},
          ],
        },
        {en: 'unesco', tipo: 'tarjeta', titulo: 'UNESCO 2023', texto: 'Proteger los **datos** y **validar las herramientas** antes de usarlas con estudiantes.', icono: '🌐', fuente: 'Guía de IA generativa en educación e investigación', color: 'violeta'},
        {en: 'uruguay', tipo: 'tarjeta', titulo: 'CEIBAL · URUGUAY 2026', texto: 'Muchos docentes usan la IA desde **cuentas personales**, sin protección.', icono: '⚠️', fuente: 'Ceibal, 2026', color: 'naranja'},
        {en: 'aprobada', tipo: 'titulo', lineas: [{texto: '¿Tu colegio tiene una aprobada?', color: 'blanco', tamano: 80}, {texto: 'USA ESA', tamano: 160}]},
      ],
    },
    '13': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'setenta#2', pose: 'senala', expresion: 'sorpresa'}, {en: 'viendo', expresion: 'feliz', pose: 'celebra'}, {en: 'consejo', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Un último dato', tamano: 130}]},
        {en: 'setenta', tipo: 'cifra', valor: '76 %', texto: 'dice que su colegio **no tiene la infraestructura** para usar IA', fuente: TALIS, color: 'naranja'},
        {en: 'setenta#2', tipo: 'cifra', valor: '78 %', texto: 'quiere **formarse** en inteligencia artificial', fuente: TALIS},
        {en: 'viendo', tipo: 'titulo', lineas: [{texto: '¡Ya estás haciendo', color: 'blanco', tamano: 100}, {texto: 'lo que la mayoría quiere!', tamano: 100}]},
        {en: 'computadores', tipo: 'tarjeta', titulo: '¿SIN COMPUTADORES EN EL AULA?', texto: 'Muchas de estas formas las haces **desde tu casa**, al preparar la clase.', icono: '🏠', color: 'turquesa'},
        {
          en: 'consejo',
          tipo: 'lista',
          titulo: 'MI CONSEJO',
          items: [
            {texto: 'No intentes las siete a la vez', desde: 'intentes', icono: '🙅'},
            {texto: 'Empieza por **una sola**', desde: 'empieza', icono: '1️⃣'},
            {texto: 'Úsala **un mes**', desde: 'mes', icono: '📅'},
          ],
        },
      ],
    },
    '14': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'captura', pose: 'senala', expresion: 'feliz'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          titulo: 'LAS 7 FORMAS',
          numerada: true,
          items: [
            {texto: 'Aprende el tema', desde: 'uno'},
            {texto: 'Planea más rápido', desde: 'dos'},
            {texto: 'Un tema, tres niveles', desde: 'tres'},
            {texto: 'Apoya la inclusión', desde: 'cuatro'},
            {texto: 'Simula la vida real', desde: 'cinco'},
            {texto: 'Retroalimenta más rápido', desde: 'seis'},
            {texto: 'Crea tu propio material', desde: 'siete#2'},
          ],
        },
        {
          en: 'cosas',
          tipo: 'tarjetas',
          titulo: 'Y DOS COSAS QUE NO',
          items: [
            {icono: '🚫', titulo: 'NO', texto: 'Dejar que la IA **califique por ti**', color: 'rojo', desde: 'califique'},
            {icono: '🔒', titulo: 'NO', texto: 'Entregar los **datos de tus estudiantes**', color: 'rojo', desde: 'datos'},
          ],
        },
        {
          en: 'captura',
          tipo: 'piezas',
          titulo: '📸 TOMA UNA CAPTURA',
          columnas: 3,
          items: [
            {icono: '📚', texto: '1. Aprende el tema', desde: 'captura'},
            {icono: '📝', texto: '2. Planea', desde: 'captura'},
            {icono: '🎚️', texto: '3. Tres niveles', desde: 'captura'},
            {icono: '🤝', texto: '4. Inclusión', desde: 'captura+0.1'},
            {icono: '🎭', texto: '5. Vida real', desde: 'captura+0.1'},
            {icono: '💬', texto: '6. Retroalimenta', desde: 'captura+0.1'},
            {icono: '🛠️', texto: '7. Material propio', desde: 'captura+0.2'},
            {icono: '🚫', texto: 'No: calificar', desde: 'captura+0.2', color: 'rojo'},
            {icono: '🔒', texto: 'No: datos', desde: 'captura+0.3', color: 'rojo'},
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
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Cuál de las 7', color: 'blanco', tamano: 110}, {texto: 'YA USAS?', tamano: 160}], sub: '💬 Cuéntame en los comentarios'},
        {en: 'proximo', tipo: 'cierre', siguiente: 'Cómo planear una clase con IA en 10 minutos', ninos: false, suscribir: 'suscribete'},
        {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
      ],
    },
  },
  shorts: [
    {id: 'short-1', escena: '03', desde: 'colombia', gancho: [{texto: 'El 53 % de los profes'}, {texto: 'ya usa IA', color: 'blanco'}, {texto: '¿Para qué?', color: 'cian'}]},
    {id: 'short-2', escena: '12', gancho: [{texto: 'El error #1'}, {texto: 'al usar IA', color: 'blanco'}, {texto: 'en clase 🔒', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '7 FORMAS', tamano: 150}, {texto: 'de usar la IA', color: 'blanco', tamano: 96}, {texto: 'en el AULA', tamano: 120}],
    personaje: 'profe',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: '🤖'},
    insignia: 'DOCENTES',
  },
};
