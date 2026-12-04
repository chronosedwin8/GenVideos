import React from 'react';
import {useVideoConfig} from 'remotion';
import {entrada, useSegundos} from '../comun/tiempo';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from './tema';
import {TextoMarca} from './marca';

/* Matemáticas visuales para Los Atemporales: fracciones apiladas, barras, círculos y el rectángulo de la multiplicación. */

const T = C.tinta;
const PALETA = [C.amarillo, C.turquesa, C.naranja, C.violeta, C.verde, C.rojo];
const colorF = (c: string | undefined, i: number) =>
  ({amarillo: C.amarillo, turquesa: C.turquesa, naranja: C.naranja, violeta: C.violeta, verde: C.verde, rojo: C.rojo, cian: C.cian} as Record<string, string>)[c ?? ''] ?? c ?? PALETA[i % PALETA.length];

/* ───────── Expresión matemática: «2/8 + 3/8 = 5/8», «1 1/2», «0,75». Las fracciones a/b se apilan. ───────── */
export const Expresion: React.FC<{expr: string; tam?: number; color?: string; acento?: string}> = ({expr, tam = 80, color = T, acento}) => {
  const tokens = expr.split(/\s+/).filter(Boolean);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: tam * 0.22, fontFamily: FUENTE_TITULO, color, lineHeight: 1, flexWrap: 'nowrap'}}>
      {tokens.map((tk, i) => {
        const m = tk.match(/^(\(?)(\d+)\/(\d+)(\)?)$/);
        if (m) {
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center'}}>
              {m[1] ? <span style={{fontSize: tam * 1.1}}>(</span> : null}
              <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontSize: tam * 0.78, color: acento && i === tokens.length - 1 ? acento : color}}>
                <span>{m[2]}</span>
                <span style={{width: '115%', height: Math.max(4, tam * 0.07), background: 'currentColor', borderRadius: 4, margin: `${tam * 0.06}px 0`}} />
                <span>{m[3]}</span>
              </div>
              {m[4] ? <span style={{fontSize: tam * 1.1}}>)</span> : null}
            </div>
          );
        }
        const op = /^[+\-−×÷=→<>≈]$/.test(tk);
        return (
          <span key={i} style={{fontSize: op ? tam * 0.9 : tam, color: op ? C.rojo : acento && i === tokens.length - 1 ? acento : color, fontFamily: op ? FUENTE_TEXTO : FUENTE_TITULO, fontWeight: 900}}>
            {tk.replace('-', '−')}
          </span>
        );
      })}
    </div>
  );
};

/* ───────── Figuras de fracción ───────── */
export type GrupoF = {n: number; color?: string; desde?: number};
export type ItemF = {
  forma: 'barra' | 'circulo' | 'rect';
  partes: number;
  /** Grupos de partes coloreadas, en orden (cada uno puede aparecer con la voz). */
  grupos?: GrupoF[];
  /** Solo rect: número de filas y filas rayadas (modelo de área de la multiplicación). */
  filas?: number;
  pintaFila?: {n: number; desde?: number};
  /** Cuántas figuras (enteros) dibujar; por defecto las necesarias para los grupos. */
  figuras?: number;
  etiqueta?: string;
  desde?: number;
  /** Operador que va antes de esta figura («+», «=», «→»). */
  op?: string;
};

const visibles = (grupos: GrupoF[], s: number, desde: number) => {
  const out: {color: string; p: number}[] = [];
  grupos.forEach((g, gi) => {
    const d = g.desde ?? desde;
    for (let k = 0; k < g.n; k++) {
      const t0 = d + k * 0.12;
      out.push({color: colorF(g.color, gi), p: Math.max(0, Math.min(1, (s - t0) / 0.25))});
    }
  });
  return out;
};

const Barra: React.FC<{partes: number; celdas: {color: string; p: number}[]; ancho: number; alto: number}> = ({partes, celdas, ancho, alto}) => (
  <svg width={ancho} height={alto} viewBox={`0 0 ${ancho} ${alto}`} style={{overflow: 'visible'}}>
    <rect x={3} y={3} width={ancho - 6} height={alto - 6} rx={14} fill="#fff" stroke={T} strokeWidth={6} />
    {Array.from({length: partes}, (_, i) => {
      const w = (ancho - 6) / partes;
      const c = celdas[i];
      return (
        <g key={i}>
          {c ? <rect x={3 + i * w} y={3} width={w} height={alto - 6} fill={c.color} opacity={c.p} rx={i === 0 || i === partes - 1 ? 12 : 0} /> : null}
          {i > 0 ? <line x1={3 + i * w} y1={3} x2={3 + i * w} y2={alto - 3} stroke={T} strokeWidth={5} /> : null}
        </g>
      );
    })}
    <rect x={3} y={3} width={ancho - 6} height={alto - 6} rx={14} fill="none" stroke={T} strokeWidth={6} />
  </svg>
);

