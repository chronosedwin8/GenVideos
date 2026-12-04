import type {Actor, BloqueA, Cue, EscenaA, ItemFraccion} from '../motor-tipos';

/* Atajos para escribir episodios de Los Atemporales (lote ene 2027 en adelante). Solo datos. */

type Cambio = NonNullable<Actor['cambios']>[number];

export const profe = (cambios: Cambio[] = [], extra: Partial<Actor> = {}): Actor => ({quien: 'profe', lugar: 'izq', pose: 'explica', cambios, ...extra});

/** Presentación: cortinilla + título del video + materia; `extra` se agrega después (p. ej. una lista «la misión de hoy»). */
export const presentacion = (o: {l1: string; l2: string; materia: string; tamano2?: number; extra?: BloqueA[]; tempoEn?: Cue}): EscenaA => ({
  fondo: 'noche',
  elenco: [
    {quien: 'profe', lugar: 'izq', en: 'soy', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'video', pose: 'explica'}]},
    {quien: 'tempo', lugar: 'der', en: o.tempoEn ?? 'video', expresion: 'feliz', pose: 'celebra'},
  ],
  bloques: [
    {en: 0, tipo: 'cortinilla'},
    {en: 'soy', tipo: 'titulo', lineas: [{texto: o.l1, color: 'blanco', tamano: 100}, {texto: o.l2, tamano: o.tamano2 ?? 150}], sub: o.materia},
    ...(o.extra ?? []),
  ],
});

/** Portal de misión (primer bloque de la escena). */
export const portal = (n: number, sub: string, anio?: string): BloqueA => ({en: 0, tipo: 'portal', titulo: `MISIÓN ${n}`, sub, anio});

/** Escena de misión con el profe, Tempo y (opcional) un niño. */
export const elencoMision = (nino?: 'sofi' | 'mateo', cambiosProfe: Cambio[] = [], cambiosTempo: Cambio[] = []): Actor[] => [
  {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: cambiosProfe},
  ...(nino ? [{quien: nino, lugar: 'der2', expresion: 'feliz', pose: 'quieto'} as Actor] : []),
  {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'mision', pose: 'quieto'}, ...cambiosTempo]},
];

/** Fracción simple dibujada: «3/4» en barra o círculo, con `n` partes coloreadas. */
export const fr = (forma: ItemFraccion['forma'], partes: number, n: number, etiqueta?: string, extra: Partial<ItemFraccion> = {}): ItemFraccion => ({
  forma,
  partes,
  grupos: n ? [{n}] : [],
  etiqueta,
  ...extra,
});

export type PreguntaQuiz = {en: Cue; pregunta: string; opciones: string[]; correcta: number; respuesta: Cue; cuenta?: Cue; explica?: string};

/** Escena de quiz: profe + Sofi y Mateo que celebran cada respuesta. */
export const quiz = (preguntas: PreguntaQuiz[], final: Cue = 'acertaste'): EscenaA => ({
  fondo: 'rojo',
  elenco: [
    {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica'},
    {quien: 'sofi', lugar: 'der2', expresion: 'pensando', pose: 'piensa', cambios: preguntas.flatMap((p, i) => [{en: p.respuesta, expresion: 'feliz' as const, pose: 'celebra' as const}, ...(preguntas[i + 1] ? [{en: preguntas[i + 1].en, expresion: 'pensando' as const, pose: 'piensa' as const}] : [])])},
    {quien: 'mateo', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: preguntas.flatMap((p, i) => [{en: p.respuesta, expresion: 'feliz' as const, pose: 'celebra' as const}, ...(preguntas[i + 1] ? [{en: preguntas[i + 1].en, expresion: 'pensando' as const, pose: 'piensa' as const}] : [])])},
  ],
  bloques: [
    {en: 0, tipo: 'titulo', lineas: [{texto: '¡QUIZ!', tamano: 200}]},
    ...preguntas.map((p, i): BloqueA => ({en: p.en, tipo: 'quiz', n: i + 1, total: preguntas.length, pregunta: p.pregunta, opciones: p.opciones, correcta: p.correcta, cuenta: p.cuenta, respuesta: p.respuesta, explica: p.explica})),
    {en: final, tipo: 'titulo', lineas: [{texto: '¿Cuántas', color: 'blanco', tamano: 120}, {texto: 'ACERTASTE?', tamano: 150}]},
  ],
});

/** Resumen con tres ideas. Cues por defecto: 'uno', 'dos', 'tres#2' (el primer «tres» es «Repasemos en tres ideas»). */
export const resumen = (ideas: string[], cues: Cue[] = ['uno', 'dos', 'tres#2'], extra: BloqueA[] = []): EscenaA => ({
  fondo: 'aula',
  elenco: [profe([{en: cues[cues.length - 1], expresion: 'feliz', pose: 'celebra'}])],
  bloques: [{en: 0, tipo: 'resumen', ideas: ideas.map((texto, i) => ({texto, desde: cues[i]}))}, ...extra],
});

/** Cierre: escena final con los niños, siguiente video y frase de marca. */
export const cierre = (o: {inicio: BloqueA; siguiente: string; proximo?: Cue; suscribir?: Cue; nino?: 'sofi' | 'mateo'; dos?: boolean}): EscenaA => ({
  fondo: 'cuarto',
  elenco: [
    {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
    ...(o.dos
      ? [
          {quien: 'sofi', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]} as Actor,
          {quien: 'mateo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]} as Actor,
        ]
      : [
          {quien: o.nino ?? 'mateo', lugar: 'der2', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]} as Actor,
          {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]} as Actor,
        ]),
  ],
  bloques: [
    o.inicio,
    {en: o.proximo ?? 'proximo', tipo: 'cierre', siguiente: o.siguiente, ninos: true, suscribir: o.suscribir ?? 'pidele'},
    {en: 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
  ],
});

/** Escena de «Pregunta de Tempo»: Tempo pregunta, reloj de arena y respuesta con cuentas. */
export const preguntaTempo = (o: {texto: string; globoHasta?: Cue; pasos: {expr: string; desde: Cue; nota?: string}[]; antes?: BloqueA[]; despues?: BloqueA[]; pausa?: Cue}): EscenaA => ({
  fondo: 'claro',
  elenco: [
    {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'senala', cambios: [{en: o.pausa ?? 'pausa', expresion: 'pensando', pose: 'piensa'}, {en: o.pasos[0].desde, expresion: 'feliz', pose: 'celebra'}]},
    {quien: 'sofi', lugar: 'der', expresion: 'pensando', pose: 'piensa', cambios: [{en: o.pasos[0].desde, expresion: 'feliz', pose: 'celebra'}]},
  ],
  globos: [{quien: 'tempo', texto: o.texto, en: 0.1, hasta: o.globoHasta ?? o.pausa ?? 'pausa'}],
  bloques: [
    ...(o.antes ?? []),
    {en: o.pausa ?? 'pausa', tipo: 'figura', icono: 'fluent-emoji:hourglass-not-done', texto: '¡Piénsalo!', tamano: 260},
    {en: o.pasos[0].desde, tipo: 'operacion', pasos: o.pasos},
    ...(o.despues ?? []),
  ],
});
