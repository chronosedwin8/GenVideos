import React from 'react';
import {useVideoConfig} from 'remotion';
import '../comun/fuentes';
import {entrada, progreso, useSegundos} from '../comun/tiempo';
import {Icono} from '../comun/medios/Medio';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from './tema';
import type {ElementoDiagrama} from './motor-tipos';

/*
 * Bloque «diagrama» (temporada 9, estilo blueprint): primitivas SVG sobre un lienzo de 1000×600 que se dibujan solas
 * (trazo que avanza) en su cue `desde`. Sirve para triángulos con cotas, circuitos, rayos de luz, ondas, hexágonos…
 * Colores: blanco (por defecto), cian (lo que se resalta), amarillo (resultados), rojo, verde.
 */

export const FUENTE_MONO = 'JetBrains Mono';
/** Fondo de la escena: en fondos claros el diagrama se dibuja sobre una lámina azul (si no, el blanco no se lee). */
export const FondoDiagrama = React.createContext<string | undefined>(undefined);
const FONDOS_CLAROS = new Set(['claro', 'cuarto']);
const COLORES: Record<string, string> = {blanco: '#F4F8FF', cian: C.cian, amarillo: C.amarillo, rojo: '#FF6B6B', verde: '#7CFF8A', naranja: C.naranja};
const col = (c?: string) => COLORES[c ?? 'blanco'] ?? c ?? COLORES.blanco;
type P = [number, number];
type ElR = ElementoDiagrama & {desde?: number};

const Trazo: React.FC<{d: string; color: string; grosor: number; p: number; punteado?: boolean; relleno?: string}> = ({d, color, grosor, p, punteado, relleno}) => (
  <>
    {relleno ? <path d={d} fill={relleno} opacity={0.18 * p} stroke="none" /> : null}
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={punteado ? '0.02 0.015' : '1 1'}
      strokeDashoffset={punteado ? 0 : 1 - p}
      opacity={punteado ? p : 1}
    />
  </>
);

const flechaPunta = (de: P, a: P, tam = 18) => {
  const ang = Math.atan2(a[1] - de[1], a[0] - de[0]);
  const p1: P = [a[0] - tam * Math.cos(ang - 0.45), a[1] - tam * Math.sin(ang - 0.45)];
  const p2: P = [a[0] - tam * Math.cos(ang + 0.45), a[1] - tam * Math.sin(ang + 0.45)];
  return `M${p1[0]} ${p1[1]} L${a[0]} ${a[1]} L${p2[0]} ${p2[1]}`;
};

