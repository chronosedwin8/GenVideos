import type {Manifest} from '../../comun/tipos';
import type {EpisodioA} from '../motor-tipos';
import manifest from '../../../public/los-atemporales/que-es-el-kilogramo/manifest.json';
import {cierre, elencoMision, portal, preguntaTempo, presentacion, profe, quiz, resumen} from './ayudas';

/* ¿Qué es el kilogramo? · niños 3.º–5.º · serie «Medidas que mueven el mundo». */
export const episodio: EpisodioA = {
  canal: 'los-atemporales',
  slug: 'que-es-el-kilogramo',
  id: 'Atemporales-QueEsElKilogramo',
  ninos: true,
  materia: 'Ciencias y matemáticas · 3.º a 5.º',
  manifest: manifest as Manifest,
  escenas: {
    '01': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'hoy', pose: 'explica'}]},
        {quien: 'mateo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'mateo', expresion: 'feliz', pose: 'senala'}, {en: 'tu', expresion: 'pensando', pose: 'piensa'}]},
      ],
      globos: [
        {quien: 'tempo', texto: '¿Algodón o hierro?', en: 0.2, hasta: 'mateo'},
        {quien: 'mateo', texto: '¡El hierro, obvio!', en: 'mateo', hasta: 'tu'},
      ],
      bloques: [
        {
          en: 0,
          tipo: 'tarjetas',
          titulo: '¿Qué pesa más?',
          items: [
            {titulo: '1 kg DE ALGODÓN', texto: '¿?', icono: 'fluent-emoji:cloud', color: 'turquesa', desde: 'algodon'},
            {titulo: '1 kg DE HIERRO', texto: '¿?', icono: 'fluent-emoji:nut-and-bolt', color: 'naranja', desde: 'hierro'},
          ],
        },
        {en: 'tu', tipo: 'figura', icono: 'fluent-emoji:thinking-face', texto: '¿Tú qué crees?', tamano: 280},
        {en: 'hoy', tipo: 'figura', dibujo: 'gran-k', texto: 'El kilogramo', sub: 'y un cilindro muy famoso', tamano: 320},
      ],
    },
    '02': presentacion({
      l1: '¿Qué es',
      l2: 'el KILOGRAMO?',
      tamano2: 120,
      materia: 'Ciencias y matemáticas · 3.º a 5.º',
      extra: [{en: 'estrella', tipo: 'figura', icono: 'fluent-emoji:balance-scale', texto: 'Otra estrella del Sistema Internacional', tamano: 260}],
    }),
    '03': {
      fondo: 'pizarra',
      elenco: [profe([{en: 'simbolo', pose: 'senala'}, {en: 'clip', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'KILOGRAMO (kg)', tamano: 120}, {texto: 'unidad de MASA', color: 'blanco', tamano: 100}]},
        {en: 'materia', tipo: 'tarjeta', titulo: 'MASA', texto: 'La **cantidad de materia** que tiene un objeto.', icono: 'fluent-emoji:rock', color: 'turquesa'},
        {en: 'simbolo', tipo: 'operacion', titulo: 'Símbolo: kg (en minúscula)', pasos: [{expr: '1 kg = 1000 g', desde: 'mil', nota: 'kilo = mil'}]},
        {en: 'bolsa', tipo: 'figura', icono: 'fluent-emoji:cooked-rice', texto: 'Una bolsa de arroz ≈ 1 kg', tamano: 260},
        {en: 'clip', tipo: 'figura', icono: 'fluent-emoji:paperclip', texto: 'Un clip ≈ 1 g', tamano: 260},
      ],
    },
    '04': {
      fondo: 'aula',
      elenco: [profe([{en: 'misma', pose: 'senala'}, {en: 'sea', expresion: 'feliz', pose: 'celebra'}]), {quien: 'mateo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: 'misma', expresion: 'sorpresa', pose: 'quieto'}]}],
      globos: [{quien: 'mateo', texto: '¿Pesan igual?', en: 'misma', hasta: 'cambia'}],
      bloques: [
        {en: 0, tipo: 'figura', dibujo: 'balanza', texto: 'El acertijo', tamano: 320},
        {en: 'misma', tipo: 'sello', texto: '¡LA MISMA MASA!', bien: true, capa: true, hasta: 'cambia'},
        {
          en: 'cambia',
          tipo: 'tarjetas',
          items: [
            {titulo: 'ALGODÓN', texto: 'Liviano para su tamaño: **una montaña**', icono: 'fluent-emoji:cloud', color: 'turquesa', desde: 'algodon#2'},
            {titulo: 'HIERRO', texto: 'Compacto: **un bloquecito**', icono: 'fluent-emoji:nut-and-bolt', color: 'naranja', desde: 'hierro#2'},
          ],
        },
        {en: 'sea', tipo: 'titulo', lineas: [{texto: 'Un kilo es', color: 'blanco', tamano: 110}, {texto: 'UN KILO', tamano: 170}]},
      ],
    },
    '05': {
      fondo: 'aula',
      elenco: [profe([{en: 'acertijo', expresion: 'feliz', pose: 'explica'}, {en: 'equivocarse', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'comparar',
          titulo: 'Mateo confundió dos ideas',
          izq: {titulo: 'MISMO TAMAÑO', icono: 'fluent-emoji:package', color: 'naranja', items: [{texto: 'El hierro tiene **más masa**', desde: 'caja'}]},
          der: {titulo: 'MISMA MASA (1 kg)', icono: 'fluent-emoji:balance-scale', color: 'turquesa', desde: 'pregunta', items: [{texto: 'El algodón ocupa **más espacio**', desde: 'kilo'}]},
        },
        {en: 'acertijo', tipo: 'foto', src: 'img:balanza-cocina', titulo: 'En mi salón, con una balanza de verdad'},
        {en: 'equivocarse', tipo: 'titulo', lineas: [{texto: 'Equivocarse también', color: 'blanco', tamano: 100}, {texto: 'ES APRENDER', tamano: 150}]},
      ],
    },
    '06': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 1 · El kilo de agua', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'conectadas', pose: 'explica'}, {en: 'botella', expresion: 'feliz', pose: 'celebra'}]),
      globos: [{quien: 'tempo', texto: '¡Portal del tiempo, activado!', en: 'tempo', hasta: 'cientificos'}],
      bloques: [
        portal(1, 'El kilo de agua', '1795'),
        {en: 'conectadas', tipo: 'titulo', lineas: [{texto: 'Medidas', color: 'blanco', tamano: 110}, {texto: 'CONECTADAS', tamano: 160}]},
        {
          en: 'gramo',
          tipo: 'operacion',
          pasos: [
            {expr: '1 cm³ de agua ≈ 1 g', desde: 'gramo'},
            {expr: '1 L de agua (cubo de 10 cm) ≈ 1 kg', desde: 'litro'},
          ],
        },
        {en: 'botella', tipo: 'figura', icono: 'fluent-emoji:droplet', texto: '1 litro de agua ≈ 1 kg', tamano: 280},
      ],
    },
    '07': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 2 · El Gran K', en: 'mision'},
      elenco: elencoMision(undefined, [{en: 'cilindro', pose: 'explica'}, {en: 'guardaban', pose: 'senala'}]),
      bloques: [
        portal(2, 'El Gran K', '1889'),
        {en: 'cilindro', tipo: 'figura', dibujo: 'gran-k', texto: 'El Gran K', sub: 'Platino e iridio · como una pelota de golf', tamano: 380},
        {en: 'guardaban', tipo: 'tarjeta', titulo: 'EN UNA BÓVEDA CERCA DE PARÍS', texto: 'Bajo **tres campanas de vidrio**. Todas las balanzas del mundo dependían de él.', icono: 'fluent-emoji:classical-building', color: 'violeta'},
      ],
    },
    '08': {
      fondo: 'aula',
      elenco: [profe([{en: 'diferencia', pose: 'senala'}, {en: 'nadie', expresion: 'pensando', pose: 'piensa'}]), {quien: 'tempo', lugar: 'der', expresion: 'preocupado', pose: 'quieto', cambios: [{en: 'falta', expresion: 'pensando', pose: 'piensa'}]}],
      globos: [{quien: 'tempo', texto: '¿El kilo cambió? Alerta.', en: 'problema', hasta: 'comparaban'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'Un', color: 'blanco', tamano: 110}, {texto: 'PROBLEMA', tamano: 170}]},
        {
          en: 'comparaban',
          tipo: 'piezas',
          columnas: 3,
          items: [
            {dibujo: 'gran-k', texto: 'El original', desde: 'gran'},
            {dibujo: 'gran-k', texto: 'Copia', desde: 'copias'},
            {dibujo: 'gran-k', texto: 'Copia', desde: 'copias+0.4'},
          ],
        },
        {en: 'diferencia', tipo: 'cifra', valor: 'Millonésimas de gramo', texto: 'de diferencia: ¡menos que un granito de polvo!', icono: 'fluent-emoji:magnifying-glass-tilted-left'},
        {en: 'nadie', tipo: 'titulo', lineas: [{texto: '¿Cuál', color: 'blanco', tamano: 120}, {texto: 'CAMBIÓ?', tamano: 170}]},
      ],
    },
    '09': {
      fondo: 'claro',
      elenco: [profe([{en: 'planck', pose: 'senala'}, {en: 'sencillas', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {en: 0, tipo: 'cifra', valor: '20 de mayo de 2019', texto: 'el kilogramo deja de depender de un objeto', fuente: 'BIPM', icono: 'fluent-emoji:calendar'},
        {en: 'planck', tipo: 'tarjeta', titulo: 'CONSTANTE DE PLANCK', texto: 'Un número **fijo de la naturaleza**, igual en todo el universo.', icono: 'fluent-emoji:sparkles', color: 'violeta'},
        {en: 'balanza', tipo: 'foto', src: 'img:laboratorio-metrologia', titulo: 'Una balanza muy especial', pie: 'Compara la masa con fuerzas eléctricas'},
        {en: 'sencillas', tipo: 'titulo', lineas: [{texto: 'De OBJETO', tamano: 140}, {texto: 'a RECETA', color: 'blanco', tamano: 140}]},
      ],
    },
    '10': {
      fondo: 'noche',
      elenco: [profe([{en: 'luna', pose: 'senala'}, {en: 'altisimo', expresion: 'feliz', pose: 'celebra'}])],
      bloques: [
        {
          en: 0,
          tipo: 'comparar',
          titulo: '¿Masa o peso?',
          izq: {titulo: 'MASA', icono: 'fluent-emoji:rock', color: 'turquesa', items: [{texto: 'Cuánta **materia** tienes', desde: 'masa#2'}, {texto: 'La misma en todas partes', desde: 'misma'}]},
          der: {titulo: 'PESO', icono: 'fluent-emoji:globe-showing-americas', color: 'naranja', desde: 'atrae', items: [{texto: 'La fuerza con que un planeta te **atrae**', desde: 'atrae'}]},
        },
        {en: 'luna', tipo: 'foto', src: 'img:luna-llena', titulo: 'Mateo en la Luna', pie: 'Masa: 30 kg · peso: ≈ 1/6'},
        {en: 'altisimo', tipo: 'figura', icono: 'fluent-emoji:rocket', texto: '¡Saltaría altísimo!', tamano: 260},
      ],
    },
    '11': {
      fondo: 'pasado',
      etiqueta: {texto: 'MISIÓN 3 · Comprar en kilos', en: 'mision'},
      elenco: elencoMision('mateo', [{en: 'porque', pose: 'explica'}, {en: 'mercado', expresion: 'feliz', pose: 'celebra'}], [{en: 'tempo', pose: 'saluda'}]),
      globos: [{quien: 'tempo', texto: '¡Bip! Archivo: julio de 2026.', en: 'tempo', hasta: 'superintendencia'}],
      bloques: [
        portal(3, 'Comprar en kilos', '2026'),
        {en: 'superintendencia', tipo: 'foto', src: 'img:mercado-frutas', titulo: 'SIC · julio de 2026', pie: 'Compra en gramos y kilogramos'},
        {en: 'porque', tipo: 'tarjeta', titulo: 'LA UNIDAD OFICIAL', texto: 'Así es más fácil **comparar precios**.', icono: 'fluent-emoji:balance-scale', color: 'turquesa'},
        {en: 'colombia#2', tipo: 'operacion', titulo: 'En Colombia', pasos: [{expr: '1 kg = 2 libras', desde: 'equivale'}, {expr: '1 kilo de papa = 2 libras', desde: 'papa'}]},
      ],
    },
    '12': {
      fondo: 'claro',
      elenco: [profe([{en: 'tonelada', pose: 'senala'}, {en: 'recuerda', expresion: 'normal', pose: 'explica'}])],
      bloques: [
        {
          en: 0,
          tipo: 'piezas',
          titulo: 'LA FAMILIA DEL KILOGRAMO',
          columnas: 4,
          items: [
            {icono: 'fluent-emoji:delivery-truck', texto: 'Tonelada (t)', sub: '1000 kg', desde: 'tonelada'},
            {icono: 'fluent-emoji:cooked-rice', texto: 'Kilogramo (kg)', sub: '1000 g', desde: 'familia'},
            {icono: 'fluent-emoji:paperclip', texto: 'Gramo (g)', desde: 'gramo'},
            {icono: 'fluent-emoji:pill', texto: 'Miligramo (mg)', sub: '1/1000 g', desde: 'miligramo'},
          ],
        },
        {en: 'recuerda', tipo: 'tarjeta', titulo: 'IMPORTANTE', texto: 'Los medicamentos **solo los da un adulto**.', icono: 'fluent-emoji:warning', color: 'rojo'},
      ],
    },
    '13': preguntaTempo({
      texto: 'Pregunta: ¿cuántos gramos?',
      antes: [{en: 0, tipo: 'operacion', pasos: [{expr: '2 1/2 kg = ? g'}, {expr: '3/4 kg = ? g'}]}],
      pasos: [
        {expr: '2 1/2 kg = 2000 + 500 = 2500 g', desde: 'listo'},
        {expr: '3/4 kg = 3 × 250 = 750 g', desde: 'doscientos'},
      ],
    }),
    '14': {
      fondo: 'cuarto',
      elenco: [
        {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: 'despues', pose: 'celebra'}]},
        {quien: 'sofi', lugar: 'der', expresion: 'feliz', pose: 'explica'},
      ],
      globos: [{quien: 'tempo', texto: 'Reto: caza gramos en la cocina.', en: 0.2, hasta: 'anota'}],
      bloques: [
        {en: 0, tipo: 'titulo', lineas: [{texto: 'TU RETO', tamano: 160}, {texto: 'Caza gramos en la cocina', color: 'blanco', tamano: 80}]},
        {
          en: 'anota',
          tipo: 'piezas',
          columnas: 4,
          items: [
            {icono: 'fluent-emoji:cooked-rice', texto: 'Arroz', desde: 'arroz'},
            {icono: 'fluent-emoji:salt', texto: 'Sal', desde: 'sal'},
            {icono: 'fluent-emoji:hot-beverage', texto: 'Café', desde: 'cafe'},
            {icono: 'fluent-emoji:cookie', texto: 'Galletas', desde: 'galletas'},
          ],
        },
        {en: 'despues', tipo: 'titulo', lineas: [{texto: 'Del más LIVIANO', tamano: 110}, {texto: 'al más PESADO', color: 'blanco', tamano: 110}]},
      ],
    },
    '15': quiz([
      {en: 'pregunta', pregunta: '1 kg son…', opciones: ['1000 g', '100 g'], correcta: 0, cuenta: 'segundos-0.5', respuesta: 'segundos+0.4'},
      {en: 'pregunta#2', pregunta: '¿Qué tiene más masa?', opciones: ['Igual: 1 kg y 1 kg', 'El hierro'], correcta: 0, respuesta: 'hierro#2+0.4', explica: '¡Mateo no cayó!'},
      {en: 'pregunta#3', pregunta: 'Desde 2019 el kilogramo se define con…', opciones: ['Un número fijo de la naturaleza', 'Una piedra'], correcta: 0, respuesta: 'piedra+0.4'},
    ]),
    '16': resumen(['Kilogramo = unidad de **masa** (kg) = 1000 g', 'Fue un **cilindro** (1889); hoy es una **constante** (2019)', '**Masa ≠ peso**: la masa no cambia en la Luna']),
    '17': cierre({
      inicio: {en: 0, tipo: 'figura', dibujo: 'balanza', texto: '¡La balanza marcó lo mismo!', tamano: 320},
      siguiente: '¿Qué es la libra?',
      dos: true,
    }),
  },
  shorts: [
    {id: 'short-1', escena: '04', gancho: [{texto: '¿Qué pesa más?'}, {texto: '1 kg de algodón', color: 'blanco'}, {texto: 'o 1 kg de hierro ⚖️', color: 'cian'}]},
    {id: 'short-2', escena: '07', desde: 'cilindro', gancho: [{texto: 'El cilindro'}, {texto: 'que fue EL KILO', color: 'blanco'}, {texto: 'del mundo 🏛️', color: 'cian'}]},
  ],
  miniatura: {
    lineas: [{texto: '¿QUÉ ES', color: 'blanco', tamano: 110}, {texto: 'EL KILOGRAMO?', tamano: 120}, {texto: 'masa explicada fácil', color: 'cian', tamano: 60}],
    personaje: 'mateo',
    expresion: 'sorpresa',
    pose: 'senala',
    figura: {dibujo: 'gran-k'},
    insignia: 'PARA NIÑOS',
  },
};
