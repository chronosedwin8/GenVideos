import type {Manifest} from '../../comun/tipos';
import type {BloqueA, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/planear-clase-ia/manifest.json';

/* Cómo planear una clase con IA en 10 minutos · docentes · chat genérico rotulado «Recreación» (ver ficha.md). */
const TALIS = 'TALIS 2024 (OCDE) · análisis del Icfes, ago. 2026';
const paso = (n: number, texto: string): BloqueA => ({en: 0, tipo: 'titulo', lineas: [{texto: `PASO ${n}`, tamano: 150}, {texto, color: 'blanco', tamano: 84}]});
const etiqueta = (n: number) => ({texto: `PASO ${n} DE 8`, en: 0.2});

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'planear-clase-ia',
  id: 'Atemporales-PlanearClaseIA',
  ninos: false,
  materia: 'Para docentes',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'noche',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'preocupado', pose: 'piensa', cambios: [{en: 'muestro', expresion: 'feliz', pose: 'explica'}, {en: 'ojo', expresion: 'normal', pose: 'senala'}]}],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'libreta', texto: 'Plan de clase · Lunes', sub: 'Domingo, 10 p. m.', tamano: 300},
        {en: 'pasado', tipo: 'titulo', lineas: [{texto: '¿Te ha pasado?', tamano: 140}]},
        {en: 'muestro', tipo: 'cifra', valor: '10 min', texto: 'para planear una clase completa con IA', icono: '⏱️'},
        {en: 'ojo', tipo: 'tarjeta', titulo: '¡OJO!', texto: 'No se trata de **copiar y pegar**. La clase tiene que ser **tuya**.', icono: '⚠️', color: 'rojo'},
        {
          en: 'formula',
          tipo: 'lista',
          items: [
            {texto: 'Una fórmula de **5 piezas**', desde: 'formula', icono: '🧩'},
            {texto: 'Una **lista de revisión**', desde: 'lista', icono: '✅'},
          ],
        },
      ],
    },
    '02': {
      fondo: 'noche',
      elenco: [
        {quien: 'profe', lugar: 'izq', en: 'soy', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'semana', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', en: 'funciona', expresion: 'feliz', pose: 'celebra'},
      ],
      bloques: [
        {en: 0, tipo: 'cortinilla'},
        {en: 'soy', tipo: 'titulo', lineas: [{texto: 'Planea una clase', color: 'blanco', tamano: 110}, {texto: 'con IA en 10 MIN', tamano: 140}], sub: 'Para docentes'},
        {en: 'ochenta', tipo: 'cifra', valor: '80 %', texto: 'de los docentes colombianos que usan IA la usa para **planear clases**', fuente: TALIS},
        {en: 'funciona', tipo: 'tarjeta', titulo: 'FUNCIONA CON', texto: 'Cualquier chat de inteligencia artificial, incluso en su versión **gratuita**.', icono: '💬', color: 'violeta'},
      ],
    },
    '03': {
      fondo: 'claro',
      etiqueta: etiqueta(1),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'mi', pose: 'senala'}, {en: 'empiezo', expresion: 'pensando', pose: 'piensa'}]}],
      bloques: [
        paso(1, 'El objetivo lo pones TÚ'),
        {
          en: 'revisa',
          tipo: 'piezas',
          items: [
            {icono: '📘', texto: 'Estándares', desde: 'estandares'},
            {icono: '📗', texto: 'DBA', sub: 'derechos básicos de aprendizaje', desde: 'derechos'},
            {icono: '✍️', texto: 'Una frase', sub: 'qué deben lograr', desde: 'frase'},
          ],
        },
        {
          en: 'ejemplo',
          tipo: 'tarjetas',
          titulo: 'NUESTRO EJEMPLO',
          items: [
            {icono: '4️⃣', titulo: 'GRADO', texto: 'Cuarto', desde: 'grado', color: 'turquesa'},
            {icono: '🔬', titulo: 'ÁREA', texto: 'Ciencias naturales', desde: 'ciencias', color: 'verde'},
            {icono: '🧊', titulo: 'TEMA', texto: 'Estados de la materia', desde: 'estados', color: 'violeta'},
          ],
        },
        {
          en: 'mi',
          tipo: 'pizarra',
          titulo: 'MI OBJETIVO',
          lineas: [
            {texto: 'Que los estudiantes clasifiquen materiales', desde: 'clasifiquen'},
            {texto: 'de su entorno según su estado,', desde: 'entorno'},
            {texto: 'y expliquen un cambio de estado.', desde: 'expliquen'},
          ],
        },
        {en: 'empiezo', tipo: 'titulo', lineas: [{texto: 'Si la IA decide el objetivo,', color: 'blanco', tamano: 80}, {texto: 'la clase DEJA DE SER TUYA', tamano: 100}]},
      ],
    },
    '04': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'preocupado', pose: 'senala', cambios: [{en: 'conoce', expresion: 'normal', pose: 'explica'}, {en: 'formula', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'EL ERROR', tamano: 150}, {texto: 'más común', color: 'blanco', tamano: 110}]},
        {
          en: 'escribe',
          tipo: 'chat',
          mensajes: [
            {rol: 'yo', texto: 'Hazme una clase de ciencias.', desde: 'hazme'},
            {rol: 'ia', texto: 'Aquí tienes una clase de ciencias para cualquier grado…\nMateriales: microscopio, tableta, proyector…', desde: 'recibe'},
          ],
          nota: 'Instrucción vaga = clase genérica',
        },
        {
          en: 'conoce',
          tipo: 'lista',
          titulo: 'LA IA NO SABE',
          items: [
            {texto: 'Cuántos estudiantes tienes', desde: 'cuantos', icono: '👥'},
            {texto: 'Si hay internet', desde: 'internet', icono: '📶'},
            {texto: 'Cuánto dura tu clase', desde: 'dura', icono: '⏱️'},
          ],
        },
        {en: 'todo', tipo: 'tarjeta', titulo: 'TODO ESO', texto: 'Se lo tienes que decir **tú**.', icono: '🗣️', color: 'turquesa'},
        {en: 'formula', tipo: 'titulo', lineas: [{texto: 'La fórmula de las', color: 'blanco', tamano: 100}, {texto: '5 PIEZAS', tamano: 170}]},
      ],
    },
    '05': {
      fondo: 'claro',
      etiqueta: etiqueta(2),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'cambia', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        paso(2, 'Tu instrucción con 5 piezas'),
        {
          en: 'pieza',
          tipo: 'piezas',
          columnas: 5,
          items: [
            {icono: '🎭', texto: 'ROL', sub: 'quién debe ser', desde: 'rol', color: 'cian'},
            {icono: '🏫', texto: 'CONTEXTO', sub: 'grado, grupo, internet, tiempo', desde: 'contexto', color: 'verde'},
            {icono: '🎯', texto: 'TAREA', sub: 'qué hacer, con tu objetivo', desde: 'tarea', color: 'naranja'},
            {icono: '📊', texto: 'FORMATO', sub: 'cómo quieres la respuesta', desde: 'formato', color: 'violeta'},
            {icono: '🚧', texto: 'LÍMITES', sub: 'lo que no puede hacer', desde: 'limites', color: 'rojo'},
          ],
        },
        {en: 'cambia', tipo: 'titulo', lineas: [{texto: 'La respuesta', color: 'blanco', tamano: 100}, {texto: 'CAMBIA POR COMPLETO', tamano: 120}]},
      ],
    },
    '06': {
      fondo: 'claro',
      etiqueta: {texto: 'LA INSTRUCCIÓN COMPLETA', en: 0.2},
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'fuego', pose: 'senala', expresion: 'sorpresa'}, {en: 'pausa', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'chat',
          mensajes: [
            {rol: 'yo', texto: '**ROL:** Actúa como docente experto en ciencias naturales de primaria en Colombia.', desde: 'actua'},
            {rol: 'yo', texto: '**CONTEXTO:** grado 4.º, 32 estudiantes, colegio público, sin internet en el aula, clase de 50 minutos.', desde: 'contexto'},
            {rol: 'yo', texto: '**TAREA:** diseña una clase sobre los estados de la materia, con este objetivo.', desde: 'tarea'},
            {rol: 'yo', texto: '**FORMATO:** tabla con inicio (10 min), desarrollo (30) y cierre (10), con materiales y una pregunta de evaluación.', desde: 'formato'},
            {rol: 'yo', texto: '**LÍMITES:** materiales caseros y seguros, lenguaje sencillo, nada de fuego.', desde: 'limites'},
          ],
          nota: '⏸️ Pausa el video si quieres copiarla',
        },
      ],
    },
    '07': {
      fondo: 'claro',
      etiqueta: etiqueta(3),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'bien', expresion: 'feliz'}, {en: 'falta', expresion: 'normal', pose: 'senala'}]}],
      bloques: [
        paso(3, 'Lee la propuesta con calma'),
        {
          en: 'ejemplo',
          tipo: 'tarjetas',
          titulo: 'EJEMPLO DE PROPUESTA',
          items: [
            {icono: '❓', titulo: 'INICIO', texto: '¿Qué tienen en común un cubo de hielo, un vaso de agua y el aire de un globo?', desde: 'pregunta', color: 'turquesa'},
            {icono: '🧊', titulo: 'DESARROLLO', texto: '4 estaciones para clasificar + hielo que se derrite en un plato', desde: 'estaciones', color: 'naranja'},
            {icono: '🎟️', titulo: 'CIERRE', texto: 'Ticket de salida', desde: 'ticket', color: 'violeta'},
          ],
        },
        {en: 'falta', tipo: 'titulo', lineas: [{texto: 'Va bien… pero falta', color: 'blanco', tamano: 90}, {texto: 'EL PASO MÁS IMPORTANTE', tamano: 100}]},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: etiqueta(4),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'vapor', expresion: 'preocupado', pose: 'senala'}, {en: 'conoce', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          titulo: 'PASO 4 · REVISA CON 5 PREGUNTAS',
          items: [
            {texto: '¿Cumple **mi objetivo**?', desde: 'cumple', icono: '🎯'},
            {texto: '¿Los **tiempos** son reales?', desde: 'tiempos', icono: '⏱️'},
            {texto: '¿Tengo esos **materiales**?', desde: 'materiales', icono: '🧺'},
            {texto: '¿Los **datos** son correctos?', desde: 'datos', icono: '🔬'},
            {texto: '¿Respetó mis **límites**?', desde: 'respeto', icono: '🚧'},
          ],
        },
        {en: 'vapor', tipo: 'tarjeta', titulo: 'ALERTA', texto: '"Mostrar el vapor de una olla hirviendo" → necesita **fuego**, y dijiste que no.', icono: '🔥', color: 'rojo'},
        {en: 'actividades', tipo: 'tarjeta', titulo: 'ALERTA', texto: '4 actividades en **10 minutos**: en la vida real no alcanzan.', icono: '⏱️', color: 'naranja'},
        {en: 'conoce', tipo: 'titulo', lineas: [{texto: 'La IA no conoce', color: 'blanco', tamano: 90}, {texto: 'a tus estudiantes.', color: 'blanco', tamano: 90}, {texto: 'TÚ SÍ', tamano: 170}]},
      ],
    },
    '09': {
      fondo: 'claro',
      etiqueta: etiqueta(5),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'ajustes', pose: 'senala'}, {en: 'ultima', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        paso(5, 'Ajusta, conversando'),
        {
          en: 'respondes',
          tipo: 'chat',
          mensajes: [
            {rol: 'yo', texto: 'Ajusta el desarrollo para 4 grupos de 8, cada grupo con una bolsa de objetos. Agrega un rol para cada estudiante: el que lee, el que anota, el que organiza y el que expone.', desde: 'ajusta#2'},
            {rol: 'ia', texto: 'Listo. DESARROLLO (30 min): 4 grupos de 8, cada uno con su bolsa de objetos.\nRoles: lector, secretario, organizador y expositor…', desde: 'actualiza'},
          ],
        },
        {
          en: 'ajustes',
          tipo: 'lista',
          items: [
            {texto: 'Haz **dos o tres** ajustes', desde: 'ajustes', icono: '🔁'},
            {texto: '¿No te convence tras 3 intentos? Cambia tu **instrucción inicial**', desde: 'intentos', icono: '🔄'},
            {texto: 'Pídele que explique **por qué** eligió una actividad', desde: 'explique', icono: '❓'},
          ],
        },
        {en: 'ultima', tipo: 'titulo', lineas: [{texto: 'Tú tienes la', color: 'blanco', tamano: 100}, {texto: 'ÚLTIMA PALABRA', tamano: 140}]},
      ],
    },
    '10': {
      fondo: 'claro',
      etiqueta: etiqueta(6),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'sola', expresion: 'feliz', pose: 'celebra'}, {en: 'necesidades', expresion: 'normal', pose: 'senala'}]}],
      bloques: [
        paso(6, 'Pide dos versiones extra'),
        {
          en: 'apoyo',
          tipo: 'tarjetas',
          items: [
            {icono: '🤝', titulo: 'APOYO', texto: 'Tabla de clasificación con **dibujos** y palabras para completar', desde: 'apoyo', color: 'verde'},
            {icono: '🚀', titulo: 'RETO', texto: '¿Qué le pasa a un globo inflado si lo metes un rato en la **nevera**?', desde: 'reto', color: 'rojo'},
          ],
        },
        {en: 'sola', tipo: 'titulo', lineas: [{texto: 'Una sola instrucción', color: 'blanco', tamano: 100}, {texto: '3 RITMOS DISTINTOS', tamano: 120}]},
        {en: 'necesidades', tipo: 'tarjeta', titulo: 'NECESIDADES EDUCATIVAS ESPECIALES', texto: 'Describe **la necesidad** (instrucciones cortas, apoyo visual), sin nombres ni diagnósticos.', icono: '🔒', color: 'violeta'},
      ],
    },
    '11': {
      fondo: 'claro',
      etiqueta: etiqueta(7),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'pero', pose: 'senala'}, {en: 'evalua', expresion: 'feliz'}]}],
      bloques: [
        paso(7, 'La evaluación la decides TÚ'),
        {en: 'ejemplo', tipo: 'tarjeta', titulo: 'TICKET DE SALIDA', texto: 'Dibuja un ejemplo de cada estado. ¿Qué le pasa al hielo cuando lo sacas del congelador?', icono: '🎟️', color: 'naranja'},
        {
          en: 'pero',
          tipo: 'comparar',
          izq: {titulo: 'TÚ', icono: '🧑‍🏫', color: 'turquesa', items: [{texto: 'Apruebas los **criterios**', desde: 'apruebas'}, {texto: 'Revisas los **tickets**', desde: 'revision'}]},
          der: {titulo: 'LA IA', icono: '🤖', color: 'violeta', desde: 'ayuda', items: [{texto: 'Te ayuda a **preparar**', desde: 'preparar'}]},
        },
        {en: 'evalua', tipo: 'titulo', lineas: [{texto: 'No evalúa', color: 'blanco', tamano: 110}, {texto: 'POR TI', tamano: 170}]},
      ],
    },
    '12': {
      fondo: 'claro',
      etiqueta: etiqueta(8),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'tengo', expresion: 'feliz', pose: 'senala'}, {en: 'tiempo#2', pose: 'explica'}]}],
      bloques: [
        paso(8, 'Guarda tu plantilla'),
        {en: 'tengo', tipo: 'tarjeta', titulo: 'MIS PLANTILLAS DE CLASE', texto: 'Mi instrucción favorita con espacios: `[tema]` · `[grado]` · `[objetivo]`', icono: '📁', color: 'turquesa'},
        {en: 'tarde', tipo: 'tarjeta', titulo: 'EN UNA TARDE', texto: 'Preparo el borrador de **toda la semana**.', icono: '📅', color: 'violeta'},
        {en: 'mejoro', tipo: 'tarjeta', titulo: '¿UNA CLASE SALIÓ MUY BIEN?', texto: 'Mejoro la plantilla con **lo que aprendí**.', icono: '⭐', color: 'naranja'},
        {en: 'tiempo#2', tipo: 'titulo', lineas: [{texto: 'El tiempo que ahorras:', color: 'blanco', tamano: 90}, {texto: 'TUS ESTUDIANTES', tamano: 130}]},
      ],
    },
    '13': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'revision', pose: 'senala'}, {en: 'internet', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TRES CUIDADOS', tamano: 150}]},
        {
          en: 'nunca',
          tipo: 'tarjetas',
          items: [
            {icono: '🔒', titulo: 'UNO', texto: 'Sin **nombres** ni datos de estudiantes', desde: 'nunca', color: 'rojo'},
            {icono: '🔍', titulo: 'DOS', texto: 'Verifica **cada dato** científico', desde: 'verifica', color: 'naranja'},
            {icono: '✍️', titulo: 'TRES', texto: 'El plan final lleva **tu firma**', desde: 'firma', color: 'violeta'},
          ],
        },
        {en: 'revision', tipo: 'titulo', lineas: [{texto: 'La revisión', color: 'blanco', tamano: 110}, {texto: 'NO ES OPCIONAL', tamano: 140}]},
        {en: 'internet', tipo: 'tarjeta', titulo: '¿SIN INTERNET EN EL COLEGIO?', texto: 'Lo preparas **desde tu casa o tu celular**. En el salón: tus estudiantes, tu tablero y materiales caseros.', icono: '🏠', color: 'turquesa'},
      ],
    },
    '14': {
      fondo: 'claro',
      etiqueta: {texto: 'LOS 8 PASOS', en: 0.2},
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'captura', expresion: 'feliz', pose: 'senala'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          numerada: true,
          items: [
            {texto: 'El objetivo lo pones **tú**', desde: 'uno'},
            {texto: 'Instrucción con **5 piezas**', desde: 'dos'},
            {texto: 'Lee la propuesta', desde: 'tres'},
            {texto: 'Revisa con **5 preguntas**', desde: 'cuatro'},
            {texto: 'Ajusta conversando', desde: 'cinco#3'},
            {texto: 'Versiones de **apoyo** y **reto**', desde: 'seis'},
            {texto: 'La evaluación la decides **tú**', desde: 'siete'},
            {texto: 'Guarda tu **plantilla**', desde: 'ocho'},
          ],
        },
        {
          en: 'captura',
          tipo: 'piezas',
          titulo: '📸 TOMA UNA CAPTURA',
          columnas: 4,
          items: [
            {icono: '🎯', texto: '1. Objetivo tuyo', desde: 'captura'},
            {icono: '🧩', texto: '2. Cinco piezas', desde: 'captura'},
            {icono: '👀', texto: '3. Lee', desde: 'captura'},
            {icono: '✅', texto: '4. Revisa', desde: 'captura'},
            {icono: '💬', texto: '5. Ajusta', desde: 'captura+0.1'},
            {icono: '🎚️', texto: '6. Diferencia', desde: 'captura+0.1'},
            {icono: '🎟️', texto: '7. Evalúa tú', desde: 'captura+0.1'},
            {icono: '📁', texto: '8. Plantilla', desde: 'captura+0.1'},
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
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Para qué tema', color: 'blanco', tamano: 100}, {texto: 'VAS A PROBARLA?', tamano: 130}], sub: '💬 Cuéntame en los comentarios'},
        {en: 'proximo', tipo: 'cierre', siguiente: 'IA en el colegio: plagio, privacidad y ética', ninos: false, suscribir: 'suscribete'},
        {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
      ],
    },
  },
  shorts: [
    {id: 'short-1', escena: '05', gancho: [{texto: 'La fórmula de'}, {texto: '5 PIEZAS', color: 'blanco'}, {texto: 'para pedirle una clase a la IA', color: 'cian'}]},
    {id: 'short-2', escena: '08', gancho: [{texto: 'NUNCA copies'}, {texto: 'el plan de la IA', color: 'blanco'}, {texto: 'sin revisarlo', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'PLANEA tu clase', color: 'blanco', tamano: 96}, {texto: 'con IA en', color: 'blanco', tamano: 90}, {texto: '10 MIN', tamano: 170}],
    personaje: 'profe',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: '⏱️'},
    insignia: 'DOCENTES',
  },
};
