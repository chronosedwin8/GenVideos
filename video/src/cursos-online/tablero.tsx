// Cursos online (@solucionarioclick): piezas del estilo «tablero».
// Toda la matemática se dibuja con KaTeX (nunca texto plano) para que la simbología sea exacta.
import React, {useEffect, useId, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {loadFont as cargarKalam} from '@remotion/google-fonts/Kalam';
import {loadFont as cargarNunito} from '@remotion/google-fonts/Nunito';

export const FUENTE_TITULO = cargarKalam('normal', {weights: ['400', '700'], subsets: ['latin']}).fontFamily;
export const FUENTE_TEXTO = cargarNunito('normal', {weights: ['600', '800'], subsets: ['latin']}).fontFamily;

export const CO = {
  tablero: '#1E3B2F',
  tablero2: '#18322A',
  madera: '#7A5230',
  tiza: '#F3F1E7',
  amarillo: '#FFD84D',
  naranja: '#F5A623',
  rojo: '#D7261E',
  rojoTiza: '#FF7A6B',
  celeste: '#8FD3FF',
  verde: '#9BE59B',
};

/** Espera a que las fuentes de KaTeX estén cargadas antes de tomar el fotograma. */
const useFuentesKatex = () => {
  const [h] = useState(() => delayRender('Fuentes KaTeX'));
  useEffect(() => {
    const familias = ['KaTeX_Main', 'KaTeX_Math', 'KaTeX_Size1', 'KaTeX_Size2', 'KaTeX_AMS'];
    Promise.all(familias.flatMap((f) => [document.fonts.load(`40px ${f}`), document.fonts.load(`italic 40px ${f}`)]))
      .then(() => document.fonts.ready)
      .then(() => continueRender(h))
      .catch(() => continueRender(h));
  }, [h]);
};

/** Una expresión LaTeX renderizada con KaTeX. throwOnError: un error de sintaxis detiene el render (nunca se muestra mal). */
export const Tex: React.FC<{tex: string; tam?: number; color?: string; bloque?: boolean; style?: React.CSSProperties}> = ({
  tex,
  tam = 56,
  color = CO.tiza,
  bloque = false,
  style,
}) => {
  useFuentesKatex();
  const html = React.useMemo(() => katex.renderToString(tex, {displayMode: bloque, throwOnError: true, strict: 'error', output: 'html'}), [tex, bloque]);
  return <span style={{fontSize: tam, color, lineHeight: 1.25, whiteSpace: 'nowrap', display: 'inline-block', ...style}} dangerouslySetInnerHTML={{__html: html}} />;
};

/** Fondo de pizarra verde con grano de tiza y borrones suaves. */
export const FondoTablero: React.FC<{marco?: boolean; children?: React.ReactNode}> = ({marco = true, children}) => (
  <AbsoluteFill style={{background: CO.madera}}>
    <AbsoluteFill
      style={{
        inset: marco ? 22 : 0,
        borderRadius: marco ? 10 : 0,
        overflow: 'hidden',
        background: `radial-gradient(ellipse at 30% 25%, #26493A 0%, ${CO.tablero} 45%, ${CO.tablero2} 100%)`,
        boxShadow: 'inset 0 0 120px rgba(0,0,0,0.55)',
      }}
    >
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.16}}>
        <filter id="grano">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grano)" />
      </svg>
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.07}}>
        <filter id="borron">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves={3} seed={3} />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.5" />
        </filter>
        <rect width="100%" height="100%" filter="url(#borron)" />
      </svg>
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);

/** Revela su contenido de izquierda a derecha (p de 0 a 1), como si la tiza lo escribiera. */
export const Escribir: React.FC<{p: number; children: React.ReactNode}> = ({p, children}) => (
  <div style={{clipPath: `inset(-20% ${Math.max(0, 100 - p * 100)}% -20% -2%)`}}>{children}</div>
);

/** Texto con matemática en línea: lo que va entre $…$ se dibuja con KaTeX (las variables nunca van en texto plano). */
export const TextoMixto: React.FC<{texto: string; tam: number; color: string}> = ({texto, tam, color}) => {
  const partes = texto.split(/(\$[^$]+\$)/g);
  const esTex = (p: string) => p.startsWith('$') && p.endsWith('$') && p.length > 1;
  const salida: React.ReactNode[] = [];
  for (let i = 0; i < partes.length; i++) {
    const parte = partes[i];
    if (esTex(parte)) {
      // La puntuación que sigue a una fórmula viaja con ella: nunca queda sola al comienzo de la línea siguiente.
      const sig = partes[i + 1] ?? '';
      const punt = /^[.,;:)»”!?]+/.exec(sig)?.[0] ?? '';
      if (punt) partes[i + 1] = sig.slice(punt.length);
      salida.push(
        <span key={i} style={{whiteSpace: 'nowrap'}}>
          <Tex tex={parte.slice(1, -1)} tam={tam * 1.08} color={color} style={{verticalAlign: 'baseline'}} />
          {punt}
        </span>,
      );
    } else if (parte) salida.push(<span key={i}>{parte}</span>);
  }
  return <>{salida}</>;
};