const Circulo: React.FC<{partes: number; celdas: {color: string; p: number}[]; tam: number}> = ({partes, celdas, tam}) => {
  const r = tam / 2 - 5;
  const c = tam / 2;
  const punto = (a: number) => [c + r * Math.sin(a), c - r * Math.cos(a)];
  return (
    <svg width={tam} height={tam} viewBox={`0 0 ${tam} ${tam}`} style={{overflow: 'visible'}}>
      <circle cx={c} cy={c} r={r} fill="#fff" stroke={T} strokeWidth={6} />
      {Array.from({length: partes}, (_, i) => {
        const a0 = (i / partes) * 2 * Math.PI;
        const a1 = ((i + 1) / partes) * 2 * Math.PI;
        const [x0, y0] = punto(a0);
        const [x1, y1] = punto(a1);
        const cel = celdas[i];
        const grande = a1 - a0 > Math.PI ? 1 : 0;
        return cel ? (
          partes === 1 ? (
            <circle key={i} cx={c} cy={c} r={r} fill={cel.color} opacity={cel.p} />
          ) : (
            <path key={i} d={`M${c} ${c} L${x0} ${y0} A${r} ${r} 0 ${grande} 1 ${x1} ${y1}Z`} fill={cel.color} opacity={cel.p} />
          )
        ) : null;
      })}
      {partes > 1
        ? Array.from({length: partes}, (_, i) => {
            const [x, y] = punto((i / partes) * 2 * Math.PI);
            return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke={T} strokeWidth={5} />;
          })
        : null}
      <circle cx={c} cy={c} r={r} fill="none" stroke={T} strokeWidth={6} />
    </svg>
  );
};

const Rect: React.FC<{cols: number; filas: number; pintaCol: {n: number; p: number}; pintaFila: {n: number; p: number}; tam: number}> = ({cols, filas, pintaCol, pintaFila, tam}) => {
  const w = (tam - 6) / cols;
  const h = (tam - 6) / filas;
  return (
    <svg width={tam} height={tam} viewBox={`0 0 ${tam} ${tam}`} style={{overflow: 'visible'}}>
      <rect x={3} y={3} width={tam - 6} height={tam - 6} fill="#fff" />
      {Array.from({length: cols * filas}, (_, k) => {
        const i = k % cols;
        const j = Math.floor(k / cols);
        const enCol = i < pintaCol.n;
        const enFila = j < pintaFila.n;
        const cruce = enCol && enFila && pintaFila.p > 0.5;
        return (
          <g key={k}>
            {enCol ? <rect x={3 + i * w} y={3 + j * h} width={w} height={h} fill={C.amarillo} opacity={pintaCol.p} /> : null}
            {enFila ? <rect x={3 + i * w} y={3 + j * h} width={w} height={h} fill={C.turquesa} opacity={pintaFila.p * (cruce ? 0.0 : 0.75)} /> : null}
            {cruce ? <rect x={3 + i * w} y={3 + j * h} width={w} height={h} fill={C.verde} opacity={Math.min(1, (pintaFila.p - 0.5) * 2)} /> : null}
          </g>
        );
      })}
      {Array.from({length: cols - 1}, (_, i) => <line key={`c${i}`} x1={3 + (i + 1) * w} y1={3} x2={3 + (i + 1) * w} y2={tam - 3} stroke={T} strokeWidth={4} />)}
      {Array.from({length: filas - 1}, (_, j) => <line key={`f${j}`} x1={3} y1={3 + (j + 1) * h} x2={tam - 3} y2={3 + (j + 1) * h} stroke={T} strokeWidth={4} />)}
      <rect x={3} y={3} width={tam - 6} height={tam - 6} fill="none" stroke={T} strokeWidth={6} rx={8} />
    </svg>
  );
};

export const FiguraFraccion: React.FC<{it: ItemF; desde: number; tam: number}> = ({it, desde, tam}) => {
  const s = useSegundos();
  const d = it.desde ?? desde;
  if (it.forma === 'rect') {
    const g = it.grupos?.[0];
    const pCol = g ? Math.max(0, Math.min(1, (s - (g.desde ?? d)) / 0.4)) : 0;
    const pf = it.pintaFila;
    const pFila = pf ? Math.max(0, Math.min(1, (s - (pf.desde ?? d)) / 0.4)) : 0;
    return <Rect cols={it.partes} filas={it.filas ?? 1} pintaCol={{n: g?.n ?? 0, p: pCol}} pintaFila={{n: pf?.n ?? 0, p: pFila}} tam={tam} />;
  }
  const celdas = visibles(it.grupos ?? [], s, d);
  const total = Math.max(it.figuras ?? 1, Math.ceil(celdas.length / it.partes) || 1);
  const porFigura = Array.from({length: total}, (_, f) => celdas.slice(f * it.partes, (f + 1) * it.partes));
  const gap = 24;
  if (it.forma === 'barra') {
    const ancho = total > 1 ? (tam * 1.7 - gap * (total - 1)) / total : tam * 1.7;
    return (
      <div style={{display: 'flex', flexDirection: total > 2 ? 'column' : 'row', gap}}>
        {porFigura.map((cs, f) => (
          <Barra key={f} partes={it.partes} celdas={cs} ancho={total > 2 ? tam * 1.7 : ancho} alto={Math.min(150, tam * 0.36)} />
        ))}
      </div>
    );
  }
  const t = total > 1 ? Math.min(tam, (tam * 1.9 - gap * (total - 1)) / total) : tam;
  return (
    <div style={{display: 'flex', gap}}>
      {porFigura.map((cs, f) => (
        <Circulo key={f} partes={it.partes} celdas={cs} tam={t} />
      ))}
    </div>
  );
};

