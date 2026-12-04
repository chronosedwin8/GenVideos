import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/como-se-forma-un-rayo/manifest.json';
import m1 from '../../../public/los-atemporales/como-se-forma-un-rayo/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/como-se-forma-un-rayo/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo se forma un rayo y por qué alcanza temperaturas tan extremas? · primaria 4.º–6.º · temporada 9. */
const MATERIA = 'Ciencias · 4.º a 6.º';

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'como-se-forma-un-rayo',
  id: 'Atemporales-Rayo',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'noche',
      elenco: [
        {quien: 'sofi', lugar: 'izq', expresion: 'sorpresa', pose: 'quieto', cambios: [{en: 'hoy', expresion: 'feliz', pose: 'senala'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'sorpresa', pose: 'quieto', cambios: [{en: 'mateo', expresion: 'sorpresa', pose: 'senala'}, {en: 'hoy', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¿Más caliente que el Sol?', en: 'mateo', hasta: 'si'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:rayo-tormenta', titulo: '¡Fuuuum!'},
        {en: 'instante', tipo: 'cifra', valor: '≈ 30 000 °C', texto: 'la temperatura del aire en un rayo', fuente: 'NOAA', icono: 'fluent-emoji:high-voltage'},
        {en: 'cinco', tipo: 'comparar', izq: {titulo: 'SOL', icono: 'fluent-emoji:sun', color: 'amarillo', items: [{texto: 'superficie ≈ **5500 °C**', desde: 'superficie'}]}, der: {titulo: 'RAYO', icono: 'fluent-emoji:high-voltage', color: 'rojo', desde: 'cinco', items: [{texto: '≈ **5 veces** más', desde: 'cinco'}]}},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: '¿Cómo se forma', color: 'blanco', tamano: 110}, {texto: 'un RAYO?', tamano: 170}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Cómo se forma',
      l2: 'un RAYO?',
      materia: MATERIA,
      nino: 'sofi',
      globo: {texto: '¿Y de dónde sale tanta electricidad?', en: 'sofi', hasta: 'paso'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: ¡un RETO de tormentas! ⛈️', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'licuadora', pose: 'senala'}, {en: 'crees', expresion: 'pensando', pose: 'piensa'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:cumulonimbo', titulo: 'El cumulonimbo', pie: 'una nube alta como una montaña gigante'},
        {en: 'adentro', tipo: 'diagrama', titulo: 'Dentro de la nube', elementos: [
          {e: 'poli', puntos: [[200, 520], [260, 300], [340, 150], [500, 90], [660, 150], [740, 300], [800, 520]], color: 'blanco', grosor: 5},
          {e: 'poli', puntos: [[300, 120], [700, 120], [820, 70]], color: 'blanco', grosor: 5},
          {e: 'linea', de: [420, 500], a: [420, 180], flecha: true, color: 'cian', desde: 'sube'},
          {e: 'linea', de: [580, 180], a: [580, 500], flecha: true, color: 'cian', desde: 'sube'},
          {e: 'texto', en: [500, 70], texto: 'hasta 12 km', desde: 'diez'},
          {e: 'icono', en: [440, 160], icono: 'fluent-emoji:snowflake', tam: 70, desde: 'congelan'},
          {e: 'icono', en: [560, 330], icono: 'fluent-emoji:ice', tam: 70, desde: 'granizo'},
        ]},
        {en: 'licuadora', tipo: 'figura', icono: 'fluent-emoji:cyclone', texto: 'Una licuadora gigante', sub: 'millones de choques por segundo', tamano: 260},
        {en: 'crees', tipo: 'titulo', lineas: [{texto: '¿Qué pasa con', color: 'blanco', tamano: 100}, {texto: 'tanto choque?', tamano: 130}]},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe9([{en: 'globo', pose: 'senala'}, {en: 'presa', expresion: 'pensando', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'CADA CHOQUE PASA CARGA', texto: 'Como cuando frotas un **globo** en tu pelo.', icono: 'fluent-emoji:balloon', color: 'turquesa'},
        {en: 'pequenos', tipo: 'diagrama', titulo: 'La nube se carga', elementos: [
          {e: 'poli', puntos: [[150, 300], [250, 120], [500, 60], [750, 120], [850, 300]], color: 'blanco', grosor: 5},
          {e: 'texto', en: [500, 150], texto: '+  +  +  +  +', tam: 56, color: 'rojo', desde: 'positiva'},
          {e: 'texto', en: [500, 280], texto: '−  −  −  −  −', tam: 56, color: 'cian', desde: 'negativa'},
          {e: 'linea', de: [80, 520], a: [920, 520], color: 'blanco', desde: 'suelo'},
          {e: 'texto', en: [500, 500], texto: '+  +  +  +  +  +', tam: 48, color: 'rojo', desde: 'suelo'},
          {e: 'linea', de: [500, 300], a: [500, 470], flecha: true, punteado: true, color: 'amarillo', desde: 'atraen'},
        ]},
        {en: 'presa', tipo: 'figura', icono: 'fluent-emoji:water-wave', texto: 'El aire es como una presa', sub: 'aguanta… hasta que no puede más', tamano: 240},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'zas', expresion: 'sorpresa', pose: 'celebra'}, {en: 'ancho', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Así salta el rayo', elementos: [
          {e: 'poli', puntos: [[200, 80], [800, 80]], color: 'blanco', grosor: 5},
          {e: 'poli', puntos: [[500, 80], [470, 170], [530, 230], [480, 320], [540, 380]], color: 'cian', grosor: 6, desde: 'lider'},
          {e: 'texto', en: [700, 250], texto: '1. líder', desde: 'lider', color: 'cian'},
          {e: 'linea', de: [80, 540], a: [920, 540], color: 'blanco'},
          {e: 'poli', puntos: [[560, 540], [560, 470], [545, 420]], color: 'amarillo', grosor: 6, desde: 'chispa'},
          {e: 'texto', en: [760, 470], texto: '2. chispa', desde: 'chispa', color: 'amarillo'},
          {e: 'poli', puntos: [[500, 80], [470, 170], [530, 230], [480, 320], [540, 380], [545, 420], [560, 470], [560, 540]], color: 'amarillo', grosor: 14, desde: 'zas'},
          {e: 'texto', en: [250, 300], texto: '3. ¡ZAS!', tam: 60, color: 'amarillo', desde: 'zas'},
        ]},
        {en: 'treinta', tipo: 'cifra', valor: '30 000 °C', texto: 'por eso el rayo BRILLA tanto: el relámpago', icono: 'fluent-emoji:fire'},
        {en: 'ancho', tipo: 'figura', icono: 'fluent-emoji:thumbs-up', texto: 'Ancho como tu pulgar', sub: '¡delgadito, pero larguísimo!', tamano: 240},
        {en: 'titila', tipo: 'pildora', texto: 'Varios golpes por el mismo camino → titila', color: 'amarillo'},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [profe9([{en: 'barranquilla', pose: 'senala'}, {en: 'tic', expresion: 'sorpresa', pose: 'celebra'}, {en: 'infla', pose: 'explica'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}, {en: 'trueno#3', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡El trueno es cuando las nubes chocan!', en: 'idea', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:collision', texto: '¿Nubes que chocan?', tamano: 260},
        {en: 'casi', tipo: 'sello', texto: '¡LAS NUBES NO CHOCAN!', capa: true, hasta: 'barranquilla'},
        {en: 'barranquilla', tipo: 'tarjeta', titulo: 'LA PRUEBA DEL GLOBO', texto: 'Frotamos un globo y lo acercamos al metal: **¡tic!**', icono: 'fluent-emoji:balloon', color: 'turquesa'},
        {en: 'infla', tipo: 'diagrama', titulo: 'El aire se infla de golpe', elementos: [
          {e: 'poli', puntos: [[500, 60], [480, 180], [520, 260], [490, 380], [510, 540]], color: 'amarillo', grosor: 10},
          {e: 'circulo', c: [500, 300], r: 90, color: 'cian', desde: 'infla'},
          {e: 'circulo', c: [500, 300], r: 170, color: 'cian', punteado: true, desde: 'empujon'},
          {e: 'circulo', c: [500, 300], r: 250, color: 'cian', punteado: true, desde: 'ola'},
          {e: 'texto', en: [830, 120], texto: '¡BUM!', tam: 70, color: 'amarillo', desde: 'trueno#3'},
        ]},
      ],
    },
    '07': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Un mini rayo', en: 0.2},
      elenco: [profe9([{en: 'mira', expresion: 'sorpresa', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'saltan', expresion: 'feliz', pose: 'celebra'}])],
      globos: [{quien: 'sofi', texto: '¡Los papelitos saltan solos!', en: 'saltan', hasta: 'cuchara'}],
      bloques: [
        {en: 0, tipo: 'lista', titulo: 'NECESITAS', items: [
          {texto: 'Un **globo** inflado', desde: 'globo', icono: 'fluent-emoji:balloon'},
          {texto: 'Tu **pelo** seco', desde: 'pelo', icono: 'fluent-emoji:woman-curly-hair'},
          {texto: '**Papelitos** picados', desde: 'papelitos', icono: 'fluent-emoji:scroll'},
        ]},
        {en: 'frota', tipo: 'piezas', titulo: 'PASO A PASO', columnas: 3, items: [
          {texto: 'Frota 20 veces', desde: 'frota', icono: 'fluent-emoji:balloon'},
          {texto: 'Acércalo a los papelitos', desde: 'acercalo', icono: 'fluent-emoji:scroll'},
          {texto: 'Luz apagada + cuchara', desde: 'cuchara', icono: 'fluent-emoji:spoon'},
        ]},
        {en: 'chispita', tipo: 'figura', icono: 'fluent-emoji:sparkles', texto: '¡Un mini rayo!', sub: 'con su mini trueno: ¡tic!', tamano: 260},
        {en: 'seguro', tipo: 'pildora', texto: '✓ Seguro: la carga es muy pequeña', color: 'verde'},
      ],
    },
    '08': {
      fondo: 'noche',
      elenco: [profe9([{en: 'regla', expresion: 'preocupado', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: '¿Qué llega primero?', izq: {titulo: 'LUZ', icono: 'fluent-emoji:high-voltage', color: 'amarillo', items: [{texto: 'casi **al instante**', desde: 'instante'}]}, der: {titulo: 'SONIDO', icono: 'fluent-emoji:speaker-high-volume', color: 'turquesa', desde: 'sonido', items: [{texto: '≈ **340 m** por segundo', desde: 'cuarenta'}]}},
        {en: 'cuentas', tipo: 'operacion', titulo: '¿A qué distancia está?', pasos: [{expr: 'segundos ÷ 3 ≈ km', desde: 'divides'}]},
        {en: 'regla', tipo: 'tarjeta', titulo: 'LA REGLA MÁS IMPORTANTE', texto: 'Si oyes un trueno: **adentro** de una casa o un carro cerrado. Espera **30 minutos** sin truenos.', icono: 'fluent-emoji:house', color: 'rojo'},
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}]), profe9([], {lugar: 'der', en: 'asi'})],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '829 km', texto: 'el rayo más largo jamás medido (OMM, julio de 2025)', fuente: 'Organización Meteorológica Mundial', icono: 'fluent-emoji:high-voltage'},
        {en: 'barranquilla', tipo: 'barras', titulo: 'Más largo que…', sufijo: ' km', items: [{texto: 'Megarrayo de 2017', valor: 829, color: 'amarillo'}, {texto: 'Barranquilla → Bogotá', valor: 690, color: 'turquesa'}]},
        {en: 'satelites', tipo: 'figura', icono: 'fluent-emoji:satellite', texto: 'Lo midieron satélites', sub: 'revisando datos guardados', tamano: 240},
        {en: 'maracaibo', tipo: 'foto', src: 'img:catatumbo', titulo: 'El relámpago del Catatumbo', pie: 'lago de Maracaibo: el lugar con más rayos del mundo'},
      ],
    },
    '10': historia9({
      invitado: {nombre: 'Benjamin Franklin', sub: 'Filadelfia, 1752', pelo: 'largo', colorPelo: '#BDB6AA', ropa: 'levita', colorRopa: '#6B4A2E', gafas: true, accesorio: 'ninguno'},
      anio: '1752',
      sub: 'Franklin y la cometa',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¿Y si le caía un rayo?', en: 'pregunta', hasta: 'peligrosisimo'}],
      bloques: [
        {en: 'cometa', tipo: 'figura', icono: 'fluent-emoji:kite', texto: 'Una cometa y una llave', sub: 'según la historia', tamano: 240},
        {en: 'peligrosisimo', tipo: 'tarjeta', titulo: '¡PELIGRO!', texto: 'Fue peligrosísimo. **Nunca** lo intentes.', icono: 'fluent-emoji:warning', color: 'rojo'},
        {en: 'pararrayos', tipo: 'diagrama', titulo: 'El pararrayos', elementos: [
          {e: 'poli', puntos: [[350, 560], [350, 260], [500, 150], [650, 260], [650, 560]], color: 'blanco', grosor: 5},
          {e: 'linea', de: [500, 150], a: [500, 40], color: 'cian', grosor: 7},
          {e: 'poli', puntos: [[500, 40], [690, 60], [700, 560], [760, 580]], color: 'cian', grosor: 4, punteado: true, desde: 'cable'},
          {e: 'poli', puntos: [[420, -40], [470, 0], [440, 10], [500, 40]], color: 'amarillo', grosor: 8, desde: 'cae'},
          {e: 'texto', en: [830, 540], texto: '→ tierra', color: 'cian', desde: 'tierra'},
        ]},
      ],
    }),
    '11': reto9({
      pregunta: 'Empieza una tormenta en el parque. ¿Dónde te proteges?',
      opciones: ['Debajo de un árbol grande', 'Dentro de una casa o un carro cerrado', 'En medio de la cancha'],
      correcta: 1,
      en: 'parque',
      respuesta: 'respuesta',
      explica: 'Los árboles atraen los rayos y la cancha abierta tampoco es segura.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'respuesta', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Yo me escondo bajo el árbol!', en: 'mateo', hasta: 'opinas'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'PREGUNTA EXTRA', texto: '¿Un rayo cae dos veces en el mismo lugar? **¡Sí!** El Empire State recibe unos **20 al año**.', icono: 'fluent-emoji:office-building', color: 'violeta'}],
    }),
    '12': cierre9({
      ideas: ['El hielo y el granizo chocan y separan las cargas', 'El rayo calienta el aire a 30 000 °C', 'El trueno es el aire que se infla de golpe'],
      siguiente: '¿Cómo trabaja tu corazón?',
      ninos: true,
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
      ],
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '5 VECES', tamano: 190}, {texto: 'más caliente', color: 'blanco', tamano: 110}, {texto: 'que el Sol ☀️', tamano: 110}]},
      ],
      idea: [
        {en: 0, tipo: 'diagrama', elementos: [
          {e: 'poli', puntos: [[150, 220], [260, 80], [500, 30], [740, 80], [850, 220]], color: 'blanco', grosor: 6},
          {e: 'texto', en: [500, 110], texto: '+ + + +', tam: 60, color: 'rojo'},
          {e: 'texto', en: [500, 200], texto: '− − − −', tam: 60, color: 'cian', desde: 'separan'},
          {e: 'poli', puntos: [[500, 220], [460, 320], [540, 400], [480, 500], [520, 590]], color: 'amarillo', grosor: 12, desde: 'salta'},
        ]},
        {en: 'treinta', tipo: 'cifra', valor: '30 000 °C', texto: 'en menos de un segundo', icono: 'fluent-emoji:fire'},
        {en: 'trueno', tipo: 'figura', icono: 'fluent-emoji:collision', texto: 'El aire se infla:', sub: '¡ese es el TRUENO!', tamano: 300},
        {en: 'adentro', tipo: 'tarjeta', titulo: '¿OYES TRUENOS?', texto: '¡**Adentro** de la casa!', icono: 'fluent-emoji:house', color: 'rojo'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Un RAYO', tamano: 180}, {texto: 'con un GLOBO', color: 'blanco', tamano: 120}]},
        {en: 'diminuto', tipo: 'figura', icono: 'fluent-emoji:balloon', tamano: 340, capa: true},
      ],
      idea: [
        {en: 0, tipo: 'piezas', columnas: 1, items: [
          {texto: 'Frota el globo 20 veces', desde: 'frota', icono: 'fluent-emoji:balloon'},
          {texto: '¡Los papelitos saltan!', desde: 'papelitos', icono: 'fluent-emoji:scroll'},
          {texto: 'Luz apagada + cuchara: ¡tic!', desde: 'cuchara', icono: 'fluent-emoji:sparkles'},
        ]},
        {en: 'nubes', tipo: 'figura', icono: 'fluent-emoji:cloud-with-lightning', texto: 'Así funcionan las nubes', sub: 'pero en miniatura', tamano: 300},
      ],
    }),
  ],
  estilo: 'normal',
  miniatura: {
    lineas: [{texto: '¿CÓMO SE FORMA', tamano: 96}, {texto: 'UN RAYO?', color: 'blanco', tamano: 150}, {texto: '¡30 000 °C!', color: 'cian', tamano: 80}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:high-voltage'},
    insignia: 'PARA NIÑOS',
  },
};
