import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/sumar-fracciones-homogeneas/manifest.json';
import {cierre, elencoMision, fr, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* Cómo sumar fracciones homogéneas · niños 3.º–4.º · serie «Fracciones sin miedo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'sumar-fracciones-homogeneas',
  id: 'Atemporales-SumarHomogeneas',
  ninos: true,
  materia: 'Matemáticas · 3.º y 4.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'mateo', lugar: 'izq', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'menos', expresion: 'sorpresa', pose: 'quieto'}]},
        {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'quieto', cambios: [{en: 'menos', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'hoy', expresion: 'feliz', pose: 'explica'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¡Nos comimos 5/16!', en: 'dijo', hasta: 'menos'},
        {quien: 'tempo', texto: 'Error 404: pizza no encontrada.', en: 'menos', hasta: 'hoy'},
      ],
      bloques: [
        {en: 0, tipo: 'fracciones', titulo: 'La pizza de la fiesta', items: [{forma: 'circulo', partes: 8, grupos: [{n: 2, color: 'turquesa', desde: 'sofi'}, {n: 3, color: 'naranja', desde: 'tres'}], etiqueta: '2/8 + 3/8 = ?'}]},
        {en: 'dijo', tipo: 'operacion', titulo: 'La cuenta de Mateo', pasos: [{expr: '2/8 + 3/8 = 5/16', desde: 'cinco', color: 'rojo'}]},
        {en: 'algo', tipo: 'sello', texto: '¡ALGO SALIÓ MAL!'},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'Sumar fracciones', color: 'blanco', tamano: 100}, {texto: 'HOMOGÉNEAS', tamano: 150}], sub: '¡Sin equivocarte nunca!'},
      ],
    },
    '02': presentacion({
      l1: 'Sumar fracciones',
      l2: 'HOMOGÉNEAS',
      materia: 'Matemáticas · 3.º y 4.º',
      extra: [
        {en: 'anterior', tipo: 'fracciones', titulo: 'Ya sabemos dibujarlas', items: [fr('barra', 4, 3, '3/4'), fr('circulo', 4, 3, '3/4', {op: '·'})]},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'Hoy las vamos a', color: 'blanco', tamano: 90}, {texto: 'SUMAR', tamano: 170}]},
      ],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'octavos', pose: 'senala'}, {en: 'solo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'HOMOGÉNEAS', tamano: 150}, {texto: '= mismo denominador', color: 'blanco', tamano: 90}]},
        {
          en: 'octavos',
          tipo: 'operacion',
          pasos: [
            {expr: '2/8 y 3/8', desde: 'octavos', nota: '✓ homogéneas'},
            {expr: '1/5 y 4/5', desde: 'quinto', nota: '✓ homogéneas'},
            {expr: '1/2 y 1/3', desde: 'medio', nota: '✗ heterogéneas (próximo video)'},
          ],
        },
        {en: 'solo', tipo: 'titulo', lineas: [{texto: 'Hoy, solo', color: 'blanco', tamano: 100}, {texto: 'HOMOGÉNEAS', tamano: 150}]},
      ],
    },
    '04': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 1 · Juntar pedazos', en: 'mision'},
      elenco: elencoMision('sofi', [{en: 'volvamos', pose: 'explica'}, {en: 'entonces', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'volvamos'}],
      bloques: [
        portal(1, 'Juntar pedazos'),
        {en: 'volvamos', tipo: 'foto', src: 'img:pizza-entera', titulo: 'Ocho pedazos iguales', pie: 'Cada pedazo = 1/8'},
        {
          en: 'sofi',
          tipo: 'fracciones',
          items: [{forma: 'circulo', partes: 8, grupos: [{n: 2, color: 'turquesa', desde: 'pintamos'}, {n: 3, color: 'naranja', desde: 'pintamos#2'}], etiqueta: '2/8 + 3/8'}],
          nota: {texto: 'Uno, dos, tres, cuatro, ¡cinco!', desde: 'cuenta'},
        },
        {en: 'entonces', tipo: 'operacion', pasos: [{expr: '2/8 + 3/8 = 5/8', desde: 'entonces', nota: 'siguen siendo octavos'}]},
      ],
    },
    '05': {
      fondo: 'claro',
      elenco: [profe([{en: 'dos', pose: 'senala'}, {en: 'porque', expresion: 'pensando', pose: 'piensa'}, {en: 'tamano', expresion: 'feliz', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'tarjeta', titulo: 'LA REGLA DE ORO', texto: 'Sumo los **numeradores** · el **denominador** se queda igual', icono: 'fluent-emoji:trophy', color: 'naranja'},
        {
          en: 'dos',
          tipo: 'operacion',
          pasos: [
            {expr: '2 + 3 = 5', desde: 'dos', nota: 'arriba: se suma'},
            {expr: '8 → 8', desde: 'ocho', nota: 'abajo: se queda'},
            {expr: '2/8 + 3/8 = 5/8', desde: 'cinco#2'},
          ],
        },
        {en: 'porque', tipo: 'tarjeta', titulo: 'EL DENOMINADOR', texto: 'Dice el **tamaño** de los pedazos. ¡Al juntarlos, la pizza no se corta de nuevo!', icono: 'fluent-emoji:pizza', color: 'turquesa'},
      ],
    },
    '06': {
      fondo: 'aula',
      elenco: [
        profe([{en: 'mira', pose: 'senala'}, {en: 'salon', expresion: 'feliz', pose: 'explica'}, {en: 'apellido', pose: 'celebra'}]),
        {quien: 'mateo', lugar: 'der', expresion: 'preocupado', pose: 'explica', cambios: [{en: 'mira', expresion: 'sorpresa', pose: 'quieto'}, {en: 'apellido', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'mateo', texto: '¡Pensé que se sumaba todo!', en: 'sumo', hasta: 'mira'}],
      bloques: [
        {en: 0, tipo: 'operacion', titulo: 'El error de Mateo', pasos: [{expr: '2/8 + 3/8 = 5/16', color: 'rojo', nota: '✗ sumó abajo'}]},
        {en: 'mira', tipo: 'fracciones', titulo: '5/16 es MENOS que 5/8', items: [fr('circulo', 16, 5, '5/16'), fr('circulo', 8, 5, '5/8', {op: '<'})]},
        {
          en: 'salon',
          tipo: 'tarjetas',
          items: [
            {titulo: '2 MANZANAS + 3 MANZANAS', texto: '= **5 manzanas**', icono: 'fluent-emoji:red-apple', color: 'rojo', desde: 'manzanas'},
            {titulo: '2 OCTAVOS + 3 OCTAVOS', texto: '= **5 octavos**', icono: 'fluent-emoji:pizza', color: 'naranja', desde: 'pasa'},
          ],
        },
        {en: 'apellido', tipo: 'titulo', lineas: [{texto: 'El denominador es', color: 'blanco', tamano: 90}, {texto: 'EL APELLIDO', tamano: 150}], sub: 'No se suma, se repite'},
      ],
    },
    '07': {
      fondo: 'claro',
      elenco: [profe([{en: 'otro', pose: 'senala'}, {en: 'primero', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'fracciones', titulo: 'Con bloques', items: [{forma: 'barra', partes: 5, grupos: [{n: 1, color: 'verde', desde: 'pinto'}, {n: 2, color: 'violeta', desde: 'pinto#2'}], etiqueta: '1/5 + 2/5 = 3/5'}]},
        {en: 'otro', tipo: 'fracciones', items: [{forma: 'barra', partes: 6, grupos: [{n: 1, color: 'turquesa'}, {n: 4, color: 'naranja', desde: 'cuatro'}], etiqueta: '1/6 + 4/6 = 5/6'}]},
        {
          en: 'primero',
          tipo: 'lista',
          titulo: 'PASO A PASO',
          numerada: true,
          items: [
            {texto: '¿Denominadores **iguales**?', desde: 'primero'},
            {texto: 'Suma los de **arriba**', desde: 'suma'},
          ],
        },
      ],
    },
    '08': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · ¡Se llenó!', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'sumemos', pose: 'explica'}, {en: 'mixto', expresion: 'feliz', pose: 'celebra'}]),
      bloques: [
        portal(2, '¡Se llenó!'),
        {en: 'sumemos', tipo: 'operacion', pasos: [{expr: '3/4 + 2/4 = 5/4', desde: 'cinco'}]},
        {
          en: 'circulo',
          tipo: 'fracciones',
          items: [{forma: 'circulo', partes: 4, figuras: 2, grupos: [{n: 3, color: 'amarillo', desde: 'llenamos'}, {n: 2, color: 'naranja', desde: 'llenamos+0.6'}], etiqueta: '5/4 = 1 1/4'}],
          nota: {texto: 'Un círculo lleno y sobra 1/4', desde: 'sobra'},
        },
        {en: 'mixto', tipo: 'tarjeta', titulo: 'NÚMERO MIXTO', texto: 'Un entero y un cuarto: **1 1/4**. ¡Tiene su propio video en la serie!', icono: 'fluent-emoji:package', color: 'violeta'},
      ],
    },
    '09': {
      fondo: 'aula',
      elenco: [profe([{en: 'mira', pose: 'senala'}, {en: 'simplificando', expresion: 'feliz', pose: 'celebra'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'mitad', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: '¡Es la mitad!', en: 'mitad', hasta: 'equivalentes'}],
      bloques: [
        {en: 0, tipo: 'fracciones', items: [{forma: 'circulo', partes: 8, grupos: [{n: 2}, {n: 2, color: 'turquesa', desde: 'dos#2'}], etiqueta: '2/8 + 2/8 = 4/8'}]},
        {en: 'mira', tipo: 'fracciones', titulo: 'Ocupan el mismo espacio', items: [fr('circulo', 8, 4, '4/8'), fr('circulo', 2, 1, '1/2', {op: '='})]},
        {en: 'equivalentes', tipo: 'tarjeta', titulo: 'FRACCIONES EQUIVALENTES', texto: 'Valen lo mismo: **4/8 = 1/2**', icono: 'fluent-emoji:balance-scale', color: 'turquesa'},
        {en: 'simplificando', tipo: 'titulo', lineas: [{texto: 'SIMPLIFICAR', tamano: 150}, {texto: 'misma cantidad, números más pequeños', color: 'blanco', tamano: 64}]},
      ],
    },
    '10': {
      fondo: 'claro',
      elenco: [profe([{en: 'puedes', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'fracciones',
          titulo: '¿Y tres fracciones?',
          items: [{forma: 'barra', partes: 10, grupos: [{n: 1, color: 'amarillo', desde: 'decimo'}, {n: 3, color: 'turquesa', desde: 'tres#2'}, {n: 2, color: 'naranja', desde: 'dos'}], etiqueta: '1/10 + 3/10 + 2/10 = 6/10'}],
        },
        {en: 'puedes', tipo: 'titulo', lineas: [{texto: '¡Todas las que quieras!', tamano: 110}, {texto: 'con el MISMO denominador', color: 'blanco', tamano: 80}]},
      ],
    },
    '11': preguntaTempo({
      texto: 'Pregunta: ¿cuánta torta queda?',
      pausa: 'piensalo',
      antes: [{en: 0, tipo: 'fracciones', titulo: 'La torta de cumpleaños', items: [{forma: 'circulo', partes: 6, grupos: [{n: 1, color: 'turquesa', desde: 'tempo#2'}, {n: 2, color: 'amarillo', desde: 'sofi'}, {n: 2, color: 'naranja', desde: 'mateo'}]}]}],
      pasos: [
        {expr: '1/6 + 2/6 + 2/6 = 5/6', desde: 'listo', nota: 'se comieron'},
        {expr: '6/6 − 5/6 = 1/6', desde: 'completa', nota: 'quedó una porción'},
      ],
    }),
    '12': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · Artemis II', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'artemis', pose: 'explica'}, {en: 'completa', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: abril de 2026.', en: 'tempo', hasta: 'artemis'}],
      bloques: [
        portal(3, 'Artemis II', '2026'),
        {en: 'artemis', tipo: 'foto', src: 'img:cohete-sls', titulo: 'Artemis II · abril de 2026', pie: '4 astronautas alrededor de la Luna'},
        {en: 'primera', tipo: 'cifra', valor: 'Más de 50 años', texto: 'sin que seres humanos viajaran hasta la Luna', fuente: 'NASA', icono: 'fluent-emoji:full-moon'},
        {en: 'tres#2', tipo: 'fracciones', titulo: 'La tripulación', items: [{forma: 'barra', partes: 4, grupos: [{n: 3, color: 'turquesa', desde: 'tres#2'}, {n: 1, color: 'rojo', desde: 'canada'}], etiqueta: '3/4 NASA · 1/4 Canadá'}]},
        {en: 'tres#4', tipo: 'operacion', pasos: [{expr: '3/4 + 1/4 = 4/4', desde: 'tres#4'}, {expr: '4/4 = 1', desde: 'completa', nota: '¡toda la tripulación!'}]},
      ],
    },
    '13': {
      fondo: 'claro',
      elenco: [profe([{en: 'tengo', pose: 'senala'}, {en: 'sumar', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'BONUS:', color: 'blanco', tamano: 110}, {texto: 'RESTAR', tamano: 160}], sub: '¡Igual de fácil!'},
        {en: 'tengo', tipo: 'fracciones', titulo: 'Me como 2/7 de la chocolatina', items: [{forma: 'barra', partes: 7, grupos: [{n: 3, color: 'amarillo'}, {n: 2, color: 'rojo', desde: 'como'}], etiqueta: '5/7 − 2/7 = 3/7'}]},
        {en: 'sumar', tipo: 'tarjeta', titulo: 'SUMAR O RESTAR', texto: 'Lo de **arriba** cambia, lo de **abajo** se queda.', icono: 'fluent-emoji:up-down-arrow', color: 'violeta'},
      ],
    },
    '14': {
      fondo: 'cuarto',
      elenco: [profe([{en: 'reloj', pose: 'senala'}, {en: 'faciles', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:tazas-medidoras', titulo: 'En la cocina', pie: '1/4 + 2/4 = 3/4 de taza'},
        {en: 'reloj', tipo: 'fracciones', titulo: 'En el reloj', items: [{forma: 'circulo', partes: 4, grupos: [{n: 1}, {n: 1, color: 'turquesa', desde: 'otro'}], etiqueta: '1/4 + 1/4 = 2/4 = 1/2'}], nota: {texto: '¡Media hora!', desde: 'media'}},
        {en: 'botella', tipo: 'figura', icono: 'fluent-emoji:cup-with-straw', texto: 'Llenar una botella por partes', tamano: 280},
        {en: 'faciles', tipo: 'titulo', lineas: [{texto: '¡Las más fáciles', tamano: 120}, {texto: 'de sumar!', color: 'blanco', tamano: 110}]},
      ],
    },
    '15': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'listo', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'listo', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: dibuja y suma.', en: 0.2, hasta: 'primera'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}]},
        {en: 'primera', tipo: 'operacion', pasos: [{expr: '2/6 + 3/6 = ?', desde: 'primera'}, {expr: '4/9 + 4/9 = ?', desde: 'segunda'}]},
        {
          en: 'listo',
          tipo: 'fracciones',
          items: [
            {forma: 'barra', partes: 6, grupos: [{n: 2}, {n: 3, color: 'turquesa'}], etiqueta: '5/6'},
            {forma: 'barra', partes: 9, grupos: [{n: 4}, {n: 4, color: 'turquesa'}], etiqueta: '8/9', desde: 'segunda#2', op: '·'},
          ],
        },
      ],
    },
    '16': quiz([
      {en: 'pregunta', pregunta: '2/8 + 3/8 = ?', opciones: ['5/16', '5/8'], correcta: 1, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4', explica: '¡Esta vez Mateo acertó!'},
      {en: 'pregunta#2', pregunta: 'Las fracciones homogéneas tienen igual…', opciones: ['Numerador', 'Denominador'], correcta: 1, respuesta: 'denominador+0.4'},
      {en: 'pregunta#3', pregunta: '3/4 + 2/4 = ?', opciones: ['5/4', '5/8'], correcta: 0, respuesta: 'octavos#4+0.4', explica: '5/4 = un entero y un cuarto'},
    ]),
    '17': resumen(['Homogéneas = **mismo denominador**', 'Sumo **arriba**; abajo se queda (el apellido)', 'Si pasa de 1 → **número mixto**; si se puede, simplifica'], ['uno', 'dos', 'tres#2']),
    '18': cierre({
      inicio: {en: 0, tipo: 'operacion', titulo: 'La cuenta corregida', pasos: [{expr: '2/8 + 3/8 = 5/8', nota: '✓'}]},
      siguiente: 'Cómo sumar fracciones heterogéneas',
      nino: 'mateo',
    }),
  },
  shorts: [
    {id: 'short-1', escena: '06', gancho: [{texto: '¿2/8 + 3/8 = 5/16?'}, {texto: 'El error MÁS común', color: 'blanco'}, {texto: 'con fracciones 🍕', color: 'cian'}]},
    {id: 'short-2', escena: '12', desde: 'tempo', gancho: [{texto: '4 astronautas'}, {texto: 'y una fracción', color: 'blanco'}, {texto: 'Artemis II 🚀', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'SUMAR', color: 'blanco', tamano: 110}, {texto: 'FRACCIONES', tamano: 140}, {texto: 'homogéneas · ¡fácil!', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'feliz',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:pizza'},
    insignia: 'PARA NIÑOS',
  },
};
