import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/luciernagas-bioluminiscencia/manifest.json';
import m1 from '../../../public/los-atemporales/luciernagas-bioluminiscencia/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/luciernagas-bioluminiscencia/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo producen luz las luciérnagas y otros animales sin electricidad? · primaria 4.º–6.º. */
const MATERIA = 'Ciencias · 4.º a 6.º';

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'luciernagas-bioluminiscencia',
  id: 'Atemporales-Luciernagas',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'noche',
      elenco: [nino9('mateo', 'der', [{en: 'fabrican', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'pensando', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¿Dónde tienen la pila?', en: 'linterna', hasta: 'pila#2'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:sparkles', texto: 'Lucecitas en la hierba', tamano: 300},
        {en: 'luciernagas', tipo: 'foto', src: 'img:luciernaga', titulo: 'Una luciérnaga'},
        {en: 'fabrican', tipo: 'titulo', lineas: [{texto: 'Fabrican su', color: 'blanco', tamano: 110}, {texto: 'PROPIA LUZ', tamano: 160}]},
      ],
    },
    '02': presentacion9({
      l1: '¿Cómo brillan',
      l2: 'las LUCIÉRNAGAS?',
      materia: MATERIA,
      nino: 'sofi',
      globo: {texto: '¿Y su luz quema?', en: 'quema', hasta: 'hoy'},
      tamano2: 120,
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un RETO de luz viva', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe9([{en: 'superpoderes', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'analogia', titulo: 'BIOLUMINISCENCIA', items: [
          {texto: 'BIO', es: 'vida', icono2: 'fluent-emoji:seedling', icono: 'fluent-emoji:dna', desde: 'bio'},
          {texto: 'LUMINISCENCIA', es: 'producir luz', icono2: 'fluent-emoji:light-bulb', icono: 'fluent-emoji:sparkles', desde: 'luminiscencia'},
        ]},
        {en: 'hongos', tipo: 'foto', src: 'img:hongos-luminosos', titulo: 'Hongos que brillan en el bosque'},
        {en: 'superpoderes', tipo: 'piezas', columnas: 3, items: [
          {texto: 'Medusas', desde: 'medusas', icono: 'fluent-emoji:jellyfish'},
          {texto: 'Calamares', desde: 'calamares', icono: 'fluent-emoji:squid'},
          {texto: 'Peces del fondo', desde: 'peces', icono: 'fluent-emoji:fish'},
        ]},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe9([{en: 'chef', pose: 'senala'}, {en: 'receta#2', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'REACCIÓN QUÍMICA', texto: 'Sustancias que **se juntan** y se **transforman** en otras.', icono: 'fluent-emoji:test-tube', color: 'violeta'},
        {en: 'luciferina', tipo: 'lista', titulo: 'LA RECETA DE LA LUZ', items: [
          {texto: '**Luciferina**', desde: 'luciferina', icono: 'fluent-emoji:test-tube'},
          {texto: '**Oxígeno** del aire', desde: 'oxigeno', icono: 'fluent-emoji:wind-face'},
          {texto: 'Un poquito de **energía**', desde: 'energia', icono: 'fluent-emoji:high-voltage'},
          {texto: 'El chef: **luciferasa**', desde: 'luciferasa', icono: 'fluent-emoji:cook'},
        ]},
        {en: 'receta#2', tipo: 'figura', icono: 'fluent-emoji:sparkles', texto: '¡Luz!', tamano: 300},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe9([{en: 'mano', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'fria', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Quema?', color: 'blanco', tamano: 130}, {texto: '¡LUZ FRÍA!', tamano: 170}]},
        {en: 'antiguos', tipo: 'comparar', izq: {titulo: 'BOMBILLO ANTIGUO', icono: 'fluent-emoji:fire', color: 'rojo', items: [{texto: 'casi todo es **calor**', desde: 'calor'}]}, der: {titulo: 'LUCIÉRNAGA', icono: 'fluent-emoji:sparkles', color: 'verde', desde: 'luciernaga', items: [{texto: 'casi **no se calienta**', desde: 'aprovecha'}]}},
        {en: 'mano', tipo: 'tarjeta', titulo: 'SI SE POSA EN TU MANO', texto: 'Mírala tranquilo… y luego **déjala ir**.', icono: 'fluent-emoji:open-hands', color: 'turquesa'},
      ],
    },
    '06': {
      fondo: 'noche',
      elenco: [profe9([{en: 'rape', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjetas', titulo: '¿Para qué brillar?', items: [
          {titulo: 'Hablar', texto: 'destellos en clave', icono: 'fluent-emoji:speech-balloon', desde: 'hablar'},
          {titulo: 'Cazar', texto: 'la «caña» del rape', icono: 'fluent-emoji:fishing-pole', desde: 'rape'},
          {titulo: 'Escapar', texto: 'nubes brillantes', icono: 'fluent-emoji:squid', desde: 'calamares'},
        ]},
        {en: 'larvas', tipo: 'tarjeta', titulo: 'ADVERTIR', texto: 'Algunas larvas brillan para decir: **¡no me comas!**', icono: 'fluent-emoji:warning', color: 'naranja'},
      ],
    },
    '07': {
      fondo: 'noche',
      elenco: [profe9([{en: 'salida', pose: 'senala'}, {en: 'genial', expresion: 'feliz', pose: 'celebra'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}, {en: 'genial', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Seguro tiene una pila chiquitica!', en: 'buscaba', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'sello', texto: 'NO TIENE PILA NI ELECTRICIDAD'},
        {en: 'quimica', tipo: 'comparar', izq: {titulo: 'BOMBILLO', icono: 'fluent-emoji:light-bulb', color: 'amarillo', items: [{texto: 'luz **eléctrica**', desde: 'electrica'}]}, der: {titulo: 'LUCIÉRNAGA', icono: 'fluent-emoji:sparkles', color: 'verde', desde: 'quimica', items: [{texto: 'luz **química**', desde: 'quimica'}]}},
        {en: 'oxigeno', tipo: 'tarjeta', titulo: 'ASÍ HACE SUS DESTELLOS', texto: 'Deja entrar **oxígeno**: se prende. Lo corta: se apaga.', icono: 'fluent-emoji:wind-face', color: 'turquesa'},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Luz química', en: 0.2},
      elenco: [profe9([{en: 'nunca', expresion: 'preocupado', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'tibia#2', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
      globos: [{quien: 'sofi', texto: '¡La del agua tibia brilla más!', en: 'tibia#2', hasta: 'nunca'}],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'DOS BARRITAS LUMINOSAS', texto: 'No están vivas, pero usan una **reacción química** parecida.', icono: 'fluent-emoji:magic-wand', color: 'violeta'},
        {en: 'tibia', tipo: 'comparar', izq: {titulo: 'AGUA TIBIA', icono: 'fluent-emoji:hot-beverage', color: 'naranja', items: [{texto: 'brilla **más**', desde: 'tibia#2'}]}, der: {titulo: 'AGUA CON HIELO', icono: 'fluent-emoji:ice', color: 'turquesa', desde: 'hielo', items: [{texto: 'brilla **menos**', desde: 'tibia#2'}]}},
        {en: 'nunca', tipo: 'tarjeta', titulo: '¡CUIDADO!', texto: '**Nunca** abras ni muerdas una barrita.', icono: 'fluent-emoji:warning', color: 'rojo'},
      ],
    },
    '09': {
      fondo: 'noche',
      elenco: [profe9([{en: 'fondo', pose: 'senala'}, {en: 'normal', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:olas-brillantes', titulo: 'Olas que brillan de azul', pie: 'millones de seres diminutos: el plancton'},
        {en: 'fondo', tipo: 'cifra', valor: '3 de cada 4', texto: 'animales del mar profundo producen su propia luz', icono: 'fluent-emoji:jellyfish'},
        {en: 'normal', tipo: 'titulo', lineas: [{texto: 'Allá abajo,', color: 'blanco', tamano: 100}, {texto: 'brillar es NORMAL', tamano: 130}]},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Octubre de 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'CIUDAD DE MÉXICO', texto: 'Una **nueva especie** de luciérnaga en el Bosque de **Chapultepec**.', icono: 'fluent-emoji:sparkles', color: 'verde'},
        {en: 'nombre', tipo: 'figura', icono: 'fluent-emoji:envelope-with-arrow', texto: '¡La gente propuso su nombre!', tamano: 240},
        {en: 'diecisiete', tipo: 'barras', titulo: 'Especies de luciérnagas', items: [{texto: 'Ciudad de México', valor: 17, color: 'turquesa'}, {texto: 'Todo México', valor: 300, color: 'verde'}]},
        {en: 'apaga', tipo: 'tarjeta', titulo: 'TÚ PUEDES AYUDAR', texto: '**Apaga** las luces del patio y **nunca** las encierres en un frasco.', icono: 'fluent-emoji:light-bulb', color: 'naranja'},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'Raphaël Dubois', sub: 'Francia, 1885', pelo: 'corto', colorPelo: '#3A2A1E', barba: 'bigote', ropa: 'bata', accesorio: 'lupa'},
      anio: '1885',
      sub: 'El cocuyo y el científico',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¡Un cocuyo, como los de mi abuela!', en: 'reconoce', hasta: 'experimento'}],
      bloques: [
        {en: 'cocuyo', tipo: 'figura', icono: 'fluent-emoji:beetle', texto: 'El cocuyo', sub: 'dos lucecitas en la espalda', tamano: 240},
        {en: 'jugos', tipo: 'comparar', izq: {titulo: 'JUGO HERVIDO', icono: 'fluent-emoji:fire', color: 'rojo', items: [{texto: 'no brilla', desde: 'separado'}]}, der: {titulo: 'JUGO FRÍO', icono: 'fluent-emoji:ice', color: 'turquesa', desde: 'frio', items: [{texto: 'dejó de brillar', desde: 'separado'}]}},
        {en: 'mezclarlos', tipo: 'titulo', lineas: [{texto: 'Al mezclarlos:', color: 'blanco', tamano: 100}, {texto: '¡BRILLAN!', tamano: 170}]},
        {en: 'nombre', tipo: 'pildora', texto: 'Él inventó los nombres: luciferina y luciferasa', color: 'amarillo'},
      ],
    }),
    '12': reto9({
      pregunta: '¿Para qué usan las luciérnagas su luz?',
      opciones: ['Para ver en la oscuridad', 'Para comunicarse y encontrar pareja', 'Para calentarse'],
      correcta: 1,
      en: 'usan',
      respuesta: 'respuesta',
      explica: 'Sus destellos son mensajes en clave.',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'respuesta', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Para ver de noche, como una linterna!', en: 'mateo', hasta: 'piensas'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'PREGUNTA EXTRA', texto: '¿La luz de la luciérnaga es eléctrica o química? **¡Química!**', icono: 'fluent-emoji:test-tube', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['Bioluminiscencia = luz de los seres vivos', 'Luciferina + oxígeno + luciferasa = luz fría', 'Sirve para hablar, cazar, escapar y advertir'],
      siguiente: '¿Qué puedes construir con solo 7 piezas?',
      ninos: true,
      recuerda: 'recuerda#2',
      elenco: [
        {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda#2', pose: 'saluda'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda#2', pose: 'saluda'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda#2', pose: 'saluda'}]},
      ],
    }),
  },
  shorts: [],
  verticales: [
    vertical9({
      id: 'short-1',
      manifest: m1 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '¿Dónde está', color: 'blanco', tamano: 130}, {texto: 'la PILA?', tamano: 190}]}],
      idea: [
        {en: 0, tipo: 'sello', texto: '¡NO TIENEN PILAS!'},
        {en: 'luciferina', tipo: 'lista', items: [
          {texto: 'Luciferina', desde: 'luciferina', icono: 'fluent-emoji:test-tube'},
          {texto: '+ oxígeno', desde: 'oxigeno', icono: 'fluent-emoji:wind-face'},
          {texto: '+ luciferasa = ✨', desde: 'luciferasa', icono: 'fluent-emoji:sparkles'},
        ]},
        {en: 'fria', tipo: 'figura', icono: 'fluent-emoji:ice', texto: 'Luz FRÍA', tamano: 320},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'foto', src: 'img:olas-brillantes', titulo: 'Donde no llega el Sol…'}],
      idea: [
        {en: 0, tipo: 'cifra', valor: '3 de cada 4', texto: 'animales del mar profundo brillan', icono: 'fluent-emoji:jellyfish'},
        {en: 'rape', tipo: 'figura', icono: 'fluent-emoji:fishing-pole', texto: 'El rape: una «caña» de luz', tamano: 300},
        {en: 'calamares', tipo: 'figura', icono: 'fluent-emoji:squid', texto: 'Calamares: nubes brillantes', tamano: 300},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: 'LUZ SIN', tamano: 130}, {texto: 'ELECTRICIDAD', color: 'blanco', tamano: 110}, {texto: 'el secreto de las luciérnagas', color: 'cian', tamano: 52}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:sparkles'},
    insignia: 'PARA NIÑOS',
  },
};
