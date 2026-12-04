import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/que-es-programar/manifest.json';

/* ¿Qué es programar? · niños 3.º–6.º · bloques de Scratch con su texto oficial en español (ver ficha.md). */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'que-es-programar',
  id: 'Atemporales-QueEsProgramar',
  ninos: true,
  materia: 'Tecnología · 3.º a 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'encima', expresion: 'sorpresa', pose: 'quieto'}]},
        {quien: 'sofi', lugar: 'der2', en: 'encima', expresion: 'feliz', pose: 'celebra'},
        {quien: 'tempo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'encima', expresion: 'feliz', pose: 'quieto'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Tempo, hazme un sándwich!', en: 0.1, hasta: 'mira'},
        {quien: 'tempo', texto: '¿Qué es un sándwich? Bip.', en: 'mira', hasta: 'porque'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: '🥪', texto: '¿Un sándwich?', tamano: 300},
        {en: 'encima', tipo: 'figura', icono: '🍞', texto: '¡Se sentó en el pan!', tamano: 300},
        {en: 'adivinan', tipo: 'titulo', lineas: [{texto: 'Las máquinas', color: 'blanco', tamano: 100}, {texto: 'NO ADIVINAN', tamano: 140}]},
        {en: 'exactamente', tipo: 'tarjeta', titulo: 'HACEN', texto: 'Exactamente lo que les dices, **paso por paso**.', icono: '👣', color: 'turquesa'},
        {en: 'programar', tipo: 'titulo', lineas: [{texto: 'PROGRAMAR', tamano: 150}, {texto: '= darle pasos a una máquina', color: 'blanco', tamano: 70}]},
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
        {en: 'soy', tipo: 'titulo', lineas: [{texto: '¿Qué es', color: 'blanco', tamano: 110}, {texto: 'PROGRAMAR?', tamano: 170}], sub: 'Tecnología · 3.º a 6.º'},
        {en: 'semana', tipo: 'tarjeta', titulo: 'SEMANA DE LA EDUCACIÓN EN COMPUTACIÓN', texto: 'Millones de niños hacen su **primera actividad de programación**.', icono: '🌎', color: 'violeta'},
        {
          en: 'descubrir',
          tipo: 'lista',
          titulo: 'LA MISIÓN DE HOY',
          numerada: true,
          items: [
            {texto: 'Qué es un **algoritmo**', desde: 'algoritmo'},
            {texto: 'Qué es un **programa**', desde: 'programa'},
            {texto: 'Qué es un **bug**', desde: 'bug'},
          ],
        },
      ],
    },
    '03': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'real', pose: 'senala'}, {en: 'uf', expresion: 'sorpresa'}, {en: 'partes', expresion: 'feliz', pose: 'explica'}, {en: 'sencillas', pose: 'celebra'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'pizarra',
          titulo: 'PROGRAMAR =',
          lineas: [
            {texto: 'darle instrucciones a una máquina', desde: 'instrucciones'},
            {texto: 'Instrucciones en orden = ALGORITMO', desde: 'algoritmo', color: 'amarillo'},
          ],
        },
        {
          en: 'real',
          tipo: 'pizarra',
          titulo: 'Algoritmo:',
          lineas: [
            {texto: 'conjunto ordenado y finito de operaciones', desde: 'conjunto'},
            {texto: 'que permite hallar la solución', desde: 'permite'},
            {texto: 'de un problema.', desde: 'problema'},
          ],
          fuente: 'Real Academia Española',
        },
        {
          en: 'partes',
          tipo: 'lista',
          titulo: 'VAMOS POR PARTES',
          items: [
            {texto: '**Ordenado**: un paso después del otro', desde: 'ordenado#2', icono: '🔢'},
            {texto: '**Finito**: que se termina', desde: 'finito#2', icono: '🏁'},
            {texto: '**Resuelve** un problema', desde: 'resuelve', icono: '💡'},
          ],
        },
        {en: 'sencillas', tipo: 'titulo', lineas: [{texto: 'ALGORITMO =', tamano: 140}, {texto: 'pasos en orden para lograr algo', color: 'blanco', tamano: 72}]},
      ],
    },
    '04': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'orden', pose: 'senala', expresion: 'normal'}, {en: 'imaginate', expresion: 'sorpresa', pose: 'piensa'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¡Usas algoritmos', color: 'blanco', tamano: 100}, {texto: 'TODOS LOS DÍAS!', tamano: 130}]},
        {
          en: 'receta',
          tipo: 'lista',
          titulo: '🫓 RECETA DE AREPA',
          numerada: true,
          items: [
            {texto: 'Amasa', desde: 'amasas'},
            {texto: 'Dale forma a la arepa', desde: 'forma'},
            {texto: 'Ponla en el fuego', desde: 'fuego'},
            {texto: 'Ponle el queso', desde: 'queso'},
          ],
        },
        {
          en: 'lavarse',
          tipo: 'lista',
          titulo: '🧼 LAVARSE LAS MANOS',
          numerada: true,
          items: [
            {texto: 'Abre la llave', desde: 'abrir'},
            {texto: 'Mójate las manos', desde: 'mojarse'},
            {texto: 'Échate jabón', desde: 'jabon'},
            {texto: 'Frota', desde: 'frotar'},
            {texto: 'Enjuaga', desde: 'enjuagar'},
            {texto: 'Seca', desde: 'secar'},
          ],
        },
        {
          en: 'camino',
          tipo: 'lista',
          titulo: '🏫 CAMINO AL COLEGIO',
          items: [
            {texto: 'Camina dos cuadras', desde: 'camina', icono: '🚶'},
            {texto: 'Gira a la derecha', desde: 'gira', icono: '➡️'},
            {texto: 'Cruza la calle', desde: 'cruza', icono: '🚸'},
          ],
        },
        {en: 'orden', tipo: 'titulo', lineas: [{texto: 'Si cambias el ORDEN,', tamano: 110}, {texto: 'cambia el resultado', color: 'blanco', tamano: 100}]},
        {en: 'imaginate', tipo: 'figura', icono: '🤔', texto: '¿Secarte antes de mojarte?', tamano: 280},
      ],
    },
    '05': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Programa a Tempo', en: 'mision'},
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'robot', pose: 'explica', expresion: 'normal'}]},
        {quien: 'mateo', lugar: 'der2', en: 'mateo', expresion: 'feliz', pose: 'senala', cambios: [{en: 'quieto', expresion: 'preocupado', pose: 'quieto'}, {en: 'lista', expresion: 'pensando', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'mateo', pose: 'quieto', expresion: 'normal'}, {en: 'quieto', expresion: 'pensando', pose: 'piensa'}]},
      ],
      globos: [
        {quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'portal', hasta: 'mateo'},
        {quien: 'mateo', texto: 'Tempo: lávate los dientes.', en: 'instruccion', hasta: 'quieto'},
      ],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 1', sub: 'Programa a Tempo'},
        {en: 'instruccion', tipo: 'tarjeta', titulo: 'UNA SOLA INSTRUCCIÓN', texto: '"Lávate los dientes"', icono: '🪥', color: 'turquesa'},
        {en: 'robot', tipo: 'titulo', lineas: [{texto: 'Para un robot…', color: 'blanco', tamano: 100}, {texto: '¡son MUCHOS PASOS!', tamano: 120}]},
        {en: 'lista', tipo: 'figura', dibujo: 'libreta', texto: 'Ahora, con una lista', tamano: 300},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'nada', pose: 'senala'}, {en: 'clases', pose: 'explica'}]},
        {quien: 'mateo', lugar: 'der2', expresion: 'feliz', pose: 'explica', cambios: [{en: 'aprieta', expresion: 'sorpresa', pose: 'quieto'}, {en: 'obvio', expresion: 'preocupado', pose: 'explica'}, {en: 'nada', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'normal', pose: 'senala', cambios: [{en: 'aprieta', expresion: 'sorpresa'}, {en: 'cuanta', expresion: 'preocupado', pose: 'celebra'}, {en: 'clases', expresion: 'feliz', pose: 'quieto'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Pero eso era obvio!', en: 'obvio', hasta: 'nada'}],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          titulo: 'LA LISTA DE MATEO',
          numerada: true,
          items: [
            {texto: 'Pon crema en el cepillo', desde: 'crema'},
            {texto: 'Cepíllate', desde: 'cepillate'},
            {texto: 'Enjuágate', desde: 'enjuagate'},
          ],
        },
        {en: 'aprieta', tipo: 'figura', icono: '🧴', texto: '¡Está cerrado!', tamano: 280},
        {en: 'salto', tipo: 'tarjeta', titulo: 'FALTÓ UN PASO', texto: 'Quitarle la **tapa**.', icono: '❌', color: 'rojo'},
        {en: 'cuanta', tipo: 'figura', icono: '💥', texto: '¿Cuánta crema?', sub: '¡Aprieta hasta el final!', tamano: 260},
        {en: 'nada', tipo: 'titulo', lineas: [{texto: 'Para una máquina,', color: 'blanco', tamano: 100}, {texto: 'NADA ES OBVIO', tamano: 140}]},
        {en: 'clases', tipo: 'tarjeta', titulo: 'EN MIS CLASES', texto: 'Jugamos al **robot humano**: uno da las órdenes y otro las cumple **al pie de la letra**.', icono: '🤖', color: 'turquesa'},
        {
          en: 'entienden',
          tipo: 'tarjetas',
          items: [
            {icono: '✅', titulo: 'HACE', texto: 'Lo que le **dices**', color: 'verde', desde: 'dices'},
            {icono: '❌', titulo: 'NO HACE', texto: 'Lo que **quisiste decir**', color: 'rojo', desde: 'quisiste'},
          ],
        },
      ],
    },
    '07': {
      fondo: 'aula',
      etiqueta: {texto: 'EL ALGORITMO COMPLETO'},
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'funciono', expresion: 'feliz', pose: 'celebra'}, {en: 'viste', pose: 'explica'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'explica', cambios: [{en: 'funciono', pose: 'celebra'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'normal', pose: 'quieto', cambios: [{en: 'uno', pose: 'explica'}, {en: 'funciono', expresion: 'feliz', pose: 'celebra'}]},
      ],
      bloques: [
        {
          en: 0,
          tipo: 'lista',
          numerada: true,
          items: [
            {texto: 'Toma el cepillo', desde: 'uno'},
            {texto: 'Quita la **tapa** de la crema', desde: 'dos'},
            {texto: 'Un poquito de crema (como una arveja)', desde: 'tres'},
            {texto: 'Cepilla los dientes de arriba', desde: 'cuatro'},
            {texto: 'Cepilla los de abajo', desde: 'cinco'},
            {texto: 'Enjuágate la boca', desde: 'seis'},
            {texto: 'Lava el cepillo', desde: 'siete'},
            {texto: 'Pon la tapa', desde: 'ocho'},
          ],
        },
        {en: 'funciono', tipo: 'sello', texto: '¡FUNCIONÓ!', bien: true, capa: true, hasta: 'viste'},
        {en: 'viste', tipo: 'titulo', lineas: [{texto: 'Pasos PEQUEÑOS,', tamano: 110}, {texto: 'CLAROS y EN ORDEN', color: 'blanco', tamano: 100}]},
        {en: 'pensar', tipo: 'titulo', lineas: [{texto: 'Pensar como', color: 'blanco', tamano: 100}, {texto: 'PROGRAMADOR', tamano: 140}]},
      ],
    },
    '08': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Idiomas de las máquinas', en: 'mision'},
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'entienden', pose: 'explica', expresion: 'normal'}, {en: 'texto', pose: 'senala'}]}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 2', sub: 'Idiomas de las máquinas'},
        {en: 'entienden', tipo: 'tarjeta', titulo: 'LOS COMPUTADORES', texto: 'No entienden **español** como tú y yo.', icono: '🗣️', color: 'violeta'},
        {en: 'lenguaje', tipo: 'titulo', lineas: [{texto: 'LENGUAJE DE', color: 'blanco', tamano: 110}, {texto: 'PROGRAMACIÓN', tamano: 140}]},
        {en: 'llamamos', tipo: 'tarjeta', titulo: 'PROGRAMA', texto: 'Un **algoritmo** escrito en un **lenguaje de programación**.', icono: '📜', color: 'turquesa'},
        {
          en: 'texto',
          tipo: 'comparar',
          izq: {titulo: 'CON TEXTO', icono: '⌨️', color: 'violeta', items: [{texto: '`Python`', desde: 'python'}, {texto: 'Científicos, empresas… ¡y la NASA!', desde: 'nasa'}]},
          der: {titulo: 'CON BLOQUES', icono: '🧩', color: 'naranja', desde: 'bloques', items: [{texto: 'Como fichas de rompecabezas', desde: 'rompecabezas'}, {texto: '¡Perfectos para empezar!', desde: 'perfectos'}]},
        },
      ],
    },
    '09': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'mira', pose: 'senala'}, {en: 'cien', expresion: 'sorpresa', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'SCRATCH', texto: 'Un lenguaje de **bloques**. Lo creó el **MIT**, una universidad de Estados Unidos, y es **gratis**.', icono: '🧩', color: 'naranja'},
        {
          en: 'mira',
          tipo: 'scratch',
          titulo: 'MI PRIMER PROGRAMA',
          pila: [
            {texto: 'al hacer clic en 🏁', cat: 'evento', sombrero: true, desde: 'bandera'},
            {texto: 'mover (10) pasos', cat: 'movimiento', desde: 'mover'},
            {texto: 'decir (¡Hola, atemporales!) durante (2) segundos', cat: 'apariencia', desde: 'decir'},
            {texto: 'girar ↻ (15) grados', cat: 'movimiento', desde: 'girar'},
          ],
          resaltar: [
            {fila: 0, desde: 'hacemos', hasta: 'hacemos+1'},
            {fila: 1, desde: 'hacemos+1', hasta: 'hacemos+2'},
            {fila: 2, desde: 'hacemos+2', hasta: 'hacemos+3'},
            {fila: 3, desde: 'hacemos+3', hasta: 'hacemos+4'},
          ],
          notas: [
            {texto: 'Empieza con la **bandera verde**', desde: 'bandera', icono: '🏁'},
            {texto: 'Se **mueve**', desde: 'mover', icono: '➡️'},
            {texto: '**Saluda**', desde: 'decir', icono: '💬'},
            {texto: '**Gira**', desde: 'girar', icono: '↻'},
          ],
        },
        {en: 'cien', tipo: 'cifra', valor: 'Más de 100 millones', texto: 'de personas se han unido a la comunidad de Scratch', fuente: 'MIT, 2023'},
        {en: 'siguiente', tipo: 'titulo', lineas: [{texto: '¡Tú puedes ser', color: 'blanco', tamano: 100}, {texto: 'LA SIGUIENTE!', tamano: 140}]},
      ],
    },
    '10': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'detras', pose: 'senala'}, {en: 'algun', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'piezas',
          titulo: '¿QUIÉN LOS PROGRAMÓ?',
          columnas: 4,
          items: [
            {dibujo: 'semaforo', texto: 'Semáforos', desde: 'semaforos'},
            {icono: '🎮', texto: 'Videojuegos', desde: 'videojuegos'},
            {icono: '🧺', texto: 'Lavadora', desde: 'lavadora'},
            {icono: '📱', texto: 'Apps del celular', desde: 'aplicaciones'},
          ],
        },
        {en: 'detras', tipo: 'tarjeta', titulo: 'DETRÁS DE CADA UNO', texto: 'Personas que pensaron un **algoritmo** y lo escribieron en un **lenguaje de programación**.', icono: '🧑‍💻', color: 'violeta'},
        {en: 'algun', tipo: 'titulo', lineas: [{texto: 'Algún día,', color: 'blanco', tamano: 100}, {texto: '¡PUEDES SER TÚ!', tamano: 140}]},
      ],
    },
    '11': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · El primer bug', en: 'mision'},
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'sorpresa', pose: 'senala', cambios: [{en: 'bicho', expresion: 'feliz', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'polilla', expresion: 'sorpresa', pose: 'senala'}, {en: 'bicho', expresion: 'feliz', pose: 'quieto'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo histórico: año 1947.', en: 'tempo', hasta: 'harvard'}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 3', anio: '1947'},
        {en: 'harvard', tipo: 'figura', dibujo: 'eniac', texto: 'Harvard · 1947', sub: 'Una computadora gigante'},
        {en: 'fallar', tipo: 'titulo', lineas: [{texto: '¡La máquina', color: 'blanco', tamano: 100}, {texto: 'EMPEZÓ A FALLAR!', tamano: 130}]},
        {en: 'polilla', tipo: 'figura', icono: '🦋', texto: '¡Una polilla!', sub: 'Atrapada adentro', tamano: 300},
        {en: 'cuaderno', tipo: 'tarjeta', titulo: 'LA BITÁCORA · 9 SEP 1947', texto: '"First actual case of bug being found": el primer caso real de un bug encontrado.', icono: '📓', fuente: 'Smithsonian', color: 'naranja'},
        {en: 'bicho', tipo: 'titulo', lineas: [{texto: 'BUG = bicho', tamano: 140}, {texto: '= error de un programa', color: 'blanco', tamano: 80}]},
        {en: 'depurar', tipo: 'tarjeta', titulo: 'DEPURAR', texto: 'Arreglar los errores de un programa.', icono: '🔧', color: 'verde'},
      ],
    },
    '12': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'todos', expresion: 'guino'}, {en: 'importante', expresion: 'feliz', pose: 'senala'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'preocupado', pose: 'quieto', cambios: [{en: 'sofi', expresion: 'pensando', pose: 'senala'}, {en: 'piensa', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'sofi', texto: '¡Encontré el bug! 🔍', en: 'lupa', hasta: 'cuando'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Un SECRETO…', tamano: 150}]},
        {en: 'todos', tipo: 'titulo', lineas: [{texto: 'TODOS los programadores', tamano: 100}, {texto: 'se equivocan', color: 'blanco', tamano: 110}]},
        {en: 'importante', tipo: 'tarjeta', titulo: 'LO IMPORTANTE', texto: 'No **rendirse**.', icono: '💪', color: 'verde'},
        {
          en: 'pruebas',
          tipo: 'lista',
          titulo: 'EL CICLO',
          items: [
            {texto: 'Pruebas tu programa', desde: 'pruebas', icono: '🧪'},
            {texto: 'Encuentras el error', desde: 'encuentras', icono: '🔍'},
            {texto: 'Lo arreglas', desde: 'arreglas', icono: '🔧'},
            {texto: 'Vuelves a probar', desde: 'vuelves', icono: '🔁'},
          ],
        },
        {
          en: 'pienses',
          tipo: 'tarjetas',
          items: [
            {icono: '🙅', titulo: 'NO PIENSES', texto: '"No soy bueno"', color: 'rojo', desde: 'pienses'},
            {icono: '🐛', titulo: 'PIENSA', texto: '"Encontré un **bug**. Lo voy a **depurar**."', color: 'verde', desde: 'piensa'},
          ],
        },
      ],
    },
    '13': {
      fondo: 'claro',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'hora', pose: 'senala'}, {en: 'sabes', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Un dato de', color: 'blanco', tamano: 100}, {texto: 'ESTA SEMANA', tamano: 150}]},
        {en: 'siete', tipo: 'tarjeta', titulo: '7 AL 13 DE DICIEMBRE DE 2026', texto: 'Semana de la Educación en Computación: un evento **mundial** para que los niños prueben la programación.', icono: '📅', fuente: 'CSEdWeek', color: 'violeta'},
        {
          en: 'hora',
          tipo: 'comparar',
          izq: {titulo: 'ANTES', icono: '⌨️', color: 'turquesa', items: [{texto: 'La **Hora del Código**', desde: 'hora'}]},
          der: {titulo: 'DESDE 2025', icono: '🤖', color: 'violeta', desde: 'veinticinco', items: [{texto: 'La **Hora de la IA**', desde: 'veinticinco'}]},
        },
        {en: 'sabes', tipo: 'titulo', lineas: [{texto: 'La IA funciona con', color: 'blanco', tamano: 90}, {texto: 'PROGRAMAS', tamano: 150}, {texto: 'que escribieron personas', color: 'blanco', tamano: 80}]},
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'cuantos', pose: 'celebra'}]},
        {quien: 'mateo', lugar: 'der2', en: 'escribe', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'leeselo', expresion: 'feliz', pose: 'explica'}]},
        {quien: 'sofi', lugar: 'der', en: 'escribe', expresion: 'feliz', pose: 'senala'},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: programa a un adulto.', en: 0.2, hasta: 'escribe'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'ROBOT', tamano: 150}, {texto: 'HUMANO', color: 'blanco', tamano: 150}], sub: 'Reto en casa'},
        {en: 'escribe', tipo: 'figura', icono: '🥛', texto: 'Servir un vaso de agua', tamano: 280},
        {
          en: 'leeselo',
          tipo: 'lista',
          items: [
            {texto: 'Léeselo a un **adulto**', desde: 'leeselo', icono: '📖'},
            {texto: 'Hace **exactamente** lo que dice', desde: 'exactamente', icono: '🤖'},
            {texto: '¿Algo salió mal? ¡Un **bug**!', desde: 'mal', icono: '🐛'},
            {texto: 'Corrige y prueba otra vez', desde: 'corrige', icono: '🔧'},
          ],
        },
        {en: 'cuantos', tipo: 'titulo', lineas: [{texto: '¿Cuántos pasos', color: 'blanco', tamano: 110}, {texto: 'NECESITASTE?', tamano: 140}]},
      ],
    },
    '15': {
      fondo: 'rojo',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica'},
        {quien: 'sofi', lugar: 'der2', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'segundos+0.4', expresion: 'feliz', pose: 'celebra'}, {en: 'pregunta#3', pose: 'quieto'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'byte+0.4', expresion: 'feliz', pose: 'celebra'}, {en: 'pregunta#3', pose: 'piensa'}, {en: 'no', expresion: 'feliz', pose: 'celebra'}]},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¡QUIZ!', tamano: 200}]},
        {en: 'pregunta', tipo: 'quiz', n: 1, total: 3, pregunta: 'Un algoritmo es…', opciones: ['Un robot', 'Una lista de pasos en orden', 'Un videojuego'], correcta: 1, cuenta: 'cinco', respuesta: 'segundos+0.4'},
        {en: 'pregunta#2', tipo: 'quiz', n: 2, total: 3, pregunta: 'Un error en un programa se llama…', opciones: ['Bug', 'Byte'], correcta: 0, respuesta: 'byte+0.4', explica: 'Como la polilla de 1947'},
        {en: 'pregunta#3', tipo: 'quiz', n: 3, total: 3, pregunta: '¿Los computadores adivinan lo que quieres?', opciones: ['Sí', 'No'], correcta: 1, respuesta: 'no', explica: 'Hacen exactamente lo que les dices'},
        {en: 'cuantas', tipo: 'titulo', lineas: [{texto: '¿Cuántas', color: 'blanco', tamano: 120}, {texto: 'ACERTASTE?', tamano: 150}]},
      ],
    },
    '16': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'equivocarse', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'resumen',
          ideas: [
            {texto: 'Algoritmo = **pasos en orden**', desde: 'uno'},
            {texto: 'Programa = algoritmo en un **lenguaje** que entiende la máquina', desde: 'dos'},
            {texto: 'Bug = error → se **depura**', desde: 'tres#2'},
          ],
        },
        {en: 'equivocarse', tipo: 'titulo', lineas: [{texto: 'Equivocarse es', color: 'blanco', tamano: 100}, {texto: 'PARTE DE APRENDER', tamano: 130}]},
      ],
    },
    '17': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'mateo', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'proximo', pose: 'quieto'}, {en: 'recuerda', pose: 'saluda'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
      ],
      bloques: [
        {en: 0, tipo: 'figura', icono: '🥪', texto: '¡Ahora sí, delicioso!', tamano: 300},
        {en: 'proximo', tipo: 'cierre', siguiente: 'CPU, RAM y Disco: cómo piensa el computador', ninos: true, suscribir: 'pidele'},
        {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
      ],
    },
  },
  shorts: [
    {id: 'short-1', escena: '11', desde: 'estamos', gancho: [{texto: 'El primer BUG'}, {texto: 'de la historia', color: 'blanco'}, {texto: '¡era un insecto! 🦋', color: 'cian'}]},
    {id: 'short-2', escena: '06', gancho: [{texto: 'Dale instrucciones'}, {texto: 'a un robot…', color: 'blanco'}, {texto: '¡y mira lo que pasa!', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '¿QUÉ ES', color: 'blanco', tamano: 110}, {texto: 'PROGRAMAR?', tamano: 140}, {texto: 'Algoritmos para niños', color: 'cian', tamano: 60}],
    personaje: 'tempo',
    expresion: 'feliz',
    pose: 'explica',
    figura: {icono: '🧩'},
    insignia: 'PARA NIÑOS',
  },
};
