// Plan (cues, posiciones, borrado del tablero) y validación del motor de Cursos online.
// Sin dependencias visuales: lo usa también `npm run validar` en Node.
import katex from 'katex';
import {crearT, normalizar} from '../comun/tiempo';
import type {Palabra} from '../comun/tipos';
import type {BloqueCO, Cue, EscenaCO, EspecEpisodioCO} from './motor-tipos';

/* ───────────── Geometría ───────────── */

export type Formato = 'h' | 'v';
export const GEO = {
  h: {arriba: 150, arribaSin: 70, limite: 945, izq: {x: 70, w: 1100}, der: {x: 1215, w: 650}, completo: {x: 70, w: 1780}, tam: 50, nota: 440},
  v: {arriba: 330, arribaSin: 260, limite: 1480, izq: {x: 60, w: 880}, der: {x: 60, w: 880}, completo: {x: 60, w: 880}, tam: 60, nota: 0},
} as const;

/* ───────────── Cues ───────────── */

export const ANTICIPO = 0.25;
const CUE_RE = /^(.+?)(?:#(\d+))?([+-]\d+(?:\.\d+)?)?$/;
const CLAVES_TIEMPO = new Set(['en', 'hasta', 'desde', 'tachar', 'corregir', 'suscribir']);

const crearTEstricto = (palabras: Palabra[]) => {
  const t = crearT(palabras);
  return (p: string, n = 1) => {
    const o = normalizar(p);
    const k = palabras.filter((w) => normalizar(w.texto).startsWith(o)).length;
    return k >= n ? t(p, n) : undefined;
  };
};

const resolver = (palabras: Palabra[], faltantes?: string[]) => {
  const t = crearTEstricto(palabras);
  return (c: Cue): number => {
    if (typeof c === 'number') return c;
    const m = CUE_RE.exec(c.trim());
    const base = m ? t(m[1], m[2] ? parseInt(m[2], 10) : 1) : undefined;
    if (base === undefined) {
      faltantes?.push(c);
      return 0;
    }
    return base + (m && m[3] ? parseFloat(m[3]) : 0);
  };
};

/** Convierte a segundos todas las claves de tiempo (y los arreglos `aparecen`) de un bloque. */
const resolverBloque = <T,>(obj: T, r: (c: Cue) => number): T => {
  if (Array.isArray(obj)) return obj.map((x) => resolverBloque(x, r)) as unknown as T;
  if (obj && typeof obj === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      if (CLAVES_TIEMPO.has(k) && (typeof v === 'string' || typeof v === 'number')) out[k] = r(v as Cue);
      else if (k === 'aparecen' && Array.isArray(v)) out[k] = v.map((c) => r(c as Cue));
      else out[k] = resolverBloque(v, r);
    }
    return out as T;
  }
  return obj;
};

/* ───────────── Estimación de tamaños ───────────── */

// Medidas tipográficas sobre el árbol que arma KaTeX (en em de KaTeX): ancho, altura sobre la línea base y profundidad.
// Calibradas con las métricas de KaTeX (operador binario = glifo + 2 espacios medios; relación = glifo + 2 espacios gruesos;
// \dfrac: numerador a +0,677 em y denominador a −0,686 em; índices al 70 %). KaTeX dibuja a 1,21 × el tamaño de fuente.
type Medida = {w: number; h: number; d: number};
type Nodo = {type: string; [k: string]: unknown};
const ESCALA_KATEX = 1.21;
const ANCHO_REL: Record<string, number> = {'\\Rightarrow': 1.0, '\\Longleftrightarrow': 1.86, '\\Leftrightarrow': 1.0, '\\in': 0.67, '\\to': 1.0, '\\iff': 1.86};
const ANCHO_BIN: Record<string, number> = {'\\cdot': 0.28, '\\times': 0.78, '\\pm': 0.78, '\\mp': 0.78};
const ANCHO_ORD: Record<string, number> = {'\\infty': 1.0, '\\Delta': 0.83, '\\checkmark': 0.9, '.': 0.28, ',': 0.28, ';': 0.28, ':': 0.28, '|': 0.28};
const ESPACIOS: Record<string, number> = {'\\,': 0.167, '\\:': 0.222, '\\;': 0.278, '\\quad': 1, '\\qquad': 2, '\\ ': 0.33, '~': 0.33, ' ': 0.33, '\\!': -0.167};
const NADA: Medida = {w: 0, h: 0, d: 0};
const letra = (w: number): Medida => ({w, h: 0.72, d: 0.22});