/* ───────── Bloque «fracciones»: una o varias figuras con operadores y etiqueta ───────── */
export const FraccionesA: React.FC<{titulo?: string; items: ItemF[]; nota?: {texto: string; desde?: number}; desde: number; W: number; H: number}> = ({titulo, items, nota, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const n = items.length;
  const hayBarras = items.some((it) => it.forma === 'barra');
  const ops = items.filter((it) => it.op).length;
  const disponible = W - 40 - ops * 90 - (n - 1) * 30;
  const tamBase = Math.min(H - (titulo ? 330 : 230) - (nota ? 90 : 0), hayBarras ? disponible / n / 1.75 : disponible / n, n === 1 ? 460 : 380);
  const pT = entrada(s, fps, desde, 170);
  const pN = nota ? entrada(s, fps, nota.desde ?? desde + 1, 170) : 0;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
      {titulo ? (
        <div style={{transform: `scale(${pT})`}}>
          <TextoMarca texto={titulo} tam={Math.min(76, Math.floor((W - 80) / (titulo.length * 0.56)))} color="#fff" />
        </div>
      ) : null}
      <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
        {items.map((it, i) => {
          const d = it.desde ?? desde + i * 0.4;
          const p = entrada(s, fps, d, 170);
          return (
            <React.Fragment key={i}>
              {it.op ? (
                <div style={{opacity: Math.min(1, p * 2), transform: `scale(${p})`}}>
                  <TextoMarca texto={it.op} tam={96} color={C.amarillo} />
                </div>
              ) : null}
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: Math.min(1, p * 1.6), transform: `scale(${0.7 + 0.3 * p})`}}>
                <FiguraFraccion it={it} desde={d} tam={tamBase} />
                {it.etiqueta ? (
                  <div style={{background: '#fff', border: `5px solid ${T}`, borderRadius: 22, padding: '10px 24px', boxShadow: `0 7px 0 ${T}`}}>
                    <Expresion expr={it.etiqueta} tam={58} />
                  </div>
                ) : null}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {nota ? (
        <div style={{opacity: Math.min(1, pN * 1.5), transform: `scale(${0.7 + 0.3 * pN})`, background: C.amarillo, border: `5px solid ${T}`, borderRadius: 999, padding: '10px 34px', boxShadow: `0 7px 0 ${T}`, fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 40, color: T}}>
          {nota.texto}
        </div>
      ) : null}
    </div>
  );
};

/* ───────── Bloque «operacion»: cuentas paso a paso con fracciones apiladas ───────── */
export const OperacionA: React.FC<{titulo?: string; pasos: {expr: string; desde?: number; nota?: string; color?: string}[]; desde: number; W: number; H: number}> = ({titulo, pasos, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const largo = Math.max(...pasos.map((p) => p.expr.replace(/\d+\/\d+/g, 'ab').length + (p.nota ? p.nota.length * 0.45 : 0)));
  const tam = Math.max(46, Math.min(96, (W - 160) / (largo * 0.62), (H - (titulo ? 230 : 120)) / (pasos.length * 1.75)));
  const pT = entrada(s, fps, desde, 170);
  const visiblesN = pasos.filter((p, i) => s >= (p.desde ?? desde + i * 0.8) - 0.05).length;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
      {titulo ? (
        <div style={{transform: `scale(${pT})`}}>
          <TextoMarca texto={titulo} tam={Math.min(72, Math.floor((W - 80) / (titulo.length * 0.56)))} color="#fff" />
        </div>
      ) : null}
      <div style={{background: '#fff', border: `6px solid ${T}`, borderRadius: 30, boxShadow: `0 10px 0 ${T}`, padding: '26px 44px', display: 'flex', flexDirection: 'column', gap: tam * 0.35, alignItems: 'flex-start', opacity: Math.min(1, pT * 1.5)}}>
        {pasos.map((p, i) => {
          const d = p.desde ?? desde + i * 0.8;
          const e = entrada(s, fps, d, 180);
          if (s < d - 0.05) return <div key={i} style={{height: tam * 1.6}} />;
          const ultimo = i === visiblesN - 1;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, opacity: Math.min(1, e * 1.6) * (ultimo ? 1 : 0.55), transform: `translateX(${(1 - e) * 50}px)`}}>
              <Expresion expr={p.expr} tam={tam} color={p.color ? colorF(p.color, 0) : T} />
              {p.nota ? (
                <span style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: tam * 0.42, color: '#5B6478', maxWidth: 520}}>{p.nota}</span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
