// Cursos online (@solucionarioclick): identidad nueva (3 dic 2026).
// Símbolo: tablero con una parábola en tiza, el vértice resaltado y un cursor que le hace clic
// (el «click» de solucionarioclick); el birrete naranja del logo anterior se apoya en el marco.
// La parábola es una Bézier cuadrática: es una parábola exacta, no un trazo a ojo.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CO, FondoTablero, FUENTE_TEXTO, FUENTE_TITULO, Tex} from './tablero';

export const SimboloCO: React.FC<{tam: number; birrete?: boolean; sombra?: boolean}> = ({tam, birrete = true, sombra = true}) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200" style={{overflow: 'visible', filter: sombra ? 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))' : undefined}}>
    <defs>
      <radialGradient id="co-pizarra" cx="35%" cy="30%" r="85%">
        <stop offset="0%" stopColor="#2A5242" />
        <stop offset="60%" stopColor={CO.tablero} />
        <stop offset="100%" stopColor={CO.tablero2} />
      </radialGradient>
      <linearGradient id="co-madera" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9A6A3E" />
        <stop offset="100%" stopColor="#6A4527" />
      </linearGradient>
    </defs>
    {/* Marco y tablero */}
    <rect x={8} y={22} width={184} height={170} rx={30} fill="url(#co-madera)" />
    <rect x={20} y={34} width={160} height={146} rx={20} fill="url(#co-pizarra)" />
    {/* Ejes tenues */}
    <line x1={34} y1={150} x2={168} y2={150} stroke={CO.tiza} strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />
    <line x1={52} y1={168} x2={52} y2={48} stroke={CO.tiza} strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />
    {/* Eje de simetría */}
    <line x1={104} y1={52} x2={104} y2={164} stroke={CO.celeste} strokeWidth={3.5} strokeDasharray="7 7" strokeLinecap="round" />
    {/* Parábola exacta: P0 = (60, 56), P1 = (104, 220), P2 = (148, 56) → vértice (104, 138) */}
    <path d="M 60 56 Q 104 220 148 56" fill="none" stroke={CO.tiza} strokeWidth={9} strokeLinecap="round" />
    {/* Vértice */}
    <circle cx={104} cy={138} r={11} fill={CO.amarillo} stroke={CO.tablero2} strokeWidth={3} />
    {/* Destellos del clic */}
    <g stroke={CO.amarillo} strokeWidth={5} strokeLinecap="round">
      <line x1={84} y1={128} x2={76} y2={124} />
      <line x1={90} y1={116} x2={86} y2={108} />
      <line x1={86} y1={142} x2={77} y2={146} />
    </g>
    {/* Cursor que hace clic en el vértice */}
    <path
      d="M 108 142 L 108 186 L 119 175 L 127 193 L 136 189 L 128 171 L 144 171 Z"
      fill={CO.naranja}
      stroke={CO.tablero2}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {/* Birrete sobre el marco (continuidad con el logo anterior) */}
    {birrete ? (
      <g transform="translate(30 6) rotate(-14)">
        <path d="M 0 22 L 34 8 L 68 22 L 34 36 Z" fill={CO.naranja} stroke={CO.tablero2} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 14 28 L 14 40 C 14 47 54 47 54 40 L 54 28 L 34 36 Z" fill="#D9861A" stroke={CO.tablero2} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 60 25 L 60 44" stroke={CO.amarillo} strokeWidth={3} strokeLinecap="round" />
        <circle cx={60} cy={46} r={3.5} fill={CO.amarillo} />
      </g>
    ) : null}
  </svg>
);

export const Wordmark: React.FC<{tam: number; handle?: boolean; centrado?: boolean; claro?: boolean}> = ({tam, handle = true, centrado = false, claro = false}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: centrado ? 'center' : 'flex-start', lineHeight: 1}}>
    <div style={{fontFamily: FUENTE_TITULO, fontWeight: 700, fontSize: tam, color: claro ? CO.tablero : CO.tiza, letterSpacing: 1, textShadow: claro ? 'none' : '0 4px 12px rgba(0,0,0,0.35)'}}>
      Cursos <span style={{color: CO.naranja}}>online</span>
    </div>
    {handle ? (
      <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: tam * 0.3, color: claro ? '#B8650A' : CO.amarillo, marginTop: tam * 0.12, letterSpacing: 1}}>
        @solucionarioclick
      </div>
    ) : null}
  </div>
);