const medirLista = (lista: Nodo[], s: number): Medida => {
  let w = 0;
  let h = 0;
  let d = 0;
  lista.forEach((n, i) => {
    const prev = lista[i - 1] as Nodo | undefined;
    const fam = (x?: Nodo) => (x && x.type === 'atom' ? (x.family as string) : x?.type);
    let m: Medida;
    if (n.type === 'atom' && n.family === 'bin') {
      const binario = !!prev && !['bin', 'rel', 'open', 'punct', undefined].includes(fam(prev));
      m = letra((ANCHO_BIN[n.text as string] ?? 0.78) + (binario && s >= 1 ? 0.444 : 0));
    } else m = medirNodo(n, s);
    w += m.w;
    h = Math.max(h, m.h);
    d = Math.max(d, m.d);
  });
  return {w, h, d};
};

const medirNodo = (n: Nodo, s: number): Medida => {
  const esc = (m: Medida, k: number): Medida => ({w: m.w * k, h: m.h * k, d: m.d * k});
  const cuerpo = (x: unknown): Medida => (Array.isArray(x) ? medirLista(x as Nodo[], s) : x ? medirNodo(x as Nodo, s) : NADA);
  switch (n.type) {
    case 'mathord':
      return letra(0.55);
    case 'textord':
      return letra(ANCHO_ORD[n.text as string] ?? (/\d/.test(n.text as string) ? 0.5 : 0.55));
    case 'atom': {
      const t = n.text as string;
      if (n.family === 'rel') return letra((ANCHO_REL[t] ?? 0.78) + (s >= 1 ? 0.556 : 0));
      if (n.family === 'punct') return letra(0.28 + (s >= 1 ? 0.167 : 0));
      if (n.family === 'open' || n.family === 'close') return letra(t === '[' || t === ']' ? 0.28 : 0.39);
      return letra(0.78);
    }
    case 'spacing':
      return {w: ESPACIOS[n.text as string] ?? 0.28, h: 0, d: 0};
    case 'kern':
    {
      const dim = n.dimension as {number: number; unit: string} | undefined;
      return {w: dim ? (dim.unit === 'mu' ? dim.number / 18 : dim.unit === 'em' ? dim.number : 0.28) : 0, h: 0, d: 0};
    }
    case 'text': {
      const texto = (n.body as Nodo[]).map((x) => (x.type === 'spacing' ? ' ' : ((x.text as string) ?? 'x'))).join('');
      return {w: [...texto].reduce((a, c) => a + (c === ' ' ? 0.33 : /[mwMW]/.test(c) ? 0.8 : /[iljtf.,;:'!]/.test(c) ? 0.28 : 0.47), 0), h: 0.72, d: 0.22};
    }
    case 'supsub': {
      const base = n.base ? medirNodo(n.base as Nodo, s) : letra(0);
      const k = s >= 1 ? 0.7 : 0.5;
      const sup = n.sup ? esc(cuerpo(n.sup), k) : undefined;
      const sub = n.sub ? esc(cuerpo(n.sub), k) : undefined;
      const limites = (n.base as Nodo | undefined)?.type === 'op' && (n.base as Nodo).limits;
      if (limites) return {w: Math.max(base.w, sub?.w ?? 0, sup?.w ?? 0), h: base.h + (sup ? sup.h + sup.d + 0.2 : 0), d: base.d + (sub ? sub.h + sub.d + 0.2 : 0)};
      const subida = Math.max(0.41, base.h - 0.36);
      return {
        w: base.w + Math.max(sup?.w ?? 0, sub?.w ?? 0) + 0.05,
        h: Math.max(base.h, sup ? subida + sup.h : 0),
        d: Math.max(base.d, sub ? 0.25 + sub.d + Math.max(0, base.d - 0.22) : 0),
      };
    }
    case 'genfrac': {
      // \dfrac llega como styling(display) → genfrac; \frac dentro de texto queda en estilo de texto (al 70 %).
      const display = n.size === 'display' || s >= 2;
      const k = display ? 1 : 0.7;
      const sInterno = display ? 1 : 0.7;
      const medir = (x: unknown) => (Array.isArray(x) ? medirLista(x as Nodo[], sInterno) : x ? medirNodo(x as Nodo, sInterno) : NADA);
      const num = esc(medir(n.numer), k);
      const den = esc(medir(n.denom), k);
      const delim = n.leftDelim ? 0.9 : 0;
      return {
        w: Math.max(num.w, den.w) + 0.24 + delim,
        h: Math.max(display ? 0.677 : 0.394, 0.39 + num.d) + num.h,
        d: Math.max(display ? 0.686 : 0.345, den.h - 0.11) + den.d,
      };
    }
    case 'leftright': {
      const m = cuerpo(n.body);
      const lados = (n.left === '.' ? 0 : 0.46) + (n.right === '.' ? 0 : 0.46);
      return {w: m.w + lados, h: m.h + 0.1, d: m.d + 0.1};
    }
    case 'sqrt': {
      const m = cuerpo(n.body);
      return {w: m.w + 0.85, h: m.h + 0.2, d: m.d + 0.1};
    }
    case 'enclose': {
      const m = cuerpo(n.body);
      return {w: m.w + 0.7, h: m.h + 0.35, d: m.d + 0.35};
    }
    case 'op':
      return n.symbol ? {w: 1.4, h: 1.0, d: 0.5} : letra(0.5 * ((n.name as string) ?? '\\lim').replace('\\', '').length);
    case 'operatorname':
      return {...cuerpo(n.body), w: cuerpo(n.body).w * 0.9};
    case 'styling':
      return medirLista(n.body as Nodo[], n.style === 'display' ? 2 : s);
    case 'accent':
      return cuerpo(n.base);
    default:
      if ('body' in n) return cuerpo(n.body);
      if ('base' in n) return cuerpo(n.base);
      return letra(0.6);
  }
};

/** Medidas de una expresión en em de KaTeX (estilo de texto: el de `Tex` sin displayMode). */
export const medirTex = (t: string): Medida => {
  try {
    const arbol = (katex as unknown as {__parse: (t: string, o: object) => Nodo[]}).__parse(t, {strict: 'ignore'});
    return medirLista(arbol, 1);
  } catch {
    return {w: t.length * 0.55, h: 0.72, d: 0.22};
  }
};
/** Alto que ocupa una expresión (px), con el aire mínimo de un renglón. */
export const altoTex = (t: string, tam: number) => {
  const m = medirTex(t);
  return Math.max(tam * 1.6, (m.h + m.d) * ESCALA_KATEX * tam + tam * 0.05);
};
/** Ancho que ocupa una expresión (px). */
export const anchoTex = (t: string, tam: number) => medirTex(t).w * ESCALA_KATEX * tam;

const altoBloque = (b: BloqueCO, tam: number, w: number): number => {
  if (b.alto) return b.alto;
  const t = 'tam' in b && b.tam ? b.tam : tam;
  switch (b.tipo) {
    case 'renglon':
      return altoTex(b.der, t) + 12;
    case 'tex':
      return altoTex(b.tex, t) + 12;
    case 'texto': {
      const porLinea = Math.max(10, Math.floor(w / (t * 0.52)));
      return Math.ceil(b.texto.length / porLinea) * t * 1.35 + 14;
    }
    case 'caja':
      return 74 + b.lineas.reduce((acc, l) => acc + altoTex(l, t), 0) + 34;
    case 'lista':
      return b.items.length * t * 1.75 + 10;
    case 'resultado':
      return altoTex(b.tex, t) + 50;
    case 'error':
      return t * 1.3 + altoTex(b.mal, t) + altoTex(b.bien, t) + 24;
    case 'grafica':
      return Math.round(w * 1.02);
    case 'foto':
      return Math.round(w * 0.72);
    case 'logo':
      return 470;
    case 'temporizador':
      return 280;
    case 'siguiente':
      return 430;
  }
};

/* ───────────── Plan de una escena ───────────── */

export type Ubicado = {b: BloqueCO; de: number; a: number; x: number; y: number; w: number; h: number; tam: number};

export const planEscena = (esc: EscenaCO, palabras: Palabra[], duracion: number, formato: Formato, faltantes?: string[]) => {
  const g = GEO[formato];
  const r = resolver(palabras, faltantes);
  const dividido = formato === 'h' && esc.bloques.some((b) => b.col === 'der');
  const arriba = esc.rotulo || esc.encabezado ? g.arriba : g.arribaSin;
  const zona = (col: 'izq' | 'der') => (formato === 'v' ? g.completo : col === 'der' ? g.der : dividido ? g.izq : g.completo);
  const cursor = {izq: arriba, der: arriba};
  const enPagina = {izq: [] as Ubicado[], der: [] as Ubicado[]};
  const salida: Ubicado[] = [];
  for (const b0 of esc.bloques) {
    const col = formato === 'v' ? 'izq' : (b0.col ?? 'izq');
    const z = zona(col);
    const tamBase = dividido && col === 'izq' ? g.tam - 4 : g.tam;
    const de = typeof b0.en === 'number' ? b0.en : Math.max(0, r(b0.en) - ANTICIPO);
    const b = resolverBloque({...b0, en: 0}, r) as BloqueCO;
    const tam = 'tam' in b && b.tam ? b.tam : tamBase;
    const h = altoBloque(b, tam, z.w) + (b.margen ?? 0);
    if (b0.borrar || cursor[col] + h > g.limite) {
      for (const u of enPagina[col]) if (u.a > de) u.a = de;
      enPagina[col] = [];
      cursor[col] = arriba;
    }
    const u: Ubicado = {b, de, a: b.hasta !== undefined ? (b.hasta as number) : duracion + 5, x: z.x, y: cursor[col] + (b.margen ?? 0), w: z.w, h: h - (b.margen ?? 0), tam};
    cursor[col] += h + (formato === 'v' ? 18 : 10);
    enPagina[col].push(u);
    salida.push(u);
  }
  // Columna del signo igual: la misma para todos los renglones de la escena.
  const renglones = salida.filter((u) => u.b.tipo === 'renglon');
  const colIzq = Math.max(40, ...renglones.map((u) => (u.b.tipo === 'renglon' && u.b.izq ? anchoTex(u.b.izq, u.tam) * 1.04 : 0)));
  return {bloques: salida, colIzq, dividido};
};

/* ───────────── Validación ───────────── */

const TEX_CAMPOS = new Set(['tex', 'izq', 'der', 'mal', 'bien', 'encabezado', 'titulo_tex']);
const MIXTO_CAMPOS = new Set(['rotulo', 'nota', 'texto', 'etiqueta', 'titulo', 'subtitulo', 'pregunta']);

const revisarTex = (tex: string, donde: string, errores: string[]) => {
  try {
    katex.renderToString(tex, {
      displayMode: false,
      throwOnError: true,
      strict: (codigo: string, msg: string) => {
        errores.push(`${donde}: KaTeX ${codigo}: ${msg} → ${tex}`);
        return 'ignore';
      },
    });
  } catch (e) {
    errores.push(`${donde}: LaTeX inválido (${(e as Error).message}) → ${tex}`);
  }
};

const recorrerTex = (obj: unknown, donde: string, errores: string[]) => {
  if (Array.isArray(obj)) {
    obj.forEach((x, i) => recorrerTex(x, `${donde}[${i}]`, errores));
    return;
  }
  if (!obj || typeof obj !== 'object') return;
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    if (typeof v === 'string') {
      if (TEX_CAMPOS.has(k)) revisarTex(v, `${donde}.${k}`, errores);
      else if (MIXTO_CAMPOS.has(k)) for (const m of v.match(/\$[^$]+\$/g) ?? []) revisarTex(m.slice(1, -1), `${donde}.${k}`, errores);
    } else if (k === 'lineas' && Array.isArray(v)) v.forEach((l, i) => typeof l === 'string' && revisarTex(l, `${donde}.lineas[${i}]`, errores));
    else if (k === 'items' && Array.isArray(v)) v.forEach((l, i) => typeof l === 'string' && (l.match(/\$[^$]+\$/g) ?? []).forEach((m) => revisarTex(m.slice(1, -1), `${donde}.items[${i}]`, errores)));
    else if (typeof v === 'object') recorrerTex(v, `${donde}.${k}`, errores);
  }
};

const validarEscenas = (manifest: EspecEpisodioCO['manifest'], escenas: Record<string, EscenaCO>, formato: Formato, prefijo: string) => {
  const errores: string[] = [];
  const g = GEO[formato];
  for (const e of manifest.escenas) {
    const esc = escenas[e.num];
    if (!esc) {
      errores.push(`${prefijo}escena ${e.num}: sin definir`);
      continue;
    }
    const faltantes: string[] = [];
    const plan = planEscena(esc, e.palabras, e.duracion, formato, faltantes);
    faltantes.forEach((c) => errores.push(`${prefijo}escena ${e.num}: la palabra '${c}' no está en el audio`));
    recorrerTex(esc, `${prefijo}escena ${e.num}`, errores);
    const anchoNota = formato === 'v' ? 0 : plan.dividido ? 330 : g.nota;
    for (const u of plan.bloques) {
      // A lo ancho: una expresión que no cabe se corta o empuja la nota fuera del tablero.
      const b = u.b;
      const conNota = (nota?: string) => (nota && formato === 'h' ? anchoNota + 16 : 0);
      const medidas: [string, number][] = [];
      if (b.tipo === 'renglon') medidas.push([b.der, (b.izq ? Math.max(plan.colIzq, anchoTex(b.izq, u.tam)) : plan.colIzq) + 16 + anchoTex(b.der, u.tam) + conNota(b.nota)]);
      if (b.tipo === 'tex') medidas.push([b.tex, anchoTex(b.tex, u.tam) + conNota(b.nota)]);
      if (b.tipo === 'resultado') medidas.push([b.tex, anchoTex(b.tex, u.tam) + 60]);
      if (b.tipo === 'error') medidas.push([b.mal, anchoTex(b.mal, u.tam) + 70], [b.bien, anchoTex(b.bien, u.tam) + 60]);
      if (b.tipo === 'caja') b.lineas.forEach((l) => medidas.push([l, anchoTex(l, u.tam) + 66]));
      for (const [tex, ancho] of medidas)
        if (ancho > u.w) errores.push(`${prefijo}escena ${e.num}: no cabe a lo ancho (${Math.round(ancho)} px de ${u.w}) → ${tex.slice(0, 60)}`);
      const disponible = g.limite - (esc.rotulo || esc.encabezado ? g.arriba : g.arribaSin);
      if (u.h > disponible) errores.push(`${prefijo}escena ${e.num}: un bloque '${u.b.tipo}' mide ${Math.round(u.h)} px y no cabe (${disponible})`);
      if (u.de > e.duracion + 0.5) errores.push(`${prefijo}escena ${e.num}: un bloque '${u.b.tipo}' aparece después de que termina la voz`);
    }
  }
  return errores;
};

export const validarEpisodioCO = (esp: EspecEpisodioCO): string[] => {
  const errores = validarEscenas(esp.manifest, esp.escenas, 'h', '');
  esp.verticales.forEach((v) => errores.push(...validarEscenas(v.manifest, v.escenas, 'v', `${v.id} · `)));
  recorrerTex({pregunta: esp.miniatura.pregunta, tex: esp.miniatura.ecuacion}, 'miniatura', errores);
  return errores;
};