/** Rótulo de caja: Teorema, Definición, Corolario, Paso 3… Sin mayúsculas forzadas: cambiarían «k» por «K». */
export const Rotulo: React.FC<{texto: string; color?: string; tam?: number}> = ({texto, color = CO.naranja, tam = 34}) => (
  <div style={{fontFamily: FUENTE_TITULO, fontWeight: 700, fontSize: tam, color, letterSpacing: 1}}>
    <TextoMixto texto={texto} tam={tam} color={color} />
  </div>
);

/** Nota de justificación al margen (celeste). Las expresiones van entre $…$. */
export const Nota: React.FC<{texto: string; tam?: number}> = ({texto, tam = 30}) => (
  <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 600, fontSize: tam, color: CO.celeste, opacity: 0.95, lineHeight: 1.3}}>
    <TextoMixto texto={texto} tam={tam} color={CO.celeste} />
  </div>
);

/** Un renglón de desarrollo: [igual] [expresión]   nota. El signo = queda en una columna fija. */
export const Renglon: React.FC<{izq?: string; der: string; nota?: string; tam?: number; color?: string; colIzq?: number; anchoNota?: number}> = ({
  izq = '',
  der,
  nota,
  tam = 54,
  color = CO.tiza,
  colIzq = 300,
  anchoNota = 470,
}) => (
  <div style={{display: 'flex', alignItems: 'center', minHeight: tam * 1.75}}>
    <div style={{width: colIzq, textAlign: 'right'}}>{izq ? <Tex tex={izq} tam={tam} color={color} /> : null}</div>
    <div style={{width: tam * 0.25}} />
    <div style={{flex: 1, minWidth: 0}}>
      <Tex tex={der} tam={tam} color={color} />
    </div>
    {nota ? (
      <div style={{width: anchoNota, flex: 'none', paddingLeft: 24, borderLeft: `2px dashed ${CO.celeste}55`}}>
        <Nota texto={nota} />
      </div>
    ) : null}
  </div>
);

export type PuntoG = {
  x: number;
  y: number;
  tex: string;
  color: string;
  lado?: 'izq' | 'der' | 'arriba' | 'abajo';
  /** Centro de la etiqueta en unidades del plano; si se da, se dibuja una línea guía desde el punto. */
  en?: [number, number];
  /** Opacidad (0–1): permite que cada punto aparezca en su momento. */
  op?: number;
};

/** Curva paramétrica (x(t), y(t)): elipses y otras curvas que no son funciones de x. */
export type Parametrica = {x: (t: number) => number; y: (t: number) => number; t0: number; t1: number};

/** Segmento en unidades del plano (radios focales, catetos, rectas auxiliares). */
export type SegmentoG = {de: [number, number]; a: [number, number]; color: string; op?: number; discontinua?: boolean; grosor?: number; tex?: string; texEn?: [number, number]};

/** Punto que recorre la curva paramétrica en el parámetro t, unido a dos focos, con un rótulo fijo (p. ej. «PF₁ + PF₂ = 6»). */
export type MovilG = {t: number; focos: [[number, number], [number, number]]; tex: string; texEn: [number, number]; op: number};

/** Plano cartesiano en tiza con la curva exacta. p = progreso del trazo (0–1).
 *  Con `param`, la curva es paramétrica y `trazo` es el intervalo de t. Con `igualEscala`, la ventana se amplía
 *  para que una unidad mida lo mismo en x y en y (una circunferencia se ve redonda). */
