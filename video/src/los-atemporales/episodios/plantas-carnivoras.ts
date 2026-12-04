import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/plantas-carnivoras/manifest.json';
import m1 from '../../../public/los-atemporales/plantas-carnivoras/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/plantas-carnivoras/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo puede una planta atrapar insectos sin perseguirlos? · primaria 4.º–6.º. */
const MATERIA = 'Ciencias · 4.º a 6.º';

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'plantas-carnivoras',
  id: 'Atemporales-PlantasCarnivoras',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'aula',
      elenco: [nino9('sofi', 'izq', [{en: 'zas', expresion: 'sorpresa', pose: 'celebra'}], {expresion: 'pensando', pose: 'senala'})],
      globos: [{quien: 'sofi', texto: '¡Una planta que caza!', en: 'caza', hasta: 'ojos'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:venus-atrapamoscas', titulo: 'Venus atrapamoscas'},
        {en: 'zas', tipo: 'titulo', lineas: [{texto: '¡ZAS!', tamano: 200}, {texto: 'en menos de un segundo', color: 'blanco', tamano: 70}]},
        {en: 'ojos', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Sin ojos', desde: 'ojos', icono: 'fluent-emoji:eyes'},
          {texto: 'Sin patas', desde: 'patas', icono: 'fluent-emoji:leg'},
          {texto: 'Sin cerebro', desde: 'cerebro', icono: 'fluent-emoji:brain'},
        ]},
        {en: 'misterio', tipo: 'titulo', lineas: [{texto: 'El misterio de las', color: 'blanco', tamano: 90}, {texto: 'PLANTAS CARNÍVORAS', tamano: 110}]},
      ],
    },
    '02': presentacion9({
      l1: 'Plantas',
      l2: 'CARNÍVORAS',
      materia: MATERIA,
      nino: 'mateo',
      globo: {texto: '¿Y si me come a mí?', en: 'asustado', hasta: 'tranquilo'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: cuenta como una planta', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'aula',
      elenco: [profe9([{en: 'pantanos', pose: 'senala'}, {en: 'vitamina', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Por qué comería', color: 'blanco', tamano: 100}, {texto: 'INSECTOS?', tamano: 160}]},
        {en: 'fotosintesis', tipo: 'tarjeta', titulo: 'FOTOSÍNTESIS', texto: 'Las plantas fabrican su alimento con **luz**, **agua** y **aire**.', icono: 'fluent-emoji:sun-behind-small-cloud', color: 'verde'},
        {en: 'pantanos', tipo: 'tarjeta', titulo: 'SUELOS POBRES', texto: 'En pantanos y humedales casi no hay **nitrógeno**: lo sacan de los insectos.', icono: 'fluent-emoji:water-wave', color: 'turquesa'},
        {en: 'vitamina', tipo: 'figura', icono: 'fluent-emoji:pill', texto: 'El insecto: una vitamina', sub: 'no su comida principal', tamano: 240},
      ],
    },
    '04': {
      fondo: 'aula',
      elenco: [profe9([{en: 'cuenta', expresion: 'sorpresa', pose: 'celebra'}, {en: 'lluvia', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'TRAMPA 1 · EL CEPO', texto: 'Hojas como una **concha** con dientes y **pelitos** sensibles adentro.', icono: 'fluent-emoji:spiral-shell', color: 'verde'},
        {en: 'cuenta', tipo: 'lista', titulo: '¡LA PLANTA CUENTA!', numerada: true, items: [
          {texto: '1 toque: **alerta**', desde: 'alerta', icono: 'fluent-emoji:bell'},
          {texto: '2.º toque en < 30 s: **¡se cierra!**', desde: 'treinta', icono: 'fluent-emoji:collision'},
          {texto: '≈ 5 toques: empieza a **digerir**', desde: 'cinco', icono: 'fluent-emoji:test-tube'},
        ]},
        {en: 'lluvia', tipo: 'figura', icono: 'fluent-emoji:droplet', texto: 'Una gota de lluvia no la engaña', tamano: 240},
      ],
    },
    '05': {
      fondo: 'aula',
      elenco: [profe9([{en: 'hormiga', pose: 'senala'}, {en: 'paciencia', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:nepenthes', titulo: 'Trampa 2 · La planta jarra'},
        {en: 'borde', tipo: 'lista', items: [
          {texto: 'Borde **brillante** y **dulce**', desde: 'brillante', icono: 'fluent-emoji:honey-pot'},
          {texto: 'Resbaloso como un **tobogán**', desde: 'tobogan', icono: 'fluent-emoji:playground-slide'},
          {texto: 'Al fondo: un **líquido** que digiere', desde: 'liquido', icono: 'fluent-emoji:test-tube'},
        ]},
        {en: 'paciencia', tipo: 'pildora', texto: 'No se mueve: solo espera con paciencia', color: 'verde'},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [profe9([{en: 'utricularia', pose: 'senala'}, {en: 'colombia', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:drosera', titulo: 'Trampa 3 · La drosera (rocío de sol)', pie: 'sus gotitas son como pegamento'},
        {en: 'cuarta', tipo: 'tarjeta', titulo: 'TRAMPA 4 · LA ASPIRADORA', texto: 'La **utricularia**, bajo el agua: bolsitas con puerta que aspiran en un instante. **¡Shup!**', icono: 'fluent-emoji:water-wave', color: 'turquesa'},
        {en: 'colombia', tipo: 'pildora', texto: 'En Colombia también hay droseras y utricularias', color: 'amarillo'},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'muestro', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'centimetros', expresion: 'feliz', pose: 'celebra'}], {expresion: 'preocupado', pose: 'quieto'})],
      globos: [{quien: 'mateo', texto: 'Uf, entonces es más chiquita que mi mano.', en: 'centimetros', hasta: 'energia'}],
      bloques: [
        {en: 0, tipo: 'sello', texto: 'ESO SOLO PASA EN LAS PELÍCULAS'},
        {en: 'centimetros', tipo: 'cifra', valor: '2 a 4 cm', texto: 'mide la trampa de una Venus atrapamoscas', icono: 'fluent-emoji:straight-ruler'},
        {en: 'energia', tipo: 'tarjeta', titulo: 'NO LA TOQUES', texto: 'Cada cierre le cuesta **mucha energía**; si se cierra sin comida, se debilita.', icono: 'fluent-emoji:battery', color: 'naranja'},
        {en: 'otro', tipo: 'sello', texto: '✓ SÍ HACEN FOTOSÍNTESIS', bien: true},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'JUEGO · La trampa que cuenta', en: 0.2},
      elenco: [profe9([{en: 'planta', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'cierra', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: 'Un toque… dos toques… ¡te atrapé!', en: 'cierra', hasta: 'olvida'}],
      bloques: [
        {en: 0, tipo: 'piezas', columnas: 2, items: [
          {texto: 'La PLANTA: manos abiertas, ojos cerrados', desde: 'planta', icono: 'fluent-emoji:open-hands'},
          {texto: 'El INSECTO: toca la palma', desde: 'insecto', icono: 'fluent-emoji:fly'},
        ]},
        {en: 'cuenta', tipo: 'operacion', pasos: [{expr: '1 toque → espera', desde: 'cuenta'}, {expr: '2 toques en < 30 s → ¡cierra!', desde: 'otra'}, {expr: '> 30 s → vuelve a cero', desde: 'olvida'}]},
      ],
    },
    '09': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Trampas de mentiras', en: 0.2},
      elenco: [profe9([{en: 'jarra', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'comparar', izq: {titulo: 'PEGAJOSA', icono: 'fluent-emoji:roll-of-paper', color: 'verde', items: [{texto: 'cinta con el lado que pega **arriba**', desde: 'cinta'}, {texto: 'las bolitas se quedan', desde: 'bolitas'}]}, der: {titulo: 'JARRA', icono: 'fluent-emoji:cup-with-straw', color: 'turquesa', desde: 'jarra', items: [{texto: 'embudo de papel **liso**', desde: 'embudo'}, {texto: 'los granitos no suben', desde: 'granitos'}]}},
        {en: 'esperan', tipo: 'pildora', texto: 'No persiguen: esperan con inteligencia', color: 'amarillo'},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Noviembre de 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'NEPENTHES MEGASTOMA', texto: 'Una planta jarra **nueva** en Palawan (Filipinas): «boca grande».', icono: 'fluent-emoji:world-map', color: 'verde', fuente: 'Phytotaxa, noviembre de 2025'},
        {en: 'confundian', tipo: 'figura', icono: 'fluent-emoji:magnifying-glass-tilted-left', texto: 'Desde 2013 la confundían con otra', tamano: 230},
        {en: 'cincuenta', tipo: 'cifra', valor: '< 50', texto: 'plantas adultas conocidas: en peligro crítico', icono: 'fluent-emoji:warning'},
        {en: 'bosques', tipo: 'pildora', texto: 'Cuidar los bosques y humedales es cuidarlas', color: 'verde'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Charles Darwin', sub: 'Inglaterra, 1875', pelo: 'calvo', colorPelo: '#E8E8E8', barba: 'larga', ropa: 'levita', colorRopa: '#2E2A26', accesorio: 'lupa'},
      anio: '1875',
      sub: 'Darwin y sus plantas glotonas',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¿Les daba de comer huevo?', en: 'huevo', hasta: 'vidrio'}],
      bloques: [
        {en: 'maravillosas', tipo: 'tarjeta', titulo: 'DARWIN DIJO…', texto: 'que la Venus atrapamoscas era una de las plantas **más maravillosas** del mundo.', icono: 'fluent-emoji:seedling', color: 'verde'},
        {en: 'huevo', tipo: 'comparar', titulo: 'Su experimento con droseras', izq: {titulo: 'HUEVO Y CARNE', icono: 'fluent-emoji:egg', color: 'verde', items: [{texto: 'la hoja se dobla y digiere ✓', desde: 'digerian'}]}, der: {titulo: 'VIDRIO Y PIEDRA', icono: 'fluent-emoji:rock', color: 'rojo', desde: 'vidrio', items: [{texto: 'casi no reacciona ✗', desde: 'digerian'}]}},
        {en: 'distinguir', tipo: 'titulo', lineas: [{texto: '¡Sabían distinguir', color: 'blanco', tamano: 90}, {texto: 'la COMIDA!', tamano: 140}]},
      ],
    }),
    '12': reto9({
      pregunta: '¿Cuántas veces hay que tocar los pelitos para que la trampa se cierre?',
      opciones: ['1 vez', '2 veces, rápido', '10 veces'],
      correcta: 1,
      en: 'cuantas',
      respuesta: 'respuesta',
      explica: 'Dos toques en menos de unos 30 segundos.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'respuesta', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Una vez! Es muy rápida.', en: 'mateo', hasta: 'opinas'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'PREGUNTA EXTRA', texto: '¿Por qué no se cierra con 1 toque? Para no gastar energía con la **lluvia**.', icono: 'fluent-emoji:droplet', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['Viven en suelos pobres: los insectos dan nutrientes', 'Cuatro trampas: cepo, jarra, pegajosa y de succión', 'Hacen fotosíntesis y no son peligrosas para ti'],
      siguiente: '¿Cómo puede existir un triángulo imposible?',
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
      gancho: [{en: 0, tipo: 'foto', src: 'img:venus-atrapamoscas', titulo: 'Esta planta sabe contar'}],
      idea: [
        {en: 0, tipo: 'operacion', pasos: [{expr: 'Toque 1: alerta', desde: 'alerta'}, {expr: 'Toque 2 (< 30 s): ¡ZAS!', desde: 'otro'}]},
        {en: 'lluvia', tipo: 'figura', icono: 'fluent-emoji:droplet', texto: 'Así no la engaña la lluvia', tamano: 300},
        {en: 'cinco', tipo: 'cifra', valor: '5 toques', texto: '→ empieza a digerir', icono: 'fluent-emoji:test-tube'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'foto', src: 'img:nepenthes', titulo: '¿Solo come insectos?'}],
      idea: [
        {en: 0, tipo: 'sello', texto: '¡NO! HACE FOTOSÍNTESIS'},
        {en: 'pantanos', tipo: 'figura', icono: 'fluent-emoji:water-wave', texto: 'Vive donde la tierra es pobre', tamano: 300},
        {en: 'vitamina', tipo: 'figura', icono: 'fluent-emoji:pill', texto: 'El insecto: una vitamina extra', tamano: 300},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'PLANTAS', tamano: 140}, {texto: 'CARNÍVORAS', color: 'blanco', tamano: 120}, {texto: '¿cómo atrapan insectos?', color: 'cian', tamano: 56}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:fly'},
    insignia: 'PARA NIÑOS',
  },
};