const Elemento: React.FC<{el: ElR}> = ({el}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const t0 = el.desde ?? 0;
  if (s < t0 - 0.02) return null;
  const p = progreso(s, t0, 0.7);
  const c = col(el.color);
  const g = el.grosor ?? 4;
  switch (el.e) {
    case 'linea': {
      const d = `M${el.de[0]} ${el.de[1]} L${el.a[0]} ${el.a[1]}`;
      return (
        <g>
          <Trazo d={d} color={c} grosor={g} p={p} punteado={el.punteado} />
          {el.flecha && p > 0.9 ? <path d={flechaPunta(el.de, el.a)} fill="none" stroke={c} strokeWidth={g} strokeLinecap="round" /> : null}
        </g>
      );
    }
    case 'poli': {
      const d = el.puntos.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ') + (el.cerrado ? ' Z' : '');
      return <Trazo d={d} color={c} grosor={g} p={p} punteado={el.punteado} relleno={el.relleno ? c : undefined} />;
    }
    case 'circulo': {
      const [x, y] = el.c;
      const d = `M${x + el.r} ${y} A${el.r} ${el.r} 0 1 1 ${x - el.r} ${y} A${el.r} ${el.r} 0 1 1 ${x + el.r} ${y}`;
      return <Trazo d={d} color={c} grosor={g} p={p} punteado={el.punteado} relleno={el.relleno ? c : undefined} />;
    }
    case 'arco': {
      // Ángulos en grados, 0 = derecha, positivos hacia ARRIBA (como en la clase de geometría).
      const [x, y] = el.c;
      const r1 = (-el.de * Math.PI) / 180;
      const r2 = (-el.a * Math.PI) / 180;
      const q1: P = [x + el.r * Math.cos(r1), y + el.r * Math.sin(r1)];
      const q2: P = [x + el.r * Math.cos(r2), y + el.r * Math.sin(r2)];
      const grande = Math.abs(el.a - el.de) > 180 ? 1 : 0;
      const barrido = el.a > el.de ? 0 : 1;
      const d = `M${q1[0]} ${q1[1]} A${el.r} ${el.r} 0 ${grande} ${barrido} ${q2[0]} ${q2[1]}`;
      const medio = (-(el.de + el.a) / 2 * Math.PI) / 180;
      return (
        <g>
          <Trazo d={d} color={c} grosor={g} p={p} />
          {el.texto ? (
            <text x={x + (el.r + 34) * Math.cos(medio)} y={y + (el.r + 34) * Math.sin(medio) + 10} fill={c} fontFamily={FUENTE_MONO} fontWeight={700} fontSize={30} textAnchor="middle" opacity={p}>
              {el.texto}
            </text>
          ) : null}
        </g>
      );
    }
    case 'cota': {
      // Línea de cota con topes y texto centrado, desplazada `separa` px en perpendicular.
      const sep = el.separa ?? 0;
      const ang = Math.atan2(el.a[1] - el.de[1], el.a[0] - el.de[0]);
      const nx = -Math.sin(ang) * sep;
      const ny = Math.cos(ang) * sep;
      const a: P = [el.de[0] + nx, el.de[1] + ny];
      const b: P = [el.a[0] + nx, el.a[1] + ny];
      const tope = (q: P) => `M${q[0] - Math.sin(ang) * 12} ${q[1] + Math.cos(ang) * 12} L${q[0] + Math.sin(ang) * 12} ${q[1] - Math.cos(ang) * 12}`;
      const mx = (a[0] + b[0]) / 2;
      const my = (a[1] + b[1]) / 2;
      return (
        <g>
          <Trazo d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} color={c} grosor={2.5} p={p} />
          <path d={tope(a) + ' ' + tope(b)} stroke={c} strokeWidth={2.5} opacity={p} />
          {p > 0.9 ? <path d={flechaPunta(b, a, 14) + ' ' + flechaPunta(a, b, 14)} fill="none" stroke={c} strokeWidth={2.5} /> : null}
          <g opacity={p}>
            <rect x={mx - el.texto.length * 9.5 - 10} y={my - 22} width={el.texto.length * 19 + 20} height={40} rx={8} fill="#164A99" />
            <text x={mx} y={my + 10} fill={c} fontFamily={FUENTE_MONO} fontWeight={700} fontSize={30} textAnchor="middle">
              {el.texto}
            </text>
          </g>
        </g>
      );
    }
    case 'texto': {
      const k = entrada(s, fps, t0, 220);
      return (
        <text x={el.en[0]} y={el.en[1]} fill={c} fontFamily={el.tam && el.tam >= 44 ? FUENTE_TITULO : FUENTE_MONO} fontWeight={700} fontSize={el.tam ?? 32} textAnchor={el.ancla ?? 'middle'} opacity={k}>
          {el.texto}
        </text>
      );
    }
    case 'onda': {
      const n = 160;
      const pts: string[] = [];
      for (let i = 0; i <= n; i++) {
        const x = el.de[0] + (el.ancho * i) / n;
        const y = el.de[1] - el.amp * Math.sin(((2 * Math.PI * el.ciclos * i) / n) + ((el.fase ?? 0) * Math.PI) / 180);
        pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return <Trazo d={pts.join(' ')} color={c} grosor={g} p={p} punteado={el.punteado} />;
    }
    case 'icono': {
      const k = entrada(s, fps, t0, 200);
      const tam = el.tam ?? 90;
      return (
        <foreignObject x={el.en[0] - tam / 2} y={el.en[1] - tam / 2} width={tam} height={tam} opacity={k}>
          <div style={{transform: `scale(${0.4 + 0.6 * k})`}}>
            <Icono v={el.icono} tam={tam} color="#F4F8FF" />
          </div>
        </foreignObject>
      );
    }
    default:
      return null;
  }
};

export const DiagramaA: React.FC<{titulo?: string; elementos: ElR[]; alto?: number; desde: number; W: number; H: number}> = ({titulo, elementos, alto, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const k = entrada(s, fps, desde, 200);
  const h = Math.min(H - (titulo ? 80 : 0), alto ?? H);
  const placa = FONDOS_CLAROS.has(React.useContext(FondoDiagrama) ?? '');
  const w = Math.min(W - (placa ? 60 : 0), (h * 1000) / 600);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: k, ...(placa ? {background: 'linear-gradient(#1E5BB8, #164A99)', borderRadius: 28, padding: '18px 30px 26px', boxShadow: '0 10px 0 rgba(14,49,112,0.35)'} : {})}}>
      {titulo ? (
        <div style={{fontFamily: FUENTE_TITULO, fontSize: 56, color: '#fff', textShadow: '0 4px 0 #0E3170', letterSpacing: 1}}>{titulo}</div>
      ) : null}
      <svg viewBox="0 0 1000 600" width={w} height={(w * 600) / 1000} style={{overflow: 'visible', fontFamily: FUENTE_TEXTO}}>
        {elementos.map((el, i) => (
          <Elemento key={i} el={{...el, desde: (el.desde as number | undefined) ?? desde}} />
        ))}
      </svg>
    </div>
  );
};
