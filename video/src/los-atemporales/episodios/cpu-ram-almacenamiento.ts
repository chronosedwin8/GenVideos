import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/cpu-ram-almacenamiento/manifest.json';

/* CPU, RAM y Disco · niños 4.º–6.º · 3.000 millones de s ≈ 95 años (verificado en ficha.md); precio de la RAM: TrendForce. */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'cpu-ram-almacenamiento',
  id: 'Atemporales-CpuRamAlmacenamiento',
  ninos: true,
  materia: 'Tecnología · 4.º a 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'preocupado', pose: 'explica', cambios: [{en: 'porque', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'sofi', lugar: 'der', en: 'sofi', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'porque', expresion: 'feliz', pose: 'senala'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Se congeló otra vez! ¡Necesito más memoria!', en: 0.1, hasta: 'sofi'},
        {quien: 'sofi', texto: '¿Más memoria… de cuál?', en: 'pregunta', hasta: 'porque'},
      ],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'monitor', texto: '¡Se congeló!'},
        {
          en: 'porque',
          tipo: 'piezas',
          items: [
            {dibujo: 'chip', etiqueta: 'CPU', texto: 'Piensa', desde: 'piensa'},
            {dibujo: 'ram', texto: 'Recuerda un ratico', desde: 'recuerda'},
            {dibujo: 'ssd', texto: 'Guarda siempre', desde: 'guarda'},
          ],
        },
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'CPU · RAM', tamano: 150}, {texto: 'ALMACENAMIENTO', color: 'blanco', tamano: 110}]},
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
        {en: 'soy', tipo: 'titulo', lineas: [{texto: 'CPU, RAM', tamano: 160}, {texto: 'y DISCO', color: 'blanco', tamano: 130}], sub: 'Tecnología · 4.º a 6.º'},
        {en: 'cocina', tipo: 'figura', icono: '🍳', texto: '¡Vamos a la cocina!', tamano: 300},
      ],
    },
    '03': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'programas', pose: 'senala'}, {en: 'recuerda-1.5', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {
          en: 0,
          tipo: 'analogia',
          titulo: 'LA COCINA DEL COMPUTADOR',
          items: [
            {dibujo: 'chip', etiqueta: 'CPU', texto: 'CPU', es: 'Chef', icono2: '🧑‍🍳', desde: 'cpu', color: 'amarillo'},
            {dibujo: 'ram', texto: 'RAM', es: 'Mesón', icono2: '🍽️', desde: 'ram', color: 'cian'},
            {dibujo: 'ssd', texto: 'Almacenamiento', es: 'Despensa', icono2: '🥫', desde: 'almacenamiento', color: 'naranja'},
          ],
        },
        {en: 'programas', tipo: 'tarjeta', titulo: 'LOS PROGRAMAS', texto: 'Son las **recetas**: le dicen al chef qué hacer, paso por paso.', icono: '📜', color: 'violeta'},
        {en: 'recuerda-1.5', tipo: 'titulo', lineas: [{texto: 'CHEF · MESÓN', tamano: 130}, {texto: '· DESPENSA', color: 'blanco', tamano: 120}]},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · La CPU', en: 'mision'},
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'lee', pose: 'explica'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'cpu', pose: 'quieto', expresion: 'normal'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'portal', hasta: 'cpu'}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 1', sub: 'El chef: la CPU'},
        {
          en: 'cpu',
          tipo: 'figura',
          dibujo: 'chip',
          etiqueta: 'CPU',
          texto: 'CPU',
          etiquetas: [
            {texto: 'Unidad **central** de **procesamiento**', desde: 'unidad'},
            {texto: '🧠 El cerebro del computador', desde: 'cerebro'},
          ],
        },
        {
          en: 'lee',
          tipo: 'lista',
          titulo: 'LA CPU…',
          items: [
            {texto: 'Lee las instrucciones', desde: 'lee', icono: '📜'},
            {texto: 'Hace las cuentas', desde: 'cuentas', icono: '➕'},
            {texto: 'Toma las decisiones', desde: 'decisiones', icono: '🔀'},
          ],
        },
        {
          en: 'clic',
          tipo: 'piezas',
          titulo: '¡TRABAJANDO!',
          items: [
            {icono: '🖱️', texto: 'Haces clic', desde: 'clic'},
            {icono: '⌨️', texto: 'Escribes una letra', desde: 'escribes'},
            {icono: '🎮', texto: 'Tu personaje salta', desde: 'salta'},
          ],
        },
      ],
    },
    '05': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'curioso', expresion: 'sorpresa'}, {en: 'nucleos', expresion: 'feliz', pose: 'senala'}, {en: 'cuchillo', expresion: 'pensando', pose: 'piensa'}]}],
      bloques: [
        {en: 0, tipo: 'figura', icono: '🧑‍🍳', texto: '¿Un solo chef?', tamano: 300},
        {
          en: 'nucleos',
          tipo: 'piezas',
          titulo: 'NÚCLEOS: VARIOS CHEFS A LA VEZ',
          items: [
            {icono: '🎵', texto: 'Música', desde: 'musica'},
            {icono: '🎮', texto: 'Juego', desde: 'juego'},
            {icono: '🌐', texto: 'Navegador', desde: 'navegador'},
          ],
        },
        {en: 'cocina', tipo: 'titulo', lineas: [{texto: '4 u 8 COCINEROS', tamano: 130}, {texto: 'en lugar de uno', color: 'blanco', tamano: 100}]},
        {en: 'cuchillo', tipo: 'tarjeta', titulo: '¡OJO!', texto: 'Si todos necesitan el mismo **cuchillo**, esperan su turno.', icono: '🔪', color: 'naranja'},
        {en: 'nucleos#2', tipo: 'titulo', lineas: [{texto: 'Más núcleos ayudan…', color: 'blanco', tamano: 100}, {texto: 'pero NO HACEN MILAGROS', tamano: 110}]},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'hagamos', pose: 'senala'}, {en: 'noventa#2', expresion: 'sorpresa', pose: 'celebra'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'normal', pose: 'quieto', cambios: [{en: 'contara', expresion: 'pensando', pose: 'explica'}, {en: 'noventa#2', expresion: 'sorpresa', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: 'Uno, dos, tres, cuatro…', en: 'contara', hasta: 'tardaria'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Qué tan rápido', color: 'blanco', tamano: 110}, {texto: 'PIENSA?', tamano: 170}]},
        {en: 'gigahercios', tipo: 'cifra', valor: '3 GHz', texto: '= unos **3.000 millones** de pasos en **un segundo**', icono: '⚡'},
        {en: 'hagamos', tipo: 'tarjeta', titulo: 'HAGAMOS LA CUENTA', texto: 'Contar **un número por segundo**… hasta **3.000 millones**.', icono: '🔢', color: 'violeta'},
        {en: 'noventa', tipo: 'cifra', valor: '95 años', texto: 'sin dormir, sin comer y sin parar', icono: '📅'},
        {en: 'cpu#3', tipo: 'titulo', lineas: [{texto: 'La CPU:', color: 'blanco', tamano: 110}, {texto: '¡EN 1 SEGUNDO!', tamano: 150}]},
      ],
    },
    '07': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · La memoria RAM', en: 'mision'},
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'juego', pose: 'explica'}, {en: 'despensa', expresion: 'pensando', pose: 'piensa'}, {en: 'porque', expresion: 'feliz', pose: 'explica'}]}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 2', sub: 'El mesón: la memoria RAM'},
        {en: 'ram', tipo: 'figura', dibujo: 'ram', texto: 'Memoria RAM', sub: 'Lo que usas ahora mismo'},
        {
          en: 'juego',
          tipo: 'piezas',
          titulo: 'SOBRE EL MESÓN',
          items: [
            {icono: '🎮', texto: 'El juego abierto', desde: 'juego'},
            {icono: '🌐', texto: 'La página', desde: 'pagina'},
            {icono: '🎵', texto: 'La canción', desde: 'cancion'},
          ],
        },
        {en: 'despensa', tipo: 'tarjeta', titulo: '¿POR QUÉ NO DE LA DESPENSA?', texto: 'El mesón está **al lado del chef**: es muchísimo más rápido.', icono: '⚡', color: 'turquesa'},
      ],
    },
    '08': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'cerrar', pose: 'senala', expresion: 'feliz'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'preocupado', pose: 'quieto', cambios: [{en: 'cerrar', expresion: 'pensando', pose: 'piensa'}, {en: 'limpia', expresion: 'feliz', pose: 'celebra'}]},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Por qué se pone', color: 'blanco', tamano: 100}, {texto: 'LENTO? 🐢', tamano: 150}]},
        {
          en: 'pequeno',
          tipo: 'comparar',
          izq: {
            titulo: 'MESÓN PEQUEÑO',
            icono: '🧺',
            color: 'rojo',
            items: [
              {texto: 'Muchas cosas abiertas', desde: 'muchas'},
              {texto: 'El chef va y viene', desde: 'chef'},
              {texto: 'Lento o congelado', desde: 'lento', icono: '🐢'},
            ],
          },
          der: {titulo: 'MESÓN LIBRE', icono: '🍽️', color: 'verde', desde: 'cerrar-0.5', items: [{texto: 'Todo cabe', desde: 'cerrar-0.3'}, {texto: 'El chef trabaja tranquilo', desde: 'cerrar'}]},
        },
        {
          en: 'cerrar',
          tipo: 'lista',
          titulo: 'TRUCOS',
          items: [
            {texto: 'Cierra pestañas y programas que no usas', desde: 'cerrar', icono: '❌'},
            {texto: 'Reinicia de vez en cuando', desde: 'reiniciar', icono: '🔄'},
            {texto: 'El mesón queda **limpio**', desde: 'limpia', icono: '✨'},
          ],
        },
      ],
    },
    '09': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'guino', pose: 'explica', cambios: [{en: 'luz', expresion: 'preocupado', pose: 'senala'}, {en: 'guarda', expresion: 'feliz', pose: 'celebra'}]}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'EL SECRETO', tamano: 150}, {texto: 'de la RAM', color: 'blanco', tamano: 110}]},
        {en: 'apagas', tipo: 'figura', dibujo: 'ram', texto: '¡Puf! Se borra al apagar'},
        {en: 'luz', tipo: 'tarjeta', titulo: 'SE VA LA LUZ', texto: 'Si no guardaste, **pierdes lo que hiciste**: estaba en el mesón, no en la despensa.', icono: '💡', color: 'rojo'},
        {en: 'guarda', tipo: 'titulo', lineas: [{texto: '💾 GUARDA', tamano: 150}, {texto: 'tu trabajo seguido', color: 'blanco', tamano: 100}]},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 3 · El almacenamiento', en: 'mision'},
      elenco: [{quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'disco', pose: 'explica'}, {en: 'tamano', pose: 'senala'}]}],
      bloques: [
        {en: 0, tipo: 'portal', titulo: 'MISIÓN 3', sub: 'La despensa: el almacenamiento'},
        {en: 'almacenamiento', tipo: 'tarjeta', titulo: 'GUARDA TODO', texto: 'Fotos, dibujos, juegos y el sistema operativo… **aunque apagues**.', dibujo: 'ssd', color: 'naranja'},
        {
          en: 'disco',
          tipo: 'comparar',
          izq: {titulo: 'DISCO DURO', icono: '💿', color: 'naranja', items: [{texto: 'Un disco que **gira**', desde: 'gira'}, {texto: 'Un bracito que lee', desde: 'bracito'}]},
          der: {titulo: 'SSD', icono: '⚡', color: 'violeta', desde: 'ssd', items: [{texto: 'Sin partes que se mueven', desde: 'mueven'}, {texto: '¡Mucho más **rápido**!', desde: 'rapido#2'}]},
        },
        {en: 'prende', tipo: 'figura', dibujo: 'portatil', texto: 'Prende en pocos segundos'},
        {
          en: 'tamano',
          tipo: 'piezas',
          titulo: 'EL TAMAÑO DE LA DESPENSA',
          items: [
            {icono: '💾', texto: 'GB = gigas', desde: 'gigas'},
            {icono: '🗄️', texto: 'TB = teras', sub: '1 tera = 1.000 gigas', desde: 'teras'},
          ],
        },
        {en: 'mientras', tipo: 'titulo', lineas: [{texto: 'Más grande =', color: 'blanco', tamano: 100}, {texto: 'MÁS FOTOS Y JUEGOS', tamano: 120}]},
      ],
    },
    '11': {
      fondo: 'aula',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'quieto', cambios: [{en: 'casi', expresion: 'feliz', pose: 'explica'}, {en: 'caja', pose: 'senala'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'senala', cambios: [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}, {en: 'entonces', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Mi celular tiene 128 de RAM!', en: 0.1, hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: '📱', texto: '¿128 de RAM?', tamano: 300},
        {en: 'casi', tipo: 'sello', texto: '¡CASI!', capa: true, hasta: 'error'},
        {en: 'error', tipo: 'tarjeta', titulo: 'EN MIS CLASES', texto: 'Este error lo escucho **mucho**.', icono: '🙋', color: 'turquesa'},
        {
          en: 'caja',
          tipo: 'comparar',
          izq: {titulo: 'ALMACENAMIENTO', icono: '🥫', color: 'naranja', items: [{texto: '**128 GB**', desde: 'caja'}, {texto: '= la despensa', desde: 'despensa'}]},
          der: {titulo: 'RAM', icono: '🍽️', color: 'cian', desde: 'ram#2', items: [{texto: '**4 a 12 GB**', desde: 'cuatro'}, {texto: '= el mesón', desde: 'cuatro+0.8'}]},
        },
        {
          en: 'entonces',
          tipo: 'tarjetas',
          items: [
            {icono: '📸', titulo: '¿SIN ESPACIO PARA FOTOS?', texto: '→ la **despensa**', desde: 'fotos', color: 'naranja'},
            {icono: '🐢', titulo: '¿LENTO CON MUCHAS APPS?', texto: '→ el **mesón**', desde: 'lento', color: 'cian'},
          ],
        },
      ],
    },
    '12': {
      fondo: 'claro',
      elenco: [
        {quien: 'profe', lugar: 'izq', pose: 'explica', cambios: [{en: 'razon', pose: 'senala'}, {en: 'comienzos', expresion: 'sorpresa'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'sabias', pose: 'senala'}]},
      ],
      globos: [{quien: 'tempo', texto: '¡Bip! Noticia del presente.', en: 0.1, hasta: 'sabias'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Noticia de', color: 'blanco', tamano: 100}, {texto: 'ESTE TIEMPO', tamano: 150}]},
        {en: 'sabias', tipo: 'figura', dibujo: 'ram', texto: 'RAM más cara en 2026'},
        {en: 'razon', tipo: 'tarjeta', titulo: 'LA RAZÓN: LA IA', texto: 'Centros de datos **gigantes** que necesitan muchísima memoria.', icono: '🏭', color: 'violeta'},
        {en: 'fabricas', tipo: 'tarjeta', titulo: 'LAS FÁBRICAS', texto: 'Les venden a las empresas de IA… y queda **menos memoria** para las familias.', icono: '📦', color: 'naranja'},
        {en: 'comienzos', tipo: 'cifra', valor: 'Casi ×2', texto: 'subió el precio de la memoria en solo **tres meses** (comienzos de 2026)', fuente: 'TrendForce'},
      ],
    },
    '13': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'abre#2', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der2', en: 'presiona', expresion: 'feliz', pose: 'explica'},
        {quien: 'mateo', lugar: 'der', en: 'presiona', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'abre#2', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: espía a tu chef.', en: 0.1, hasta: 'presiona'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¡ESPÍA', tamano: 150}, {texto: 'A TU CHEF!', color: 'blanco', tamano: 130}], sub: 'Con la ayuda de un adulto'},
        {en: 'presiona', tipo: 'tarjeta', titulo: 'PRESIONA A LA VEZ', texto: '`Ctrl` + `Shift` + `Esc`', icono: '⌨️', color: 'violeta'},
        {en: 'administrador', tipo: 'tarjeta', titulo: 'ADMINISTRADOR DE TAREAS', texto: 'Busca la sección **Rendimiento**.', icono: '📈', color: 'turquesa'},
        {
          en: 'tres',
          tipo: 'piezas',
          items: [
            {dibujo: 'chip', etiqueta: 'CPU', texto: 'CPU = chef', desde: 'cpu'},
            {dibujo: 'ram', texto: 'Memoria = mesón', desde: 'memoria'},
            {dibujo: 'ssd', texto: 'Disco = despensa', desde: 'disco'},
          ],
        },
        {en: 'abre#2', tipo: 'titulo', lineas: [{texto: '¡Abre un juego', color: 'blanco', tamano: 100}, {texto: 'y mira cómo se mueven!', tamano: 100}]},
      ],
    },
    '14': {
      fondo: 'rojo',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica'},
        {quien: 'mateo', lugar: 'der', expresion: 'normal', pose: 'quieto', cambios: [{en: 'pregunta#3', expresion: 'pensando', pose: 'piensa'}, {en: 'almacenamiento#3', expresion: 'feliz', pose: 'celebra'}]},
      ],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¡QUIZ!', tamano: 200}]},
        {en: 'pregunta', tipo: 'quiz', n: 1, total: 3, pregunta: 'En nuestra cocina, la CPU es…', opciones: ['La despensa', 'El chef', 'El mesón'], correcta: 1, respuesta: 'es#2'},
        {en: 'pregunta#2', tipo: 'quiz', n: 2, total: 3, pregunta: '¿Qué se borra cuando apagas el computador?', opciones: ['La RAM', 'El almacenamiento'], correcta: 0, respuesta: 'almacenamiento+0.6', explica: '💾 Por eso hay que guardar'},
        {en: 'pregunta#3', tipo: 'quiz', n: 3, total: 3, pregunta: 'Los 128 GB del celular son…', opciones: ['RAM', 'Almacenamiento'], correcta: 1, respuesta: 'almacenamiento#3'},
        {en: 'cuantas', tipo: 'titulo', lineas: [{texto: '¿Cuántas', color: 'blanco', tamano: 120}, {texto: 'ACERTASTE?', tamano: 150}]},
      ],
    },
    '15': {
      fondo: 'aula',
      elenco: [{quien: 'profe', lugar: 'izq', pose: 'explica'}],
      bloques: [
        {
          en: 0,
          tipo: 'resumen',
          ideas: [
            {texto: 'CPU = 🧑‍🍳 chef: piensa, con varios **núcleos**', desde: 'uno'},
            {texto: 'RAM = 🍽️ mesón: lo de ahora, **se borra al apagar**', desde: 'dos'},
            {texto: 'Almacenamiento = 🥫 despensa: **guarda siempre**', desde: 'tres#2'},
          ],
        },
      ],
    },
    '16': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'sofi', lugar: 'der2', en: 'proximo', expresion: 'feliz', pose: 'saluda'},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'proximo', pose: 'quieto'}, {en: 'recuerda', pose: 'saluda'}]},
      ],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '10', texto: 'pestañas cerradas: ¡el juego volvió a correr rápido!', icono: '🎮'},
        {en: 'problema', tipo: 'sello', texto: '¡RESUELTO!', bien: true, capa: true, hasta: 'proximo'},
        {en: 'proximo', tipo: 'cierre', siguiente: 'Bucles y condicionales: cómo un programa repite y decide', ninos: true, suscribir: 'pidele'},
        {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
      ],
    },
  },
  shorts: [
    {id: 'short-1', escena: '06', gancho: [{texto: '¿Cuánto tardarías'}, {texto: 'en contar lo que una CPU', color: 'blanco'}, {texto: 'cuenta en 1 segundo? 😱', color: 'cian'}]},
    {id: 'short-2', escena: '12', desde: 'sabias', gancho: [{texto: '¿Por qué la RAM'}, {texto: 'está tan cara?', color: 'blanco'}, {texto: '🏭 La culpa es de la IA', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'CPU · RAM', tamano: 150}, {texto: 'y DISCO', color: 'blanco', tamano: 130}, {texto: '¿Cómo piensa el computador?', color: 'cian', tamano: 52}],
    personaje: 'sofi',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {dibujo: 'chip', etiqueta: 'CPU'},
    insignia: 'PARA NIÑOS',
  },
};
