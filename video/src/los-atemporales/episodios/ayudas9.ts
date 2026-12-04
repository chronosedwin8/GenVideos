import type {Actor, BloqueA, Cue, DatosInvitado, EscenaA, FondoA, Globo, VerticalA} from '../motor-tipos';
import type {Manifest} from '../../comun/tipos';

/* Atajos de la temporada 9 «Ciencia curiosa» (feb–may 2027). Solo datos. Ver canales/los-atemporales/estructura-ciencia.md. */

type Cambio = NonNullable<Actor['cambios']>[number];

export const profe9 = (cambios: Cambio[] = [], extra: Partial<Actor> = {}): Actor => ({quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios, ...extra});
export const tempo9 = (lugar: Actor['lugar'] = 'der', cambios: Cambio[] = [], extra: Partial<Actor> = {}): Actor => ({quien: 'tempo', lugar, expresion: 'feliz', pose: 'explica', cambios, ...extra});
export const nino9 = (quien: 'sofi' | 'mateo', lugar: Actor['lugar'] = 'der', cambios: Cambio[] = [], extra: Partial<Actor> = {}): Actor => ({quien, lugar, expresion: 'pensando', pose: 'piensa', cambios, ...extra});

/** Presentación de la temporada 9: cortinilla + título + materia, con Tempo y (en primaria) un niño. */
export const presentacion9 = (o: {l1: string; l2: string; materia: string; nino?: 'sofi' | 'mateo'; tempoEn?: Cue; globo?: Omit<Globo, 'quien'>; extra?: BloqueA[]; tamano2?: number}): EscenaA => ({
  fondo: 'noche',
  elenco: [
    {quien: 'profe', lugar: 'izq', en: 'soy', expresion: 'feliz', pose: 'saluda', cambios: [{en: 'video', pose: 'explica'}]},
    ...(o.nino ? [{quien: o.nino, lugar: 'der2', en: 'video', expresion: 'pensando', pose: 'piensa'} as Actor] : []),
    {quien: 'tempo', lugar: 'der', en: o.tempoEn ?? 'video', expresion: 'feliz', pose: 'celebra'},
  ],
  globos: o.globo && o.nino ? [{quien: o.nino, ...o.globo}] : [],
  bloques: [
    {en: 0, tipo: 'cortinilla'},
    {en: 'soy', tipo: 'titulo', lineas: [{texto: o.l1, color: 'blanco', tamano: 96}, {texto: o.l2, tamano: o.tamano2 ?? 140}], sub: o.materia},
    ...(o.extra ?? []),
  ],
});

/** Curiosidad histórica: portal del tiempo, Tempo (que habla con su voz) y el invitado histórico. */
export const historia9 = (o: {
  invitado: DatosInvitado;
  anio: string;
  sub: string;
  bloques: BloqueA[];
  globos?: Globo[];
  fondo?: FondoA;
  cambiosInvitado?: Cambio[];
  nino?: 'sofi' | 'mateo';
  invitadoEn?: Cue;
}): EscenaA => ({
  fondo: o.fondo ?? 'pasado',
  etiqueta: {texto: `HISTORIA · ${o.invitado.nombre}`, en: 'activado', color: 'rojo'},
  elenco: [
    {quien: 'tempo', lugar: 'izq', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'activado+1', pose: 'explica'}]},
    ...(o.nino ? [{quien: o.nino, lugar: 'izq2', en: 'activado+1', expresion: 'sorpresa', pose: 'quieto'} as Actor] : []),
    {quien: 'invitado', lugar: 'der', en: o.invitadoEn ?? 'activado+1', invitado: o.invitado, expresion: 'feliz', pose: 'explica', cambios: o.cambiosInvitado ?? []},
  ],
  globos: o.globos ?? [],
  bloques: [{en: 0, tipo: 'portal', titulo: 'HISTORIA', sub: o.sub, anio: o.anio}, ...o.bloques],
});

