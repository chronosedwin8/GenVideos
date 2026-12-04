import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/velocidad-de-la-luz/manifest.json';
import {cierre, elencoMision, portal, presentacion, profe, quiz, resumen} from './ayudas';

/* ¿Cuál es la velocidad de la luz y cómo nos afecta? · niños 4.º–6.º · cierre de «Medidas que mueven el mundo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'velocidad-de-la-luz',
  id: 'Atemporales-VelocidadDeLaLuz',
  ninos: true,
  materia: 'Ciencias · 4.º a 6.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'noche',
      elenco: [
        {quien: 'sofi', lugar: 'izq', expresion: 'sorpresa', pose: 'quieto', cambios: [{en: 'sofi#2', expresion: 'pensando', pose: 'senala'}, {en: 'hoy', expresion: 'feliz', pose: 'explica'}]},
        {quien: 'mateo', lugar: 'der2', expresion: 'sorpresa', pose: 'quieto', cambios: [{en: 'pregunta', expresion: 'pensando', pose: 'piensa'}]},
        {quien: 'tempo', lugar: 'der', expresion: 'sorpresa', pose: 'quieto', cambios: [{en: 'hoy', expresion: 'feliz', pose: 'celebra'}]},
      ],
      globos: [
        {quien: 'mateo', texto: '¿Por qué el trueno llega tarde?', en: 'pregunta', hasta: 'sofi#2'},
        {quien: 'sofi', texto: '¿Y si el rayo es el que llega temprano?', en: 'sofi#2', hasta: 'razon'},
      ],
      bloques: [
        {en: 0, tipo: 'foto', src: 'img:rayo-tormenta', titulo: 'Noche de tormenta'},
        {en: 'uno', tipo: 'operacion', pasos: [{expr: '1 … 2 … 3 … 4 …', desde: 'uno'}]},
        {en: 'trueno', tipo: 'figura', icono: 'fluent-emoji:cloud-with-lightning-and-rain', texto: '¡PUM!', tamano: 300},
        {en: 'hoy', tipo: 'titulo', lineas: [{texto: 'La VELOCIDAD', tamano: 140}, {texto: 'de la LUZ', color: 'blanco', tamano: 130}]},
      ],
    },
    '02': presentacion({
      l1: 'La VELOCIDAD',
      l2: 'de la LUZ',
      materia: 'Ciencias · 4.º a 6.º',
      extra: [{en: 'agarrense', tipo: 'titulo', lineas: [{texto: '¡Agárrense', color: 'blanco', tamano: 120}, {texto: 'FUERTE!', tamano: 170}]}],
    }),
    '03': {
      fondo: 'noche',
      elenco: [profe([{en: 'redondeamos', pose: 'senala'}, {en: 'nada', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '299 792 458 m/s', texto: 'la velocidad de la luz (en el vacío)', fuente: 'BIPM', icono: 'fluent-emoji:high-voltage'},
        {en: 'redondeamos', tipo: 'cifra', valor: '≈ 300 000 km/s', texto: 'para recordarlo fácil', icono: 'fluent-emoji:light-bulb'},
        {en: 'solo', tipo: 'figura', icono: 'fluent-emoji:globe-showing-americas', texto: '7 vueltas y media a la Tierra', sub: '¡en 1 segundo!', tamano: 300},
        {en: 'nada', tipo: 'titulo', lineas: [{texto: 'NADA es más rápido', tamano: 120}, {texto: 'que la luz', color: 'blanco', tamano: 110}]},
      ],
    },
    '04': {
      fondo: 'noche',
      elenco: [profe([{en: 'luz', pose: 'senala'}, {en: 'millon', expresion: 'sorpresa', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Rayo y trueno:', color: 'blanco', tamano: 110}, {texto: 'AL MISMO TIEMPO', tamano: 130}]},
        {
          en: 'luz',
          tipo: 'comparar',
          izq: {titulo: 'LUZ', icono: 'fluent-emoji:high-voltage', color: 'amarillo', items: [{texto: '≈ **300 000 km/s**', desde: 'instante'}]},
          der: {titulo: 'SONIDO', icono: 'fluent-emoji:speaker-high-volume', color: 'turquesa', desde: 'sonido#2', items: [{texto: '≈ **343 m/s**', desde: 'cuarenta'}]},
        },
        {en: 'millon', tipo: 'cifra', valor: 'Casi 1 millón de veces', texto: 'más rápida la luz que el sonido', icono: 'fluent-emoji:rocket'},
      ],
    },
    '05': {
      fondo: 'noche',
      elenco: [profe([{en: 'cuenta', pose: 'senala'}, {en: 'barranquilla', expresion: 'feliz', pose: 'explica'}]), {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'dos', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'sofi', texto: '¡Está a dos kilómetros!', en: 'dos', hasta: 'barranquilla'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿El trueno se produce', color: 'blanco', tamano: 90}, {texto: 'DESPUÉS?', tamano: 150}]},
        {en: 'juntos', tipo: 'sello', texto: '¡OCURREN JUNTOS!', bien: true, capa: true, hasta: 'cuenta'},
        {en: 'cuenta', tipo: 'operacion', titulo: '¿A qué distancia está la tormenta?', pasos: [{expr: 'segundos ÷ 3 ≈ km', desde: 'divide'}, {expr: '6 s ÷ 3 = 2 km', desde: 'seis'}]},
        {en: 'barranquilla', tipo: 'tarjeta', titulo: 'SEGURIDAD', texto: 'Si oyes el trueno: **bajo techo**, lejos de árboles y del agua.', icono: 'fluent-emoji:house', color: 'rojo'},
      ],
    },
    '06': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 1 · Rømer y Júpiter', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'astronomo', pose: 'explica'}, {en: 'descubrio', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'siglos'}],
      bloques: [
        portal(1, 'Rømer y las lunas de Júpiter', '1676'),
        {en: 'astronomo', tipo: 'foto', src: 'img:jupiter', titulo: 'Júpiter y su luna Ío', ajuste: 'contain'},
        {en: 'tarde', tipo: 'tarjeta', titulo: 'ÍO APARECÍA TARDE', texto: 'Cuando la Tierra estaba **más lejos** de Júpiter, la luz tardaba más.', icono: 'fluent-emoji:telescope', color: 'violeta'},
        {en: 'descubrio', tipo: 'titulo', lineas: [{texto: 'La luz NO es instantánea:', color: 'blanco', tamano: 80}, {texto: 'TIENE VELOCIDAD', tamano: 130}]},
      ],
    },
    '07': {
      fondo: 'noche',
      etiqueta: {texto: 'MISIÓN 2 · Mirar el pasado', en: 'mision'},
      elenco: elencoMision('sofi', [{en: 'luna', pose: 'explica'}, {en: 'nunca', expresion: 'preocupado', pose: 'senala'}]),
      bloques: [
        portal(2, 'Mirar el pasado'),
        {
          en: 'luna',
          tipo: 'lista',
          titulo: '¿CUÁNTO TARDA LA LUZ?',
          items: [
            {texto: 'Desde la **Luna**: ≈ 1,3 s', desde: 'luna', icono: 'fluent-emoji:full-moon'},
            {texto: 'Desde el **Sol**: ≈ 8 min 20 s', desde: 'sol', icono: 'fluent-emoji:sun'},
            {texto: 'Estrella más cercana: **más de 4 años**', desde: 'estrella', icono: 'fluent-emoji:glowing-star'},
          ],
        },
        {en: 'mirar#2', tipo: 'foto', src: 'img:atardecer-sol', titulo: 'Fotos viejas del universo'},
        {en: 'nunca', tipo: 'tarjeta', titulo: '¡CUIDADO!', texto: 'Nunca mires el Sol **directamente**: te daña los ojos.', icono: 'fluent-emoji:warning', color: 'rojo'},
      ],
    },
    '08': {
      fondo: 'noche',
      elenco: [profe([{en: 'distancia', pose: 'senala'}, {en: 'familia', expresion: 'feliz', pose: 'celebra'}]), {quien: 'mateo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'si', expresion: 'sorpresa', pose: 'quieto'}, {en: 'familia', expresion: 'feliz', pose: 'celebra'}]}],
      globos: [{quien: 'mateo', texto: '¿Un año mide distancias?', en: 'mateo', hasta: 'si'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'EL AÑO LUZ', tamano: 170}]},
        {en: 'distancia', tipo: 'cifra', valor: '≈ 9,46 billones de km', texto: 'recorre la luz en un año', icono: 'fluent-emoji:straight-ruler'},
        {en: 'proxima', tipo: 'figura', icono: 'fluent-emoji:glowing-star', texto: 'Próxima Centauri', sub: '≈ 4,2 años luz', tamano: 280},
        {en: 'familia', tipo: 'titulo', lineas: [{texto: 'La familia del metro', color: 'blanco', tamano: 90}, {texto: 'EN EL ESPACIO', tamano: 140}]},
      ],
    },
    '09': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · Hablar con la Luna', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'radio', pose: 'explica'}, {en: 'detras', expresion: 'sorpresa', pose: 'senala'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: Artemis II, abril de 2026.', en: 'tempo', hasta: 'artemis'}],
      bloques: [
        portal(3, 'Hablar con la Luna', '2026'),
        {en: 'artemis', tipo: 'foto', src: 'img:cohete-sls', titulo: 'Artemis II · abril de 2026', pie: '4 astronautas alrededor de la Luna'},
        {en: 'radio', tipo: 'cifra', valor: '≈ 1,3 s', texto: 'tardaba cada mensaje en llegar', fuente: 'NASA', icono: 'fluent-emoji:satellite-antenna'},
        {en: 'detras', tipo: 'foto', src: 'img:superficie-luna', titulo: 'Detrás de la Luna', pie: 'La Luna tapaba las señales'},
      ],
    },
    '10': {
      fondo: 'claro',
      elenco: [profe([{en: 'fibra', pose: 'senala'}, {en: 'oceano', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: '¿Cómo te afecta', color: 'blanco', tamano: 100}, {texto: 'A TI?', tamano: 170}]},
        {en: 'fibra', tipo: 'foto', src: 'img:fibra-optica', titulo: 'Fibra óptica', pie: 'Hilos de vidrio con pulsos de luz', ajuste: 'contain'},
        {en: 'despacio', tipo: 'cifra', valor: '≈ 200 000 km/s', texto: 'va la luz dentro del vidrio', icono: 'fluent-emoji:light-bulb'},
        {en: 'oceano', tipo: 'figura', icono: 'fluent-emoji:water-wave', texto: 'Cruza el océano en una fracción de segundo', tamano: 260},
      ],
    },
    '11': {
      fondo: 'claro',
      elenco: [profe([{en: 'celular#2', pose: 'senala'}, {en: 'millonesima', expresion: 'sorpresa', pose: 'explica'}])],
      bloques: [
        {en: 0, tipo: 'figura', icono: 'fluent-emoji:satellite', texto: 'Los satélites del GPS', tamano: 280},
        {en: 'celular#2', tipo: 'figura', icono: 'fluent-emoji:mobile-phone', texto: 'Mide cuánto tardó cada señal', tamano: 280},
        {
          en: 'igual',
          tipo: 'operacion',
          pasos: [
            {expr: 'distancia = velocidad × tiempo', desde: 'igual'},
            {expr: '0,000001 s × 300 000 km/s = 0,3 km', desde: 'millonesima', nota: '¡300 m de error!'},
          ],
        },
      ],
    },
    '12': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'hoy', pose: 'senala'}, {en: 'cierra', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'metro-barra', texto: '¿Recuerdas el metro?', tamano: 340},
        {en: 'hoy', tipo: 'operacion', pasos: [{expr: '1 m = lo que recorre la luz en 1/299792458 s', desde: 'fraccion'}]},
        {en: 'exacto', tipo: 'cifra', valor: '299 792 458 m/s', texto: 'un número EXACTO que nadie puede cambiar', icono: 'fluent-emoji:locked'},
        {
          en: 'cierra',
          tipo: 'piezas',
          titulo: 'NUESTRA SERIE',
          columnas: 5,
          items: [
            {icono: 'fluent-emoji:straight-ruler', texto: 'Unidades', desde: 'cierra'},
            {dibujo: 'metro-barra', texto: 'Metro', desde: 'cierra+0.3'},
            {dibujo: 'gran-k', texto: 'Kilogramo', desde: 'cierra+0.6'},
            {dibujo: 'balanza', texto: 'Libra', desde: 'cierra+0.9'},
            {icono: 'fluent-emoji:high-voltage', texto: 'Luz', desde: 'rapida'},
          ],
        },
      ],
    },
    '13': {
      fondo: 'noche',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'acerca', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'feliz', pose: 'explica'},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: científico de tormentas.', en: 0.2, hasta: 'cuenta'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}, {texto: 'Científico de tormentas', color: 'blanco', tamano: 80}], sub: 'Siempre bajo techo y con un adulto'},
        {en: 'cuenta', tipo: 'operacion', pasos: [{expr: '3 s → 1 km', desde: 'tres#2'}, {expr: '9 s → 3 km', desde: 'nueve'}, {expr: '15 s → 5 km', desde: 'quince'}]},
        {en: 'acerca', tipo: 'titulo', lineas: [{texto: '¿Se ACERCA', tamano: 130}, {texto: 'o se ALEJA?', color: 'blanco', tamano: 120}]},
      ],
    },
    '14': quiz([
      {en: 'pregunta', pregunta: 'La velocidad de la luz es de unos…', opciones: ['300 000 km por segundo', '300 km por hora'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: 'La luz del Sol tarda en llegar a la Tierra…', opciones: ['Unos 8 minutos', '1 segundo'], correcta: 0, respuesta: 'segundo#3+0.4'},
      {en: 'pregunta#3', pregunta: 'Si cuentas 6 s entre el rayo y el trueno, la tormenta está a…', opciones: ['Unos 2 km', 'Unos 20 km'], correcta: 0, respuesta: 'veinte+0.8'},
    ]),
    '15': resumen(['Luz ≈ **300 000 km/s**: lo más rápido del universo', 'Ver el cielo es **ver el pasado**', '**Internet, GPS y el metro** dependen de ella']),
    '16': {
      ...cierre({
        inicio: {en: 0, tipo: 'figura', icono: 'fluent-emoji:glowing-star', texto: 'Esa luz salió hace muchos años', tamano: 300},
        siguiente: '¡Nuevas series muy pronto!',
        proximo: 'gracias',
        dos: true,
      }),
      fondo: 'noche',
    },
  },
  shorts: [
    {id: 'short-1', escena: '04', gancho: [{texto: '¿Por qué el trueno'}, {texto: 'llega TARDE?', color: 'blanco'}, {texto: '⚡', color: 'cian'}]},
    {id: 'short-2', escena: '07', desde: 'luz', gancho: [{texto: 'Ves el Sol'}, {texto: 'como era hace', color: 'blanco'}, {texto: '8 minutos ☀️', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: 'VELOCIDAD', tamano: 140}, {texto: 'DE LA LUZ', color: 'blanco', tamano: 120}, {texto: '¿cómo nos afecta?', color: 'cian', tamano: 64}],
    personaje: 'tempo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {icono: 'fluent-emoji:high-voltage'},
    insignia: 'PARA NIÑOS',
  },
};
