import type {Manifest} from '../../comun/tipos';
import type {ElementoDiagrama, EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/grano-de-arroz-duplicar/manifest.json';
import m1 from '../../../public/los-atemporales/grano-de-arroz-duplicar/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/grano-de-arroz-duplicar/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo un solo grano de arroz puede convertirse en millones? · primaria 4.º–6.º. Cuentas verificadas con Python. */
const MATERIA = 'Matemáticas · 4.º a 6.º';

/** Llave de torneo 32 → 1 en el lienzo del diagrama. */
const llave = (): ElementoDiagrama[] => {
  const out: ElementoDiagrama[] = [];
  const rondas = [32, 16, 8, 4, 2, 1];
  rondas.forEach((n, i) => {
    const x = 90 + i * 165;
    out.push({e: 'texto', en: [x, 560], texto: String(n), tam: 52, color: i === 5 ? 'amarillo' : 'blanco', desde: ['treinta#2', 'dieciseis', 'ocho', 'cuatro', 'dos#2', 'campeon'][i]});
    if (i < 5) out.push({e: 'linea', de: [x + 40, 540], a: [x + 125, 540], flecha: true, color: 'cian', desde: ['dieciseis', 'ocho', 'cuatro', 'dos#2', 'campeon'][i]});
  });
  return out;
};

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'grano-de-arroz-duplicar',
  id: 'Atemporales-Arroz',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'claro',
      elenco: [nino9('mateo', 'der', [{en: 'montana', expresion: 'sorpresa', pose: 'senala'}], {expresion: 'feliz', pose: 'quieto'})],
      globos: [{quien: 'mateo', texto: '¿De un grano, una montaña?', en: 'montana', hasta: 'hoy'}],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:granos-arroz', titulo: 'Un grano de arroz'},
        {en: 'tablero', tipo: 'foto', src: 'img:tablero-ajedrez', titulo: '¡El doble en cada casilla!'},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'El poder de', color: 'blanco', tamano: 110}, {texto: 'DUPLICAR', tamano: 180}]},
      ],
    },
    '02': presentacion9({
      l1: 'El poder de',
      l2: 'DUPLICAR',
      materia: MATERIA,
      nino: 'sofi',
      globo: {texto: '¿Cuánto arroz necesitamos?', en: 'pregunta', hasta: 'mucho'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un RETO de duplicar', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'claro',
      elenco: [profe9([{en: 'magia', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'Duplicar = hacer el doble', pasos: [
          {expr: '3 + 3 = 6', desde: 'tres'},
          {expr: '3 × 2 = 6', desde: 'multiplicar'},
          {expr: '5 → 10 · 10 → 20', desde: 'cinco'},
        ]},
        {en: 'magia', tipo: 'titulo', lineas: [{texto: '¿Y si duplicas', color: 'blanco', tamano: 90}, {texto: 'MUCHAS veces?', tamano: 130}]},
        {en: 'exponencial', tipo: 'tarjeta', titulo: 'CRECIMIENTO EXPONENCIAL', texto: 'Cada paso es **el doble** del anterior.', icono: 'fluent-emoji:chart-increasing', color: 'naranja'},
      ],
    },
    '04': {
      fondo: 'claro',
      elenco: [profe9([{en: 'confies', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'facilisimo', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¡Esto es facilísimo!', en: 'facilisimo', hasta: 'razon'}],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'LA PRIMERA FILA', columnas: 4, items: [
          {texto: '1', sub: 'casilla 1', desde: 'grano', icono: 'fluent-emoji:cooked-rice'},
          {texto: '2', sub: 'casilla 2', desde: 'segunda', icono: 'fluent-emoji:cooked-rice'},
          {texto: '4', sub: 'casilla 3', desde: 'cuatro', icono: 'fluent-emoji:cooked-rice'},
          {texto: '8', sub: 'casilla 4', desde: 'ocho', icono: 'fluent-emoji:cooked-rice'},
          {texto: '16', sub: 'casilla 5', desde: 'dieciseis', icono: 'fluent-emoji:cooked-rice'},
          {texto: '32', sub: 'casilla 6', desde: 'treinta', icono: 'fluent-emoji:cooked-rice'},
          {texto: '64', sub: 'casilla 7', desde: 'sesenta', icono: 'fluent-emoji:cooked-rice'},
          {texto: '128', sub: 'casilla 8', desde: 'ciento', icono: 'fluent-emoji:cooked-rice'},
        ]},
        {en: 'cucharada', tipo: 'figura', icono: 'fluent-emoji:spoon', texto: 'Toda la fila: una cucharada', tamano: 240},
        {en: 'crees', tipo: 'titulo', lineas: [{texto: '¿En qué casilla', color: 'blanco', tamano: 90}, {texto: 'pasamos de MIL?', tamano: 120}]},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe9([{en: 'loco', expresion: 'sorpresa', pose: 'celebra'}]), nino9('mateo', 'der', [{en: 'millon', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'quieto'})],
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Granos por casilla', items: [{texto: 'Casilla 11: 1024', valor: 3, color: 'turquesa'}, {texto: 'Casilla 21: más de 1 millón', valor: 30, color: 'naranja', desde: 'veintiuno'}, {texto: 'Casilla 31: más de mil millones', valor: 100, color: 'rojo', desde: 'treinta'}]},
        {en: 'loco', tipo: 'titulo', lineas: [{texto: '¡Y no llegamos', color: 'blanco', tamano: 90}, {texto: 'ni a la MITAD!', tamano: 130}]},
        {en: 'enganoso', tipo: 'tarjeta', titulo: 'ENGAÑOSO', texto: 'Al principio parece **lento**… y de repente es **gigantesco**.', icono: 'fluent-emoji:chart-increasing', color: 'naranja'},
      ],
    },
    '06': {
      fondo: 'noche',
      elenco: [profe9([{en: 'curioso', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '9 223 372 036 854 775 808', texto: 'granos solo en la casilla 64', icono: 'fluent-emoji:cooked-rice'},
        {en: 'sumas', tipo: 'cifra', valor: '18 446 744 073 709 551 615', texto: 'granos en todo el tablero (¡20 cifras!)', icono: 'fluent-emoji:mountain'},
        {en: 'pesaras', tipo: 'tarjeta', titulo: '¿CUÁNTO PESARÍA?', texto: 'El mundo necesitaría **cientos de años** de cosechas para juntarlo.', icono: 'fluent-emoji:sheaf-of-rice', color: 'naranja'},
        {en: 'curioso', tipo: 'pildora', texto: 'La última casilla sola ≈ la MITAD de todo el tablero', color: 'amarillo'},
      ],
    },
    '07': {
      fondo: 'aula',
      elenco: [profe9([{en: 'clase', pose: 'senala'}, {en: 'diferencia', pose: 'explica'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Uno, dos, cuatro, seis, ocho!', en: 'escribio', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'operacion', pasos: [{expr: '1, 2, 4, 6, 8, 10…', desde: 'escribio', nota: '✗ eso es sumar 2', color: 'rojo'}]},
        {en: 'clase', tipo: 'tarjeta', titulo: 'DUPLICAR CON FICHAS', texto: 'Hacer **otra montañita igual** al lado: 4 → 8 → 16.', icono: 'fluent-emoji:coin', color: 'turquesa'},
        {en: 'diferencia', tipo: 'comparar', izq: {titulo: 'SUMAR 2', icono: 'fluent-emoji:person-walking', color: 'turquesa', items: [{texto: 'casilla 10: **18** granos', desde: 'dieciocho'}]}, der: {titulo: 'DUPLICAR', icono: 'fluent-emoji:rocket', color: 'rojo', desde: 'duplicando', items: [{texto: 'casilla 10: **512** granos', desde: 'quinientos'}]}},
      ],
    },
    '08': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · El cartón de huevos', en: 0.2},
      elenco: [profe9([{en: 'cuenta', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'quiero', expresion: 'preocupado', pose: 'piensa'}, {en: 'cocinarlo', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¡En el hueco ocho ya no quiero contar!', en: 'quiero', hasta: 'doce#2'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:egg', texto: 'Un cartón de 12 huecos + arroz', tamano: 260},
        {en: 'primer', tipo: 'operacion', titulo: 'Hueco por hueco', pasos: [{expr: '1 → 2 → 4 → 8 → 16…', desde: 'primer'}, {expr: 'Hueco 8: 128', desde: 'ciento'}]},
        {en: 'doce#2', tipo: 'cifra', valor: '2048', texto: 'granos en el hueco 12 · total del cartón: 4095', icono: 'fluent-emoji:cooked-rice'},
        {en: 'cocinarlo', tipo: 'pildora', texto: '¡Al terminar, a la olla! No lo desperdicies', color: 'verde'},
      ],
    },
    '09': {
      fondo: 'claro',
      elenco: [profe9([{en: 'jabon', pose: 'senala'}, {en: 'papel', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:bacterias', titulo: 'Bacteria E. coli', pie: 'en laboratorio puede dividirse cada 20 minutos'},
        {en: 'jabon', tipo: 'tarjeta', titulo: '¡LÁVATE LAS MANOS!', texto: 'Con **jabón**, para que no se multipliquen.', icono: 'fluent-emoji:soap', color: 'turquesa'},
        {en: 'cadenas', tipo: 'figura', icono: 'fluent-emoji:mobile-phone', texto: 'Cadenas de mensajes', sub: 'cada persona se lo manda a 2', tamano: 240},
        {en: 'papel', tipo: 'operacion', titulo: 'Dobla una hoja', pasos: [{expr: '1 → 2 → 4 → 8 capas', desde: 'dos'}, {expr: '¿Pasas de 7 dobleces?', desde: 'cuantas'}]},
      ],
    },
    '10': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · Mundial 2026', en: 0.2},
      elenco: [tempo9('izq', [{en: 'mateo', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'cada', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'mateo', texto: '¡Eso sí me lo sé!', en: 'encanta', hasta: 'cuarenta'}],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '48 selecciones', texto: 'Mundial 2026 · por primera vez, eliminación con 32 equipos', icono: 'fluent-emoji:soccer-ball'},
        {en: 'treinta#2', tipo: 'diagrama', titulo: 'Cada ronda deja la MITAD', elementos: llave()},
        {en: 'porque', tipo: 'operacion', pasos: [{expr: '32 = 2 × 2 × 2 × 2 × 2', desde: 'porque'}]},
      ],
    },
    '11': historia9({
      invitado: {nombre: 'El sabio del ajedrez', sub: 'una leyenda de la India', pelo: 'tocado', colorPelo: '#E8E0C8', barba: 'larga', colorRopa: '#C77A2E', ropa: 'tunica', piel: 'media'},
      anio: 'LEYENDA',
      sub: 'El rey y el sabio del ajedrez',
      nino: 'mateo',
      globos: [{quien: 'invitado', texto: 'Solo quiero un poco de arroz.', en: 'respondio', hasta: 'grano'}],
      bloques: [
        {en: 'rey', tipo: 'figura', icono: 'fluent-emoji:crown', texto: '«Pídeme lo que quieras»', tamano: 240},
        {en: 'grano', tipo: 'operacion', titulo: 'El pedido del sabio', pasos: [{expr: '1 → 2 → 4 → … → casilla 64', desde: 'grano'}]},
        {en: 'consejeros', tipo: 'tarjeta', titulo: 'LOS CONSEJEROS…', texto: 'No había arroz en **todo el reino**… ¡ni en todo el mundo!', icono: 'fluent-emoji:sheaf-of-rice', color: 'naranja'},
        {en: 'leyenda#3', tipo: 'pildora', texto: 'Es una leyenda, pero enseña algo verdadero', color: 'amarillo'},
      ],
    }),
    '12': reto9({
      pregunta: '¿Cuántos granos hay en la casilla 6?',
      opciones: ['12', '32', '64'],
      correcta: 1,
      en: 'cuantos',
      respuesta: 'respuesta',
      explica: '1, 2, 4, 8, 16, 32',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'cuidado', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Seis por dos, doce!', en: 'mateo', hasta: 'cuidado'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'RETO EXTRA', texto: '¿Cuántos granos hay en la **casilla 11**? Duplica paso a paso.', icono: 'fluent-emoji:notebook', color: 'violeta'}],
    }),
    '13': cierre9({
      ideas: ['Duplicar = multiplicar por 2', 'Crece lento al principio y gigante al final', 'Sumar 2 no es lo mismo que duplicar'],
      siguiente: '¿Cómo se forma un arcoíris?',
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
      gancho: [{en: 0, tipo: 'foto', src: 'img:granos-arroz', titulo: '1 grano…'}],
      idea: [
        {en: 0, tipo: 'operacion', titulo: 'El doble en cada casilla', pasos: [{expr: '1 → 2 → 4 → 8', desde: 'uno'}]},
        {en: 'once', tipo: 'cifra', valor: '1024', texto: 'casilla 11', icono: 'fluent-emoji:cooked-rice'},
        {en: 'veintiuno', tipo: 'cifra', valor: '+ 1 000 000', texto: 'casilla 21', icono: 'fluent-emoji:sheaf-of-rice'},
        {en: 'ultima', tipo: 'cifra', valor: '+ 9 trillones', texto: 'casilla 64', icono: 'fluent-emoji:mountain'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '¿Por qué', color: 'blanco', tamano: 130}, {texto: '32?', tamano: 260}]}],
      idea: [
        {en: 0, tipo: 'operacion', pasos: [{expr: '2 × 2 × 2 × 2 × 2 = 32', desde: 'dos'}]},
        {en: 'mitad', tipo: 'diagrama', titulo: 'Cada ronda: la mitad', elementos: [32, 16, 8, 4, 2, 1].map((n, i) => ({e: 'texto', en: [500, 60 + i * 100], texto: i === 5 ? '1 🏆' : String(n), tam: 64, color: i === 5 ? 'amarillo' : 'blanco'}) as ElementoDiagrama)},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '1 GRANO', tamano: 140}, {texto: '→ MILLONES', color: 'blanco', tamano: 120}, {texto: 'el poder de duplicar', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:cooked-rice'},
    insignia: 'PARA NIÑOS',
  },
};
