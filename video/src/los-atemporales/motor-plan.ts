import {crearT, normalizar} from '../comun/tiempo';
import {resolverCue} from '../comun/motor-plan';
import type {Palabra} from '../comun/tipos';
import type {Actor, BloqueA, Cue, EpisodioA, EscenaA, Globo} from './motor-tipos';

/* Planificación del motor de Los Atemporales: convierte cues en segundos y valida (sin React). */

const TIEMPOS = new Set(['en', 'hasta', 'desde', 'cuenta', 'respuesta', 'suscribir']);
const ANTICIPO = 0.25;

export const tEstricto = (palabras: Palabra[]) => {
  const t = crearT(palabras);
  return (p: string, n = 1) => {
    const o = normalizar(p);
    const coinciden = palabras.filter((w) => normalizar(w.texto).startsWith(o)).length;
    return coinciden >= n ? t(p, n) : (undefined as unknown as number);
  };
};

const profundo = <T,>(obj: T, r: (c: Cue) => number): T => {
  if (Array.isArray(obj)) return obj.map((x) => profundo(x, r)) as unknown as T;
  if (obj && typeof obj === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      out[k] = TIEMPOS.has(k) && (typeof v === 'string' || typeof v === 'number') ? r(v as Cue) : profundo(v, r);
    }
    return out as T;
  }
  return obj;
};

export type BloqueR = BloqueA & {de: number; a: number};
export type ActorR = Omit<Actor, 'en' | 'hasta' | 'cambios'> & {en: number; hasta: number; cambios: {en: number; expresion?: Actor['expresion']; pose?: Actor['pose']}[]};
export type GloboR = Omit<Globo, 'en' | 'hasta'> & {en: number; hasta: number};
export type PlanEscena = {bloques: BloqueR[]; elenco: ActorR[]; globos: GloboR[]; etiqueta?: {texto: string; en: number; color?: string}};

const ELENCO_DEFECTO: Actor[] = [{quien: 'profe', lugar: 'izq'}];

export const planificarEscena = (esp: EscenaA, palabras: Palabra[], duracion: number, faltantes?: string[]): PlanEscena => {
  const t = tEstricto(palabras);
  const r = (c: Cue) => resolverCue(t, c, faltantes);
  const anticipado = (c: Cue) => (typeof c === 'number' ? c : Math.max(0, r(c) - ANTICIPO));
  const fin = duracion + 5;

  const bloques = esp.bloques.map((b) => {
    const de = anticipado(b.en);
    const res = profundo({...b, en: 0}, r) as unknown as BloqueA;
    return {...res, en: de, de, a: Infinity} as BloqueR;
  });
  const normales = bloques.filter((b) => !b.capa);
  normales.forEach((b, i) => (b.a = normales[i + 1]?.de ?? fin));
  bloques.forEach((b) => {
    if (b.hasta !== undefined) b.a = b.hasta as unknown as number;
    if (b.capa && b.hasta === undefined) b.a = fin;
  });

  const elenco: ActorR[] = (esp.elenco ?? ELENCO_DEFECTO).map((a) => ({
    ...a,
    en: a.en === undefined ? 0 : anticipado(a.en),
    hasta: a.hasta === undefined ? fin : r(a.hasta),
    cambios: (a.cambios ?? []).map((c) => ({...c, en: anticipado(c.en)})).sort((x, y) => x.en - y.en),
  }));

  const globos: GloboR[] = (esp.globos ?? []).map((g) => {
    const en = anticipado(g.en);
    return {...g, en, hasta: g.hasta === undefined ? en + Math.min(5, 2.2 + g.texto.length * 0.05) : r(g.hasta)};
  });

  const etiqueta = esp.etiqueta ? {...esp.etiqueta, en: esp.etiqueta.en === undefined ? 0.2 : anticipado(esp.etiqueta.en)} : undefined;
  return {bloques, elenco, globos, etiqueta};
};

/** Errores de un episodio: palabras clave que no se dicen, bloques desordenados, globos sin personaje. */
export const validarEpisodioA = (esp: EpisodioA): string[] => {
  const errores: string[] = [];
  for (const e of esp.manifest.escenas) {
    const def = esp.escenas[e.num];
    if (!def) {
      errores.push(`${e.num}: sin escena visual`);
      continue;
    }
    const faltan: string[] = [];
    const plan = planificarEscena(def, e.palabras, e.duracion, faltan);
    faltan.forEach((f) => errores.push(`${e.num}: no se dice "${f}"`));
    const normales = plan.bloques.filter((b) => !b.capa);
    normales.forEach((b, i) => {
      if (i > 0 && b.de < normales[i - 1].de) errores.push(`${e.num}: bloque ${i + 1} (${b.tipo}) empieza antes que el anterior`);
    });
    plan.globos.forEach((g) => {
      if (!plan.elenco.some((a) => a.quien === g.quien)) errores.push(`${e.num}: globo de ${g.quien} sin ese personaje en el elenco`);
    });
    const lugares = plan.elenco.map((a) => a.lugar);
    if (new Set(lugares).size !== lugares.length) errores.push(`${e.num}: dos personajes en el mismo lugar`);
  }
  Object.keys(esp.escenas).forEach((n) => {
    if (!esp.manifest.escenas.some((e) => e.num === n)) errores.push(`${n}: escena visual sin audio`);
  });
  (esp.verticales ?? []).forEach((v) => {
    for (const e of v.manifest.escenas) {
      const def = v.escenas[e.num];
      if (!def) {
        errores.push(`${v.id} ${e.num}: sin escena visual`);
        continue;
      }
      const faltan: string[] = [];
      const plan = planificarEscena({bloques: def.bloques, elenco: []}, e.palabras, e.duracion, faltan);
      faltan.forEach((f) => errores.push(`${v.id} ${e.num}: no se dice "${f}"`));
      const normales = plan.bloques.filter((b) => !b.capa);
      normales.forEach((b, i) => {
        if (i > 0 && b.de < normales[i - 1].de) errores.push(`${v.id} ${e.num}: bloque ${i + 1} (${b.tipo}) empieza antes que el anterior`);
      });
    }
  });
  if (!esp.verticales) esp.shorts.forEach((s) => {
    if (!esp.manifest.escenas.some((e) => e.num === s.escena)) errores.push(`short ${s.id}: escena ${s.escena} no existe`);
  });
  return errores;
};