export const Plano: React.FC<{
  f?: (x: number) => number;
  param?: Parametrica;
  igualEscala?: boolean;
  segmentos?: SegmentoG[];
  movil?: MovilG;
  /** false: no escribe los números de la escala (diagramas de teoría); los rótulos de los puntos se mantienen. */
  numeros?: boolean;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  ancho: number;
  alto: number;
  trazo?: [number, number];
  p?: number;
  puntos?: PuntoG[];
  ejeSimetria?: number;
  pasoY?: number;
  rotX?: string;
  rotY?: string;
  tamNum?: number;
  opEje?: number;
  ejeTex?: string;
  /** Rango: franja sobre el eje y desde `y` hacia arriba, con su rótulo. */
  rango?: {y: number; tex: string; op: number; lado?: 'izq' | 'der'};
}> = ({f, param, igualEscala, segmentos = [], movil, numeros = true, x0: X0, x1: X1, y0: Y0, y1: Y1, ancho, alto, trazo, p = 1, puntos = [], ejeSimetria, pasoY = 1, rotX = 'x', rotY = 'y', tamNum = 24, opEje = 1, ejeTex, rango}) => {
  const uid = useId().replace(/:/g, '');
  const m = 46;
  // Misma escala en los dos ejes: se amplía el rango que sobra, repartido a ambos lados.
  let [x0, x1, y0, y1] = [X0, X1, Y0, Y1];
  if (igualEscala) {
    const ux = (ancho - 2 * m) / (x1 - x0);
    const uy = (alto - 2 * m) / (y1 - y0);
    if (ux > uy) {
      const extra = (ancho - 2 * m) / uy - (x1 - x0);
      [x0, x1] = [x0 - extra / 2, x1 + extra / 2];
    } else {
      const extra = (alto - 2 * m) / ux - (y1 - y0);
      [y0, y1] = [y0 - extra / 2, y1 + extra / 2];
    }
  }
  const sx = (x: number) => m + ((x - x0) / (x1 - x0)) * (ancho - 2 * m);
  const sy = (y: number) => alto - m - ((y - y0) / (y1 - y0)) * (alto - 2 * m);
  const punto = (t: number): [number, number] => (param ? [param.x(t), param.y(t)] : [t, f ? f(t) : 0]);
  const [a, b] = trazo ?? (param ? [param.t0, param.t1] : [x0, x1]);
  const n = param ? 360 : 240;
  const fin = a + (b - a) * p;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const [x, y] = punto(a + ((fin - a) * i) / n);
    pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
  }
  const curva: [number, number][] = [];
  for (let i = 0; i <= 400; i++) {
    const [x, y] = punto(a + ((b - a) * i) / 400);
    if (y >= y0 && y <= y1) curva.push([sx(x), sy(y)]);
  }
  const posMovil = movil && param ? punto(movil.t) : undefined;
  const marcasX: number[] = [];
  for (let x = Math.ceil(x0); x <= Math.floor(x1); x++) marcasX.push(x);
  const marcasY: number[] = [];
  for (let y = Math.ceil(y0 / pasoY) * pasoY; y <= y1; y += pasoY) marcasY.push(y);
  const tiza = CO.tiza;
  return (
    <div style={{position: 'relative', width: ancho, height: alto}}>
      <svg width={ancho} height={alto} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <marker id={`flecha${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={tiza} />
          </marker>
          <clipPath id={`ventana${uid}`}>
            <rect x={m} y={m - 10} width={ancho - 2 * m} height={alto - 2 * m + 10} />
          </clipPath>
        </defs>
        {marcasX.map((x) => (
          <line key={`gx${x}`} x1={sx(x)} x2={sx(x)} y1={sy(y0)} y2={sy(y1)} stroke={tiza} strokeOpacity={0.09} strokeWidth={1.5} />
        ))}
        {marcasY.map((y) => (
          <line key={`gy${y}`} y1={sy(y)} y2={sy(y)} x1={sx(x0)} x2={sx(x1)} stroke={tiza} strokeOpacity={0.09} strokeWidth={1.5} />
        ))}
        <line x1={sx(x0)} x2={sx(x1) + 14} y1={sy(0)} y2={sy(0)} stroke={tiza} strokeWidth={3} markerEnd={`url(#flecha${uid})`} />
        <line x1={sx(0)} x2={sx(0)} y1={sy(y0)} y2={sy(y1) - 14} stroke={tiza} strokeWidth={3} markerEnd={`url(#flecha${uid})`} />
        {marcasX.map((x) => (
          <line key={`tx${x}`} x1={sx(x)} x2={sx(x)} y1={sy(0) - 7} y2={sy(0) + 7} stroke={tiza} strokeWidth={2.5} />
        ))}
        {marcasY.map((y) => (
          <line key={`ty${y}`} y1={sy(y)} y2={sy(y)} x1={sx(0) - 7} x2={sx(0) + 7} stroke={tiza} strokeWidth={2.5} />
        ))}
        {ejeSimetria !== undefined ? (
          <line x1={sx(ejeSimetria)} x2={sx(ejeSimetria)} y1={sy(y0)} y2={sy(y1)} stroke={CO.celeste} strokeWidth={3.5} strokeDasharray="14 10" opacity={opEje} />
        ) : null}
        {segmentos.map((g, i) => (
          <line key={`s${i}`} x1={sx(g.de[0])} y1={sy(g.de[1])} x2={sx(g.a[0])} y2={sy(g.a[1])} stroke={g.color} strokeWidth={g.grosor ?? 4} strokeOpacity={g.op ?? 1} strokeDasharray={g.discontinua ? '12 9' : undefined} strokeLinecap="round" />
        ))}
        <polyline points={pts.join(' ')} fill="none" stroke={tiza} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" clipPath={`url(#ventana${uid})`} />
        {movil && posMovil ? (
          <g opacity={movil.op}>
            <line x1={sx(posMovil[0])} y1={sy(posMovil[1])} x2={sx(movil.focos[0][0])} y2={sy(movil.focos[0][1])} stroke={CO.naranja} strokeWidth={4.5} strokeLinecap="round" />
            <line x1={sx(posMovil[0])} y1={sy(posMovil[1])} x2={sx(movil.focos[1][0])} y2={sy(movil.focos[1][1])} stroke={CO.celeste} strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={sx(posMovil[0])} cy={sy(posMovil[1])} r={12} fill={CO.verde} stroke={CO.tablero} strokeWidth={3} />
          </g>
        ) : null}
        {rango ? (
          <line x1={sx(0)} x2={sx(0)} y1={sy(rango.y)} y2={sy(y1) - 4} stroke={CO.amarillo} strokeWidth={12} strokeOpacity={0.55 * rango.op} strokeLinecap="round" />
        ) : null}
        {puntos.map((q, i) =>
          q.en ? (
            <line key={`g${i}`} x1={sx(q.x)} y1={sy(q.y)} x2={sx(q.en[0])} y2={sy(q.en[1])} stroke={q.color} strokeWidth={2} strokeOpacity={0.7 * (q.op ?? 1)} strokeDasharray="4 5" />
          ) : null,
        )}
        {puntos.map((q, i) => (
          <circle key={i} cx={sx(q.x)} cy={sy(q.y)} r={11 * (0.6 + 0.4 * (q.op ?? 1))} fill={q.color} stroke={CO.tablero} strokeWidth={3} opacity={q.op ?? 1} />
        ))}
      </svg>
      {/* Números de la escala (KaTeX, para que el signo menos sea el real) */}
      {numeros && marcasX.filter((x) => x !== 0 && !puntos.some((q) => q.y === 0 && q.x === x)).map((x) => (
        <div key={`nx${x}`} style={{position: 'absolute', left: sx(x), top: sy(0) + 12, transform: 'translateX(-50%)'}}>
          <Tex tex={`${x}`} tam={tamNum} />
        </div>
      ))}
      {/* El número del extremo superior no se escribe: coincide con la flecha y el rótulo del eje. */}
      {numeros && marcasY.filter((y) => y !== 0 && y < y1 - 1e-9 && !puntos.some((q) => q.x === 0 && q.y === y)).map((y) => {
        // Cada número va del lado del eje y que la curva deja libre (izquierda por defecto); si ambos chocan, se omite.
        const anchoN = tamNum * (0.62 * String(y).length + 0.4);
        const choca = (izq: number, der: number) =>
          curva.some(([px, py]) => px >= izq - 6 && px <= der + 6 && Math.abs(py - sy(y)) <= tamNum * 0.75);
        const lado = !choca(sx(0) - 14 - anchoN, sx(0) - 8) ? 'izq' : !choca(sx(0) + 8, sx(0) + 14 + anchoN) ? 'der' : null;
        if (!lado) return null;
        return (
          <div key={`ny${y}`} style={{position: 'absolute', left: lado === 'izq' ? sx(0) - 14 : sx(0) + 14, top: sy(y), transform: lado === 'izq' ? 'translate(-100%, -50%)' : 'translateY(-50%)'}}>
            <Tex tex={`${y}`} tam={tamNum} />
          </div>
        );
      })}
      {numeros ? (
        <div style={{position: 'absolute', left: sx(0) - 16, top: sy(0) + 8, transform: 'translateX(-100%)'}}>
          <Tex tex="0" tam={tamNum} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: sx(x1) + 18, top: sy(0) - 24}}>
        <Tex tex={rotX} tam={tamNum + 10} />
      </div>
      <div style={{position: 'absolute', left: sx(0) - 18, top: sy(y1) - 30, transform: 'translate(-100%, -50%)'}}>
        <Tex tex={rotY} tam={tamNum + 10} />
      </div>
      {ejeSimetria !== undefined && ejeTex ? (
        <div style={{position: 'absolute', left: sx(ejeSimetria) + 14, top: sy(y1) - 6, opacity: opEje, whiteSpace: 'nowrap'}}>
          <Tex tex={ejeTex} tam={tamNum + 6} color={CO.celeste} />
        </div>
      ) : null}
      {rango ? (
        <div
          style={{
            position: 'absolute',
            ...(rango.lado === 'izq' ? {right: ancho - sx(0) + tamNum * 2.6} : {left: sx(0) + 22}),
            top: sy(y1) + 30,
            opacity: rango.op,
            whiteSpace: 'nowrap',
            background: `${CO.tablero}E6`,
            borderRadius: 8,
            padding: '0 8px',
          }}
        >
          <Tex tex={rango.tex} tam={tamNum + 6} color={CO.amarillo} />
        </div>
      ) : null}
      {puntos.map((q, i) => {
        if (q.en) {
          return (
            <div key={`r${i}`} style={{position: 'absolute', left: sx(q.en[0]), top: sy(q.en[1]), transform: 'translate(-50%, -50%)', whiteSpace: 'nowrap', background: `${CO.tablero}E6`, borderRadius: 8, padding: '0 6px', opacity: q.op ?? 1}}>
              <Tex tex={q.tex} tam={tamNum + 8} color={q.color} />
            </div>
          );
        }
        const lado = q.lado ?? 'der';
        const t =
          lado === 'izq'
            ? 'translate(calc(-100% - 20px), -50%)'
            : lado === 'arriba'
              ? 'translate(-50%, calc(-100% - 18px))'
              : lado === 'abajo'
                ? 'translate(-50%, 18px)'
                : 'translate(20px, -50%)';
        return (
          <div key={`r${i}`} style={{position: 'absolute', left: sx(q.x), top: sy(q.y), transform: t, whiteSpace: 'nowrap', opacity: q.op ?? 1}}>
            <Tex tex={q.tex} tam={tamNum + 8} color={q.color} />
          </div>
        );
      })}
      {segmentos.map((g, i) =>
        g.tex ? (
          <div
            key={`st${i}`}
            style={{
              position: 'absolute',
              left: sx(g.texEn ? g.texEn[0] : (g.de[0] + g.a[0]) / 2),
              top: sy(g.texEn ? g.texEn[1] : (g.de[1] + g.a[1]) / 2),
              transform: 'translate(-50%, -50%)',
              whiteSpace: 'nowrap',
              opacity: g.op ?? 1,
              background: `${CO.tablero}E6`,
              borderRadius: 8,
              padding: '0 6px',
            }}
          >
            <Tex tex={g.tex} tam={tamNum + 8} color={g.color} />
          </div>
        ) : null,
      )}
      {movil && posMovil ? (
        <>
          <div style={{position: 'absolute', left: sx(posMovil[0]), top: sy(posMovil[1]), transform: 'translate(-50%, calc(-100% - 14px))', opacity: movil.op}}>
            <Tex tex="P" tam={tamNum + 8} color={CO.verde} />
          </div>
          <div style={{position: 'absolute', left: sx(movil.texEn[0]), top: sy(movil.texEn[1]), transform: 'translate(-50%, -50%)', whiteSpace: 'nowrap', opacity: movil.op, background: `${CO.tablero}E6`, borderRadius: 8, padding: '2px 10px'}}>
            <Tex tex={movil.tex} tam={tamNum + 10} color={CO.verde} />
          </div>
        </>
      ) : null}
    </div>
  );
};

/** Barra inferior discreta de marca. */
export const BarraMarca: React.FC<{tam?: number}> = ({tam = 26}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: tam, color: CO.tiza, opacity: 0.75}}>
    <svg width={tam * 1.6} height={tam * 1.2} viewBox="0 0 64 48">
      <path d="M32 4 L62 18 L32 32 L2 18 Z" fill={CO.naranja} />
      <path d="M14 24 V36 C14 42 50 42 50 36 V24 L32 33 Z" fill={CO.naranja} opacity={0.85} />
    </svg>
    <span>
      Cursos online · <span style={{color: CO.amarillo}}>@solucionarioclick</span>
    </span>
  </div>
);
