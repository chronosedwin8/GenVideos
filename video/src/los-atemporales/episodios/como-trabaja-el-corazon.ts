import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/como-trabaja-el-corazon/manifest.json';
import m1 from '../../../public/los-atemporales/como-trabaja-el-corazon/short-1/manifest.json';
import m2 from '../../../public/los-atemporales/como-trabaja-el-corazon/short-2/manifest.json';
import {cierre9, historia9, nino9, presentacion9, profe9, reto9, tempo9, vertical9} from './ayudas9';

/* ¿Cómo trabaja tu corazón para llevar sangre a todo el cuerpo? · primaria 4.º–6.º · sale el 13 de febrero. */
const MATERIA = 'Ciencias · 4.º a 6.º';

export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'como-trabaja-el-corazon',
  id: 'Atemporales-Corazon',
  ninos: true,
  materia: MATERIA,
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [nino9('sofi', 'izq', [{en: 'hoy', expresion: 'feliz', pose: 'celebra'}], {expresion: 'sorpresa', pose: 'explica'}), nino9('mateo', 'der', [{en: 'duda', expresion: 'pensando', pose: 'piensa'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¿El corazón tiene forma de corazón?', en: 'duda', hasta: 'hoy'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:anatomical-heart', texto: 'Pum-pum, pum-pum', tamano: 320},
        {en: 'cien', tipo: 'cifra', valor: '≈ 100 000', texto: 'latidos HOY', icono: 'fluent-emoji:beating-heart'},
        {en: 'tarjeta', tipo: 'figura', icono: 'fluent-emoji:red-heart', texto: '¿Así es por dentro?', tamano: 280},
      ],
    },
    '02': presentacion9({
      l1: '¿Cómo trabaja',
      l2: 'tu CORAZÓN?',
      materia: MATERIA,
      nino: 'sofi',
      globo: {texto: '¿Cómo llega la sangre a los pies?', en: 'pregunta', hasta: 'viajar'},
      extra: [{en: 'reto', tipo: 'pildora', texto: 'Al final: un RETO con números', color: 'amarillo', capa: true}],
    }),
    '03': {
      fondo: 'aula',
      elenco: [profe9([{en: 'puno', pose: 'celebra'}, {en: 'pecho', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'mateo', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'quieto'})],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:raised-fist', texto: 'Del tamaño de tu puño', tamano: 280},
        {en: 'musculo', tipo: 'tarjeta', titulo: 'UN MÚSCULO ESPECIAL', texto: 'Trabaja **solo**, sin que tú se lo pidas.', icono: 'fluent-emoji:flexed-biceps', color: 'rojo'},
        {en: 'pecho', tipo: 'figura', icono: 'fluent-emoji:anatomical-heart', texto: 'En el centro del pecho', sub: 'un poco inclinado a la izquierda', tamano: 260},
        {en: 'simbolo', tipo: 'comparar', izq: {titulo: 'SÍMBOLO', icono: 'fluent-emoji:red-heart', color: 'rojo', items: [{texto: 'el de las tarjetas', desde: 'simbolo'}]}, der: {titulo: 'DE VERDAD', icono: 'fluent-emoji:anatomical-heart', color: 'turquesa', desde: 'pera', items: [{texto: 'como una **pera** o un puño', desde: 'pera'}]}},
      ],
    },
    '04': {
      fondo: 'aula',
      elenco: [profe9([{en: 'puertas', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'diagrama', titulo: 'Una casa con 4 cuartos', elementos: [
          {e: 'poli', cerrado: true, puntos: [[250, 60], [750, 60], [750, 560], [250, 560]], color: 'blanco', grosor: 6},
          {e: 'linea', de: [500, 60], a: [500, 560], color: 'blanco', grosor: 6, desde: 'pared'},
          {e: 'linea', de: [250, 240], a: [750, 240], color: 'blanco', desde: 'arriba'},
          {e: 'texto', en: [375, 160], texto: 'aurícula', desde: 'auriculas'},
          {e: 'texto', en: [625, 160], texto: 'aurícula', desde: 'auriculas'},
          {e: 'texto', en: [375, 420], texto: 'ventrículo', tam: 36, desde: 'ventriculos'},
          {e: 'texto', en: [625, 420], texto: 'ventrículo', tam: 36, desde: 'ventriculos'},
          {e: 'poli', cerrado: true, relleno: true, puntos: [[260, 70], [490, 70], [490, 550], [260, 550]], color: 'cian', grosor: 1, desde: 'derecho'},
          {e: 'poli', cerrado: true, relleno: true, puntos: [[510, 70], [740, 70], [740, 550], [510, 550]], color: 'rojo', grosor: 1, desde: 'izquierdo'},
          {e: 'texto', en: [375, 600], texto: 'sin oxígeno', color: 'cian', desde: 'derecho'},
          {e: 'texto', en: [625, 600], texto: 'con oxígeno', color: 'rojo', desde: 'izquierdo'},
          {e: 'linea', de: [320, 240], a: [430, 240], color: 'amarillo', grosor: 10, desde: 'valvulas'},
          {e: 'linea', de: [570, 240], a: [680, 240], color: 'amarillo', grosor: 10, desde: 'valvulas'},
        ]},
        {en: 'sonido', tipo: 'titulo', lineas: [{texto: 'El pum-pum =', color: 'blanco', tamano: 100}, {texto: 'las válvulas', tamano: 130}, {texto: 'al cerrarse', color: 'blanco', tamano: 80}]},
      ],
    },
    '05': {
      fondo: 'aula',
      elenco: [profe9([{en: 'camioncitos', pose: 'senala'}, {en: 'millones', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'comparar', titulo: 'Dos rutas de bus', izq: {titulo: 'RUTA CORTA', icono: 'fluent-emoji:lungs', color: 'turquesa', items: [{texto: 'corazón → **pulmones** → corazón', desde: 'corta'}, {texto: 'recoge **oxígeno**', desde: 'recoge'}]}, der: {titulo: 'RUTA LARGA', icono: 'fluent-emoji:person-walking', color: 'rojo', desde: 'larga', items: [{texto: 'corazón → **todo el cuerpo**', desde: 'larga'}, {texto: 'hasta los pies', desde: 'pies'}]}},
        {en: 'camioncitos', tipo: 'foto', src: 'img:globulos-rojos', titulo: 'Glóbulos rojos', pie: 'los camioncitos que reparten oxígeno'},
        {en: 'carreteras', tipo: 'lista', titulo: 'LAS CARRETERAS', items: [
          {texto: '**Arterias**: salen del corazón', desde: 'arterias', icono: 'fluent-emoji:up-right-arrow'},
          {texto: '**Venas**: regresan', desde: 'venas', icono: 'fluent-emoji:left-arrow'},
          {texto: '**Capilares**: más finos que un pelo', desde: 'capilares', icono: 'fluent-emoji:thread'},
        ]},
        {en: 'cien', tipo: 'cifra', valor: '≈ 100 000 km', texto: 'medirían todos los vasos en fila: ¡más de 2 vueltas a la Tierra!', icono: 'fluent-emoji:globe-showing-americas'},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [profe9([{en: 'clases', pose: 'senala'}]), nino9('mateo', 'der', [{en: 'casi', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Mis venas tienen sangre azul!', en: 'mira', hasta: 'casi'}],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:hand-with-fingers-splayed', texto: '¿Sangre azul?', tamano: 280},
        {en: 'casi', tipo: 'sello', texto: '¡LA SANGRE NO ES AZUL!', capa: true, hasta: 'clases'},
        {en: 'clases', tipo: 'tarjeta', titulo: 'EL AZUL DEL LIBRO', texto: 'Es un **código de colores**, como los cables de una casa.', icono: 'fluent-emoji:books', color: 'turquesa'},
        {en: 'brillante', tipo: 'comparar', izq: {titulo: 'CON OXÍGENO', icono: 'fluent-emoji:drop-of-blood', color: 'rojo', items: [{texto: 'rojo **brillante**', desde: 'brillante'}]}, der: {titulo: 'SIN OXÍGENO', icono: 'fluent-emoji:drop-of-blood', color: 'violeta', desde: 'oscura', items: [{texto: 'rojo **oscuro**', desde: 'oscura'}]}},
      ],
    },
    '07': {
      fondo: 'claro',
      etiqueta: {texto: 'EXPERIMENTO · Mide tu pulso', en: 0.2},
      elenco: [profe9([{en: 'escucharlo', pose: 'senala'}]), nino9('sofi', 'der', [{en: 'pum', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'explica'})],
      globos: [{quien: 'sofi', texto: '¡Lo escucho! ¡Pum-pum!', en: 'pum', hasta: 'adulto'}],
      bloques: [
        {en: 0, tipo: 'piezas', titulo: 'TU PULSO', columnas: 3, items: [
          {texto: '2 dedos en la muñeca', desde: 'dedos', icono: 'fluent-emoji:hand-with-fingers-splayed'},
          {texto: 'Cuenta 15 segundos', desde: 'quince', icono: 'fluent-emoji:stopwatch'},
          {texto: 'Multiplica × 4', desde: 'multiplica', icono: 'fluent-emoji:abacus'},
        ]},
        {en: 'veintidos', tipo: 'operacion', pasos: [{expr: '22 × 4 = 88 por minuto', desde: 'veintidos'}]},
        {en: 'escucharlo', tipo: 'foto', src: 'img:estetoscopio', titulo: 'Estetoscopios antiguos', pie: 'puedes hacer uno con un embudo y una manguera'},
      ],
    },
    '08': {
      fondo: 'claro',
      elenco: [profe9([{en: 'corres', pose: 'senala'}, {en: 'minuto#3', expresion: 'sorpresa', pose: 'celebra'}]), nino9('sofi', 'der', [{en: 'salta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'feliz', pose: 'quieto'})],
      bloques: [
        {en: 0, tipo: 'barras', titulo: 'Tu pulso (ejemplo)', sufijo: ' /min', items: [{texto: 'En reposo', valor: 88, color: 'turquesa'}, {texto: 'Después de saltar', valor: 130, color: 'rojo', desde: 'rapido'}]},
        {en: 'musculos', tipo: 'tarjeta', titulo: '¿POR QUÉ ACELERA?', texto: 'Los músculos piden **más oxígeno**: los camioncitos reparten más rápido.', icono: 'fluent-emoji:person-running', color: 'rojo'},
        {en: 'increible', tipo: 'cifra', valor: '≈ 1 minuto', texto: 'tarda la sangre en dar la vuelta completa al cuerpo', icono: 'fluent-emoji:stopwatch'},
      ],
    },
    '09': {
      fondo: 'noche',
      etiqueta: {texto: 'CASO ACTUAL · 2025', en: 0.2},
      elenco: [tempo9('izq', [{en: 'asi', pose: 'senala'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Un corazón', color: 'blanco', tamano: 110}, {texto: 'de TITANIO', tamano: 150}]},
        {en: 'australia', tipo: 'tarjeta', titulo: 'AUSTRALIA · BIVACOR', texto: 'Corazón artificial con un **disco que gira flotando** entre imanes.', icono: 'fluent-emoji:magnet', color: 'turquesa'},
        {en: 'ciento', tipo: 'cifra', valor: '105 días', texto: 'vivió con el corazón de metal… ¡y salió del hospital!', icono: 'fluent-emoji:house'},
        {en: 'marzo#2', tipo: 'pildora', texto: 'Marzo de 2025: recibió un corazón donado', color: 'verde'},
      ],
    },
    '10': historia9({
      invitado: {nombre: 'William Harvey', sub: 'Inglaterra, 1628', pelo: 'largo', colorPelo: '#3B2A1E', barba: 'corta', ropa: 'levita', colorRopa: '#2E2A3A', accesorio: 'libro'},
      anio: '1628',
      sub: 'El médico que siguió a la sangre',
      nino: 'sofi',
      globos: [{quien: 'sofi', texto: '¿Cómo lo descubrió?', en: 'sofi', hasta: 'observando'}],
      bloques: [
        {en: 'creia', tipo: 'tarjeta', titulo: 'ANTES SE CREÍA…', texto: 'La sangre se **fabricaba** en el hígado y el cuerpo la **gastaba**.', icono: 'fluent-emoji:thinking-face', color: 'naranja'},
        {en: 'cuenta', tipo: 'figura', icono: 'fluent-emoji:abacus', texto: 'Harvey hizo una cuenta', sub: '¡salía demasiada sangre en una hora!', tamano: 240},
        {en: 'vueltas', tipo: 'diagrama', titulo: '¡La sangre da vueltas!', elementos: [
          {e: 'circulo', c: [500, 300], r: 200, color: 'rojo', grosor: 8},
          {e: 'linea', de: [690, 250], a: [700, 310], flecha: true, color: 'rojo', grosor: 8},
          {e: 'linea', de: [310, 350], a: [300, 290], flecha: true, color: 'rojo', grosor: 8},
          {e: 'icono', en: [500, 300], icono: 'fluent-emoji:anatomical-heart', tam: 140},
        ]},
      ],
    }),
    '11': reto9({
      pregunta: 'Si tu corazón late 80 veces por minuto, ¿cuántas veces late en una hora?',
      opciones: ['140', '4800', '800'],
      correcta: 1,
      en: 'ochenta',
      respuesta: 'respuesta',
      explica: '80 × 60 = 4800',
      elenco: [profe9([{en: 'respuesta', expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'}), nino9('mateo', 'der', [{en: 'cuidado', expresion: 'sorpresa', pose: 'quieto'}], {expresion: 'feliz', pose: 'senala'})],
      globos: [{quien: 'mateo', texto: '¡Ochenta más sesenta!', en: 'mateo', hasta: 'cuidado'}],
      despues: [{en: 'extra', tipo: 'tarjeta', titulo: 'RETO EXTRA', texto: '¿Cuántas veces late en **un día**? Pista: un día tiene **24 horas**.', icono: 'fluent-emoji:notebook', color: 'violeta'}],
    }),
    '12': cierre9({
      ideas: ['El corazón es un músculo con 4 cuartos y válvulas', 'La sangre hace 2 viajes: pulmones y cuerpo', 'Lleva oxígeno y nutrientes a todo el cuerpo'],
      siguiente: '¿Cómo un grano de arroz se convierte en millones?',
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
      gancho: [{en: 0, tipo: 'cifra', valor: '100 000', texto: 'latidos HOY', icono: 'fluent-emoji:beating-heart'}],
      idea: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:raised-fist', texto: 'Del tamaño de tu puño', tamano: 300},
        {en: 'cuartos', tipo: 'figura', icono: 'fluent-emoji:house', texto: '4 cuartos + válvulas', tamano: 300},
        {en: 'pulmones', tipo: 'figura', icono: 'fluent-emoji:lungs', texto: 'Pulmones → todo el cuerpo', tamano: 300},
        {en: 'minuto', tipo: 'cifra', valor: '1 minuto', texto: 'la vuelta completa de tu sangre', icono: 'fluent-emoji:stopwatch'},
      ],
    }),
    vertical9({
      id: 'short-2',
      manifest: m2 as Manifest,
      gancho: [{en: 0, tipo: 'titulo', lineas: [{texto: '¿Sangre', color: 'blanco', tamano: 140}, {texto: 'AZUL?', tamano: 220}]}],
      idea: [
        {en: 0, tipo: 'sello', texto: '¡NO! Toda es roja'},
        {en: 'brillante', tipo: 'comparar', izq: {titulo: 'CON O₂', icono: 'fluent-emoji:drop-of-blood', color: 'rojo', items: [{texto: 'rojo brillante', desde: 'brillante'}]}, der: {titulo: 'SIN O₂', icono: 'fluent-emoji:drop-of-blood', color: 'violeta', desde: 'oscuro', items: [{texto: 'rojo oscuro', desde: 'oscuro'}]}},
        {en: 'libros', tipo: 'tarjeta', titulo: 'EN LOS LIBROS', texto: 'El azul es un **código de colores**.', icono: 'fluent-emoji:books', color: 'turquesa'},
      ],
    }),
  ],
  miniatura: {
    lineas: [{texto: '¿CÓMO TRABAJA', tamano: 96}, {texto: 'TU CORAZÓN?', color: 'blanco', tamano: 130}, {texto: '100 000 latidos al día', color: 'cian', tamano: 60}],
    personaje: 'sofi',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:anatomical-heart'},
    insignia: 'PARA NIÑOS',
  },
};