/** Reto final: una pregunta A/B/C con cuenta regresiva de 5 s y la respuesta; `despues` = bloques extra (pregunta trampa…). */
export const reto9 = (o: {
  pregunta: string;
  opciones: string[];
  correcta: number;
  en?: Cue;
  cuenta?: Cue;
  respuesta: Cue;
  explica?: string;
  despues?: BloqueA[];
  elenco?: Actor[];
  globos?: Globo[];
  fondo?: FondoA;
  titulo?: string;
}): EscenaA => ({
  fondo: o.fondo ?? 'rojo',
  elenco: o.elenco ?? [profe9([{en: o.respuesta, expresion: 'feliz', pose: 'celebra'}], {expresion: 'pensando', pose: 'piensa'})],
  globos: o.globos ?? [],
  bloques: [
    {en: 0, tipo: 'titulo', lineas: [{texto: o.titulo ?? '¡RETO!', tamano: 200}]},
    {en: o.en ?? 'opciones', tipo: 'quiz', n: 1, total: 1, pregunta: o.pregunta, opciones: o.opciones, correcta: o.correcta, cuenta: o.cuenta ?? 'segundos', respuesta: o.respuesta, explica: o.explica},
    ...(o.despues ?? []),
  ],
});

/** Resumen + cierre (escena 12 o 13): tres ideas, próximo video y frase de marca. */
export const cierre9 = (o: {ideas: string[]; cues?: Cue[]; siguiente: string; ninos: boolean; proximo?: Cue; suscribir?: Cue; elenco?: Actor[]; fondo?: FondoA; recuerda?: Cue}): EscenaA => ({
  fondo: o.fondo ?? 'cuarto',
  elenco: o.elenco ?? [
    {quien: 'profe', lugar: 'izq', expresion: 'feliz', pose: 'explica', cambios: [{en: 'recuerda', pose: 'saluda'}]},
    {quien: 'tempo', lugar: 'der', expresion: 'feliz', pose: 'celebra', cambios: [{en: 'recuerda', pose: 'saluda'}]},
  ],
  bloques: [
    {en: 0, tipo: 'resumen', ideas: o.ideas.map((texto, i) => ({texto, desde: (o.cues ?? ['uno', 'dos', 'tres'])[i]}))},
    {en: o.proximo ?? 'proximo', tipo: 'cierre', siguiente: o.siguiente, ninos: o.ninos, suscribir: o.suscribir ?? (o.ninos ? 'pidele' : undefined)},
    {en: o.recuerda ?? 'recuerda', tipo: 'titulo', lineas: [{texto: 'Lo que aprendes hoy,', color: 'blanco', tamano: 90}, {texto: 'te sirve SIEMPRE', tamano: 120}]},
  ],
});

/** Short vertical nativo de 3 escenas: gancho (título gigante), idea (bloques) y cierre (logo + «video completo»). */
export const vertical9 = (o: {id: string; manifest: Manifest; gancho: BloqueA[]; idea: BloqueA[]; cierre?: BloqueA[]; quien?: VerticalA['quien']; invitado?: DatosInvitado; fondo?: FondoA}): VerticalA => ({
  id: o.id,
  manifest: o.manifest,
  quien: o.quien ?? 'tempo',
  invitado: o.invitado,
  escenas: {
    '01': {fondo: o.fondo, expresion: 'sorpresa', pose: 'senala', bloques: o.gancho},
    '02': {fondo: o.fondo, expresion: 'feliz', pose: 'explica', bloques: o.idea},
    '03': {fondo: 'rojo', expresion: 'feliz', pose: 'saluda', bloques: o.cierre ?? [{en: 0, tipo: 'titulo', lineas: [{texto: 'Video completo', color: 'blanco', tamano: 110}, {texto: 'en el canal', tamano: 120}], sub: 'Los Atemporales'}]},
  },
});