/** Logo principal (1024×1024, fondo transparente). claro = para usar sobre fondos claros. */
export const LogoCO: React.FC<{claro?: boolean}> = ({claro = true}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 30}}>
    <SimboloCO tam={600} />
    <Wordmark tam={150} centrado claro={claro} />
  </AbsoluteFill>
);

/** Logo horizontal (1600×500, fondo transparente) para cortinillas, descripciones y miniaturas. */
export const LogoHorizontalCO: React.FC<{claro?: boolean}> = ({claro = true}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 40}}>
    <SimboloCO tam={400} />
    <Wordmark tam={170} claro={claro} />
  </AbsoluteFill>
);

/** Avatar de YouTube (800×800): YouTube lo recorta en círculo; el símbolo queda dentro del círculo seguro. */
export const AvatarCO: React.FC = () => (
  <FondoTablero marco={false}>
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 760, height: 760, borderRadius: '50%', border: `14px solid ${CO.naranja}`, position: 'absolute'}} />
      <div style={{marginTop: 10}}>
        <SimboloCO tam={520} />
      </div>
    </AbsoluteFill>
  </FondoTablero>
);

/** Marca de agua de YouTube (150×150 visible; se exporta a 600×600). */
export const MarcaAguaCO: React.FC = () => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
    <SimboloCO tam={560} birrete={false} />
  </AbsoluteFill>
);

const FORMULAS_FONDO: {tex: string; x: number; y: number; tam: number; giro: number}[] = [
  {tex: String.raw`h = -\dfrac{b}{2a}`, x: 90, y: 110, tam: 70, giro: -6},
  {tex: String.raw`(x - h)^2 + (y - k)^2 = r^2`, x: 980, y: 80, tam: 54, giro: 0},
  {tex: String.raw`a^2 + b^2 = c^2`, x: 2020, y: 150, tam: 66, giro: 5},
  {tex: String.raw`x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}`, x: 110, y: 1010, tam: 62, giro: 4},
  {tex: String.raw`\log_a (xy) = \log_a x + \log_a y`, x: 330, y: 1310, tam: 48, giro: 2},
  {tex: String.raw`\dfrac{\operatorname{sen} A}{a} = \dfrac{\operatorname{sen} B}{b}`, x: 2110, y: 960, tam: 56, giro: -4},
  {tex: String.raw`f'(x) = \displaystyle\lim_{h \to 0} \dfrac{f(x+h) - f(x)}{h}`, x: 1430, y: 1230, tam: 50, giro: -2},
];

/** Banner de YouTube (2560×1440). Zona segura para todos los dispositivos: 1546×423 centrada. */
export const BannerCO: React.FC<{zonaSegura?: boolean}> = ({zonaSegura = false}) => (
  <FondoTablero marco={false}>
    {FORMULAS_FONDO.map((f, i) => (
      <div key={i} style={{position: 'absolute', left: f.x, top: f.y, transform: `rotate(${f.giro}deg)`, opacity: 0.22}}>
        <Tex tex={f.tex} tam={f.tam} />
      </div>
    ))}
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 1546, height: 423, display: 'flex', alignItems: 'center', gap: 50, paddingLeft: 40}}>
        <SimboloCO tam={360} />
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          <Wordmark tam={150} handle={false} />
          <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 46, color: CO.tiza}}>
            Cada ejercicio, resuelto <span style={{color: CO.amarillo}}>paso a paso</span> y sin saltos.
          </div>
          <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 34, color: CO.celeste}}>
            Álgebra · Funciones · Geometría analítica · Trigonometría · Cálculo
          </div>
          <div style={{fontFamily: FUENTE_TITULO, fontWeight: 700, fontSize: 38, color: CO.naranja}}>Nuevo ejercicio: lunes y viernes, 5 p. m. (COL)</div>
        </div>
      </div>
    </AbsoluteFill>
    {zonaSegura ? (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 1546, height: 423, border: '6px dashed #ff3b3b'}} />
      </AbsoluteFill>
    ) : null}
  </FondoTablero>
);
