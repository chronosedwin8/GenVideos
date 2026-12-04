import type {Manifest} from '../../comun/tipos';
import type {BloqueA, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/estrategias-ia-estudiantes/manifest.json';

/* 5 estrategias para que tus estudiantes usen la IA para aprender · docentes · estudios con sus límites (Bastani PNAS 2025, Kestin Sci. Rep. 2025, Banco Mundial Nigeria). */
const estrategia = (n: number, texto: string): BloqueA => ({en: 0, tipo: 'titulo', lineas: [{texto: `ESTRATEGIA ${n}`, tamano: 140}, {texto, color: 'blanco', tamano: 84}]});
const etiqueta = (n: number) => ({texto: `ESTRATEGIA ${n} DE 5`, en: 0.2});

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'estrategias-ia-estudiantes',
  id: 'Atemporales-EstrategiasIAEstudiantes',
  ninos: false,
  materia: 'Para docentes',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'pensando', pose: 'explica', cambios: [{en: 'cuarenta', expresion: 'feliz', pose: 'senala'}, {en: 'examen', expresion: 'preocupado'}, {en: 'cinco', expresion: 'normal', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'figura', icono: '🧮', texto: 'Matemáticas con IA', tamano: 300},
        {en: 'cuarenta', tipo: 'cifra', valor: '+48 %', texto: 'mejor en la **práctica**, con IA', icono: '📈', color: 'verde'},
        {en: 'examen', tipo: 'cifra', valor: '−17 %', texto: 'en el **examen sin IA**, frente a quienes no la usaron', icono: '📉', color: 'rojo'},
        {en: 'paso', tipo: 'tarjeta', titulo: '¿QUÉ PASÓ?', texto: 'La IA les hizo el trabajo… y **no aprendieron**.', icono: '🩼', color: 'rojo'},
        {en: 'cinco', tipo: 'titulo', lineas: [{texto: '5 ESTRATEGIAS', tamano: 150}, {texto: 'para APRENDER, no para copiar', color: 'blanco', tamano: 76}]},
      ],
    },
    '02': {
      fondo: 'noche',
      elenco: [
        {quien: 'profe', lugar: 'izq', en: 'soy', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'cerramos', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', en: 'estudios', expresion: 'feliz', pose: 'senala'},
      ],
      bloques: [
        {en: 0, tipo: 'cortinilla'},
        {en: 'soy', tipo: 'titulo', lineas: [{texto: '5 ESTRATEGIAS:', color: 'blanco', tamano: 110}, {texto: 'IA para APRENDER', tamano: 130}], sub: 'Para docentes'},
        {en: 'cerramos', tipo: 'tarjeta', titulo: 'CERRAMOS EL AÑO', texto: 'Serie **IA en el aula**: planear ✓ · ética ✓ · hoy, **los estudiantes**.', icono: '🎓', color: 'violeta'},
        {
          en: 'estudios',
          tipo: 'piezas',
          titulo: '3 ESTUDIOS RECIENTES',
          items: [
            {icono: '🧮', texto: 'Turquía', sub: 'PNAS, 2025', desde: 'estudios'},
            {icono: '⚛️', texto: 'Harvard', sub: 'Scientific Reports, 2025', desde: 'estudios+0.3'},
            {icono: '🌍', texto: 'Nigeria', sub: 'Banco Mundial', desde: 'estudios+0.6'},
          ],
        },
      ],
    },
    '03': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'diecisiete', expresion: 'preocupado', pose: 'senala'}, {en: 'perdio', expresion: 'feliz'}, {en: 'herramienta', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'El estudio', color: 'blanco', tamano: 110}, {texto: 'DE LA MULETA', tamano: 140}]},
        {en: 'pnas', tipo: 'tarjeta', titulo: 'BASTANI Y COLEGAS · PNAS 2025', texto: 'Cerca de **1.000 estudiantes** de bachillerato en **Turquía**, practicando matemáticas.', icono: '📄', fuente: 'PNAS, 2025', color: 'violeta'},
        {
          en: 'grupo',
          tipo: 'comparar',
          izq: {titulo: 'CHAT SIN REGLAS', icono: '💬', color: 'rojo', items: [{texto: 'Practicó con un chat libre', desde: 'grupo'}, {texto: '**−17 %** en el examen sin IA', desde: 'diecisiete'}, {texto: 'La IA como **muleta**', desde: 'muleta', icono: '🩼'}]},
          der: {titulo: 'TUTOR CON PISTAS', icono: '🧭', color: 'verde', desde: 'otro', items: [{texto: 'Daba **pistas**, no la respuesta', desde: 'pistas'}, {texto: '**No perdió** aprendizaje', desde: 'perdio'}]},
        },
        {en: 'herramienta', tipo: 'titulo', lineas: [{texto: 'Misma herramienta…', color: 'blanco', tamano: 100}, {texto: 'cambió CÓMO SE USÓ', tamano: 120}]},
      ],
    },
    '04': {
      fondo: 'claro',
      etiqueta: etiqueta(1),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'esfuerzo', pose: 'senala'}, {en: 'mejores', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        estrategia(1, 'Primero tú, después la IA'),
        {en: 'intentarlo', tipo: 'cifra', valor: '10 min', texto: 'de **intento propio** antes de abrir el chat', icono: '⏳'},
        {
          en: 'escribir',
          tipo: 'lista',
          titulo: 'ESCRIBE…',
          items: [
            {texto: 'Lo que **sabes**', desde: 'sabe', icono: '✍️'},
            {texto: 'Lo que **no entiendes**', desde: 'entiende', icono: '❓'},
            {texto: 'Dónde **te atascaste**', desde: 'atasco', icono: '🧱'},
          ],
        },
        {en: 'esfuerzo', tipo: 'titulo', lineas: [{texto: 'El esfuerzo de pensar', color: 'blanco', tamano: 100}, {texto: 'CONSTRUYE EL APRENDIZAJE', tamano: 100}]},
        {
          en: 'mejores',
          tipo: 'comparar',
          titulo: 'MEJORES PREGUNTAS',
          izq: {titulo: 'ANTES', icono: '❌', color: 'rojo', items: [{texto: '"Resuélveme esto"', desde: 'resuelveme'}]},
          der: {titulo: 'DESPUÉS', icono: '✅', color: 'verde', desde: 'hice', items: [{texto: '"Hice esto y me atasqué aquí. ¿Qué estoy haciendo mal?"', desde: 'hice'}]},
        },
      ],
    },
    '05': {
      fondo: 'claro',
      etiqueta: etiqueta(2),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'ciento', expresion: 'sorpresa', pose: 'senala'}, {en: 'ojo', expresion: 'normal', pose: 'explica'}, {en: 'idea', expresion: 'feliz'}]}],
      bloques: [
        estrategia(2, 'Un tutor, no un solucionador'),
        {en: 'harvard', tipo: 'tarjeta', titulo: 'KESTIN Y COLEGAS · HARVARD', texto: 'Un tutor de IA de física con **buenas prácticas de enseñanza**: respuestas cortas, paso a paso, sin soltar la solución.', icono: '⚛️', fuente: 'Scientific Reports, 2025', color: 'violeta'},
        {en: 'ciento', tipo: 'cifra', valor: 'Más del doble', texto: 'de aprendizaje que una **clase activa**, en menos tiempo (194 estudiantes)', icono: '📈', fuente: 'Kestin y colegas, 2025'},
        {en: 'ojo', tipo: 'tarjeta', titulo: 'SUS LÍMITES', texto: 'Prueba **corta**, de **dos temas** y en **una sola universidad**.', icono: '⚠️', color: 'naranja'},
        {en: 'idea', tipo: 'titulo', lineas: [{texto: 'Diseñada para ENSEÑAR,', tamano: 110}, {texto: 'no para responder', color: 'blanco', tamano: 100}]},
      ],
    },
    '06': {
      fondo: 'claro',
      etiqueta: {texto: 'LA INSTRUCCIÓN DEL TUTOR', en: 0.2},
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'conversacion', expresion: 'feliz', pose: 'senala'}, {en: 'pegar', pose: 'explica'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'chat',
          mensajes: [
            {rol: 'yo', texto: 'Eres mi tutor. **No me des la respuesta.** Dame una pista a la vez y hazme una pregunta para que yo piense. Si me equivoco, no me corrijas de una vez: pregúntame por qué lo hice así.', desde: 'eres'},
            {rol: 'ia', texto: '¡Listo! Pista 1: ¿qué operación harías primero? ¿Por qué?', desde: 'conversacion'},
          ],
          nota: 'Ejemplo',
        },
        {en: 'pegar', tipo: 'tarjeta', titulo: 'PÉGALA EN EL TABLERO', texto: 'O en la primera página de la guía.', icono: '📌', color: 'turquesa'},
        {en: 'formas', tipo: 'tarjeta', titulo: '¿TE DIO LA RESPUESTA IGUAL?', texto: 'Recuérdale: "Te pedí **pistas**, no la respuesta."', icono: '💬', color: 'violeta'},
      ],
    },
    '07': {
      fondo: 'claro',
      etiqueta: etiqueta(3),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'reto', pose: 'senala'}, {en: 'grupos', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        estrategia(3, 'Cazadores de errores'),
        {
          en: 'escriba',
          tipo: 'chat',
          titulo: 'Texto con 3 errores escondidos',
          mensajes: [{rol: 'ia', texto: 'El ciclo del agua: el agua se evapora por el frío, las nubes están hechas de humo y la lluvia sube al cielo…', desde: 'escriba'}],
          nota: 'Ejemplo con errores a propósito',
        },
        {
          en: 'reto',
          tipo: 'lista',
          titulo: 'EL RETO',
          items: [
            {texto: '**Encontrarlos**', desde: 'encontrarlos', icono: '🔍'},
            {texto: '**Corregirlos** con el libro o fuentes confiables', desde: 'corregirlos', icono: '📚'},
            {texto: 'La IA se equivoca: hay que **verificar**', desde: 'verificar', icono: '✅'},
          ],
        },
        {en: 'grupos', tipo: 'tarjeta', titulo: 'EN GRUPOS, COMO COMPETENCIA', texto: 'Gana el equipo que encuentra **más errores** y los corrige **con la fuente**.', icono: '🏆', color: 'naranja'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: etiqueta(4),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'quien', pose: 'senala'}, {en: 'cuento', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        estrategia(4, 'Evalúa el proceso'),
        {
          en: 'bitacora',
          tipo: 'lista',
          titulo: 'BITÁCORA DE IA',
          items: [
            {texto: '¿Qué le **pregunté**?', desde: 'pregunte', icono: '❓'},
            {texto: '¿Qué **acepté** de lo que me dijo?', desde: 'acepte', icono: '✅'},
            {texto: '¿Qué **cambié**, y por qué?', desde: 'cambie', icono: '✏️'},
          ],
        },
        {en: 'oral', tipo: 'cifra', valor: '1 a 2 min', texto: 'de explicación **oral**', icono: '🗣️'},
        {
          en: 'quien',
          tipo: 'comparar',
          izq: {titulo: 'QUIEN APRENDIÓ', icono: '😊', color: 'verde', items: [{texto: 'Lo explica con sus palabras', desde: 'aprendio'}]},
          der: {titulo: 'QUIEN COPIÓ', icono: '😶', color: 'rojo', desde: 'copio', items: [{texto: 'Se queda **en blanco**', desde: 'blanco'}]},
        },
        {en: 'cuento', tipo: 'tarjeta', titulo: 'EN MIS CLASES', texto: 'Los que pidieron que la IA **explicara paso a paso** entienden mucho más que los que pidieron **el resultado directo**.', icono: '🙋', color: 'turquesa'},
      ],
    },
    '09': {
      fondo: 'claro',
      etiqueta: etiqueta(5),
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'estiman', expresion: 'sorpresa', pose: 'senala'}, {en: 'problemas', expresion: 'normal', pose: 'explica'}, {en: 'diseno', pose: 'senala'}]}],
      bloques: [
        estrategia(5, 'En parejas y con el docente cerca'),
        {en: 'nigeria', tipo: 'tarjeta', titulo: 'BANCO MUNDIAL · NIGERIA', texto: '6 semanas, después de clase: estudiantes **en parejas** con un chat de IA, **guiados por docentes**.', icono: '🌍', fuente: 'Banco Mundial, 2024–2025', color: 'violeta'},
        {en: 'estiman', tipo: 'cifra', valor: '1,5 a 2 años', texto: 'de escolaridad en inglés (estimación de los autores)', icono: '📈'},
        {en: 'problemas', tipo: 'tarjeta', titulo: 'SUS LÍMITES', texto: 'Asistencia difícil; falta saber si funciona **en la clase regular**.', icono: '⚠️', color: 'naranja'},
        {
          en: 'diseno',
          tipo: 'piezas',
          titulo: 'FÍJATE EN EL DISEÑO',
          items: [
            {icono: '🙅', texto: 'No: un niño solo', sub: 'frente a una pantalla', desde: 'solo'},
            {icono: '👥', texto: 'Dos estudiantes', sub: 'conversando', desde: 'conversando'},
            {icono: '🧑‍🏫', texto: 'Un docente', sub: 'acompañando', desde: 'acompanando'},
          ],
        },
      ],
    },
    '10': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'diseno', pose: 'senala'}, {en: 'profe', expresion: 'feliz', pose: 'celebra'}, {en: 'reemplaza', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'diseno', expresion: 'feliz', pose: 'senala'}]},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Qué tienen', color: 'blanco', tamano: 110}, {texto: 'EN COMÚN?', tamano: 150}]},
        {en: 'diseno', tipo: 'titulo', lineas: [{texto: 'EL DISEÑO 📐', tamano: 150}, {texto: 'no solo la herramienta', color: 'blanco', tamano: 90}]},
        {
          en: 'reglas',
          tipo: 'comparar',
          izq: {titulo: 'SIN REGLAS', icono: '📉', color: 'rojo', items: [{texto: 'Como muleta', desde: 'muleta'}, {texto: 'El aprendizaje **bajó**', desde: 'bajo'}]},
          der: {
            titulo: 'COMO TUTOR',
            icono: '📈',
            color: 'verde',
            desde: 'tutor',
            items: [
              {texto: 'Con pistas', desde: 'pistas'},
              {texto: 'Tiempo para pensar', desde: 'pensar'},
              {texto: 'Docente cerca', desde: 'cerca'},
              {texto: 'El aprendizaje **subió**', desde: 'subio'},
            ],
          },
        },
        {en: 'profe', tipo: 'titulo', lineas: [{texto: 'Ese diseño, profe,', color: 'blanco', tamano: 100}, {texto: 'LO HACEMOS NOSOTROS', tamano: 110}]},
        {en: 'reemplaza', tipo: 'tarjeta', titulo: 'LA IA NO REEMPLAZA AL DOCENTE', texto: 'Pero un docente que sabe usarla **hace la diferencia**.', icono: '🧑‍🏫', color: 'violeta'},
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'prohibirla', pose: 'senala', expresion: 'preocupado'}, {en: 'varia', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '3 ERRORES', tamano: 150}, {texto: 'al empezar', color: 'blanco', tamano: 110}]},
        {
          en: 'prohibirla',
          tipo: 'tarjetas',
          items: [
            {icono: '🚫', titulo: 'PROHIBIRLA', texto: 'Mejor: **enséñales** a usarla bien', desde: 'prohibirla', color: 'rojo'},
            {icono: '🫥', titulo: 'DESAPARECER', texto: 'Mejor: **modélala** en voz alta', desde: 'desaparecer', color: 'naranja'},
            {icono: '🔁', titulo: 'REPETIR', texto: 'Mejor: **varía** las actividades', desde: 'repetir', color: 'violeta'},
          ],
        },
        {en: 'varia', tipo: 'titulo', lineas: [{texto: 'Varía y, sobre todo,', color: 'blanco', tamano: 100}, {texto: 'CONVERSA CON ELLOS', tamano: 120}]},
      ],
    },
    '12': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'semana', pose: 'senala'}, {en: 'paso', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Tu plan para', color: 'blanco', tamano: 110}, {texto: 'ENERO', tamano: 180}]},
        {
          en: 'semana',
          tipo: 'lista',
          titulo: '📅 ENERO 2027',
          items: [
            {texto: 'Semana 1: **semáforo de IA** + instrucción del tutor', desde: 'semana', icono: '1️⃣'},
            {texto: 'Semana 2: **cazadores de errores**', desde: 'semana#2', icono: '2️⃣'},
            {texto: 'Semana 3: **bitácora** + explicación oral', desde: 'semana#3', icono: '3️⃣'},
          ],
        },
        {en: 'paso', tipo: 'titulo', lineas: [{texto: 'Un paso por semana', color: 'blanco', tamano: 100}, {texto: 'CAMBIA TU SALÓN', tamano: 130}]},
      ],
    },
    '13': {
      fondo: 'claro',
      etiqueta: {texto: 'LAS 5 ESTRATEGIAS', en: 0.2},
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'captura', expresion: 'feliz', pose: 'senala'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          numerada: true,
          items: [
            {texto: 'Primero tú, **después la IA**', desde: 'uno'},
            {texto: 'La IA como **tutor**, con pistas', desde: 'dos'},
            {texto: '**Cazadores** de errores', desde: 'tres'},
            {texto: 'Evalúa el **proceso**', desde: 'cuatro'},
            {texto: 'En **parejas** y con el docente cerca', desde: 'cinco#2'},
          ],
        },
        {
          en: 'captura',
          tipo: 'piezas',
          titulo: '📸 COMPÁRTELA CON TUS COLEGAS',
          columnas: 5,
          items: [
            {icono: '✍️', texto: '1. Primero tú', desde: 'captura'},
            {icono: '🧭', texto: '2. Tutor', desde: 'captura'},
            {icono: '🔍', texto: '3. Cazadores', desde: 'captura+0.1'},
            {icono: '📓', texto: '4. Proceso', desde: 'captura+0.1'},
            {icono: '👥', texto: '5. En parejas', desde: 'captura+0.2'},
          ],
        },
      ],
    },
    '14': {
      fondo: 'noche',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'cuentame', pose: 'explica'}, {en: 'feliz', pose: 'celebra'}, {en: 'recuerda', pose: 'saluda'}]},
        {quien: 'sofi', lugar: 'der2', en: 'feliz', expresion: 'feliz', pose: 'celebra'},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'cuentame', pose: 'quieto'}, {en: 'feliz', pose: 'celebra'}]},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¡Gracias por', color: 'blanco', tamano: 100}, {texto: 'ESTE AÑO, PROFE!', tamano: 120}]},
        {en: 'cuentame', tipo: 'titulo', lineas: [{texto: '¿Cuál vas a probar', color: 'blanco', tamano: 90}, {texto: 'PRIMERO EN ENERO?', tamano: 110}], sub: '💬 Cuéntame en los comentarios'},
        {en: 'lista', tipo: 'tarjeta', titulo: 'LISTA: IA EN EL AULA Y OVA', texto: 'Toda la serie en un solo lugar.', icono: '📺', color: 'violeta'},
        {en: 'proximo', tipo: 'cierre', siguiente: '¡Nos vemos en 2027!', ninos: false, suscribir: 'suscribete'},
        {en: 'feliz', tipo: 'titulo', lineas: [{texto: '¡FELIZ', tamano: 150}, {texto: 'AÑO NUEVO!', color: 'blanco', tamano: 140}]},
        {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
      ],
    },
  },
  shorts: [
    {id: 'short-1', escena: '03', desde: 'grupo', gancho: [{texto: 'Con IA: mejores notas'}, {texto: 'en la práctica…', color: 'blanco'}, {texto: '…y peores en el examen 📉', color: 'cian'}]},
    {id: 'short-2', escena: '06', gancho: [{texto: 'La instrucción que'}, {texto: 'convierte a la IA', color: 'blanco'}, {texto: 'en TUTOR 🧭', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '5 ESTRATEGIAS', tamano: 130}, {texto: 'IA para APRENDER', color: 'blanco', tamano: 100}, {texto: '(y no para copiar)', color: 'cian', tamano: 70}],
    personaje: 'profe',
    expresion: 'feliz',
    pose: 'explica',
    figura: {icono: '🎓'},
    insignia: 'DOCENTES',
  },
};
