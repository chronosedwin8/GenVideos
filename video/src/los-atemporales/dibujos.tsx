import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FUENTE_TITULO} from './tema';
import type {NombreDibujo} from './motor-tipos';
import {esMedio, FotoMedio, Icono, imagenDe} from '../comun/medios/Medio';

/* Ilustraciones planas propias (viewBox 200×200, contorno de tinta) para las piezas del computador y objetos del aula. */

const T = C.tinta;
const S = 6; // grosor de línea

const Txt: React.FC<{x: number; y: number; t: string; tam?: number; color?: string}> = ({x, y, t, tam = 26, color = '#fff'}) => (
  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily={FUENTE_TITULO} fontSize={tam} fill={color} stroke={T} strokeWidth={tam * 0.16} paintOrder="stroke">
    {t}
  </text>
);

const Aspas: React.FC<{cx: number; cy: number; r: number; giro: number; color?: string}> = ({cx, cy, r, giro, color = '#B8C4D6'}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${giro})`}>
    <circle r={r} fill="#2A3142" stroke={T} strokeWidth={S * 0.8} />
    {[0, 72, 144, 216, 288].map((a) => (
      <path key={a} d={`M0 0 Q${r * 0.55} ${-r * 0.25} ${r * 0.82} ${-r * 0.05} Q${r * 0.5} ${r * 0.25} 0 0Z`} fill={color} stroke={T} strokeWidth={2.5} transform={`rotate(${a})`} />
    ))}
    <circle r={r * 0.2} fill={C.amarillo} stroke={T} strokeWidth={3} />
  </g>
);

const piezas: Record<NombreDibujo, (f: number, etiqueta?: string) => React.ReactNode> = {
  torre: () => (
    <g>
      <rect x={52} y={14} width={96} height={172} rx={12} fill="#4A5468" stroke={T} strokeWidth={S} />
      <rect x={64} y={28} width={72} height={22} rx={5} fill="#2A3142" stroke={T} strokeWidth={4} />
      <circle cx={100} cy={76} r={11} fill={C.cian} stroke={T} strokeWidth={4} />
      {[110, 124, 138, 152, 166].map((y) => (
        <line key={y} x1={70} y1={y} x2={130} y2={y} stroke="#2A3142" strokeWidth={5} strokeLinecap="round" />
      ))}
    </g>
  ),
  monitor: (f) => (
    <g>
      <rect x={14} y={24} width={172} height={116} rx={10} fill="#2A3142" stroke={T} strokeWidth={S} />
      <rect x={26} y={36} width={148} height={92} rx={4} fill={C.turquesa} />
      <circle cx={100} cy={82} r={20 + Math.sin(f / 12) * 3} fill={C.amarillo} stroke={T} strokeWidth={3} />
      <path d="M88 140 L112 140 L118 166 L82 166Z" fill="#4A5468" stroke={T} strokeWidth={S} strokeLinejoin="round" />
      <rect x={56} y={164} width={88} height={14} rx={6} fill="#4A5468" stroke={T} strokeWidth={S} />
    </g>
  ),
  chip: (f, et = 'CPU') => (
    <g>
      {[44, 66, 88, 110, 132, 154].map((p) => (
        <g key={p} stroke={T} strokeWidth={3} fill="#E8C66A">
          <rect x={p - 5} y={14} width={10} height={24} rx={2} />
          <rect x={p - 5} y={162} width={10} height={24} rx={2} />
          <rect x={14} y={p - 5} width={24} height={10} rx={2} />
          <rect x={162} y={p - 5} width={24} height={10} rx={2} />
        </g>
      ))}
      <rect x={34} y={34} width={132} height={132} rx={14} fill="#3B4252" stroke={T} strokeWidth={S} />
      <rect x={54} y={54} width={92} height={92} rx={8} fill="#5B6478" stroke={T} strokeWidth={4} />
      <rect x={54} y={54} width={92} height={92} rx={8} fill={C.cian} opacity={0.25 + 0.2 * Math.abs(Math.sin(f / 15))} />
      <Txt x={100} y={100} t={et} tam={et.length > 3 ? 26 : 34} />
    </g>
  ),
  ram: () => (
    <g>
      <rect x={10} y={62} width={180} height={70} rx={6} fill="#1F8A4C" stroke={T} strokeWidth={S} />
      {[22, 66, 110, 154].map((x) => (
        <rect key={x} x={x} y={72} width={32} height={36} rx={3} fill="#1C1F27" stroke={T} strokeWidth={3} />
      ))}
      {Array.from({length: 17}).map((_, i) => (
        <rect key={i} x={16 + i * 10.3} y={118} width={6} height={12} fill="#F1C232" />
      ))}
      <rect x={96} y={122} width={8} height={12} fill="#fff" />
      <Txt x={100} y={44} t="RAM" tam={32} color={C.amarillo} />
    </g>
  ),
  ssd: () => (
    <g>
      <rect x={30} y={50} width={140} height={100} rx={10} fill="#263043" stroke={T} strokeWidth={S} />
      <rect x={46} y={66} width={108} height={46} rx={6} fill={C.violeta} stroke={T} strokeWidth={4} />
      <Txt x={100} y={89} t="SSD" tam={34} />
      <rect x={60} y={124} width={80} height={12} rx={4} fill="#4A5468" />
    </g>
  ),
  disco: (f) => (
    <g>
      <rect x={30} y={22} width={140} height={156} rx={10} fill="#9AA4B5" stroke={T} strokeWidth={S} />
      <circle cx={100} cy={88} r={54} fill="#D7DEE8" stroke={T} strokeWidth={S} />
      <circle cx={100} cy={88} r={14} fill="#6B7587" stroke={T} strokeWidth={4} transform={`rotate(${f * 6} 100 88)`} />
      <path d="M150 150 L118 98" stroke={T} strokeWidth={10} strokeLinecap="round" />
      <path d="M150 150 L118 98" stroke="#E8C66A" strokeWidth={5} strokeLinecap="round" />
      <circle cx={150} cy={152} r={9} fill="#6B7587" stroke={T} strokeWidth={3} />
    </g>
  ),
  placa: (f) => (
    <g>
      <rect x={10} y={10} width={180} height={180} rx={10} fill="#1F7A45" stroke={T} strokeWidth={S} />
      {[
        'M30 40 H90 V70',
        'M110 30 V60 H170',
        'M30 160 H80 V120',
        'M170 120 H130 V170',
        'M60 100 H40',
        'M150 90 H175',
      ].map((d, i) => (
        <path key={i} d={d} stroke="#F1C232" strokeWidth={4} fill="none" strokeDasharray="200" strokeDashoffset={200 - ((f * 3 + i * 30) % 200)} />
      ))}
      <rect x={72} y={72} width={56} height={56} rx={6} fill="#3B4252" stroke={T} strokeWidth={4} />
      <rect x={140} y={28} width={12} height={70} rx={3} fill="#1C1F27" stroke={T} strokeWidth={3} />
      <rect x={160} y={28} width={12} height={70} rx={3} fill="#1C1F27" stroke={T} strokeWidth={3} />
      <rect x={28} y={136} width={100} height={14} rx={3} fill="#1C1F27" stroke={T} strokeWidth={3} />
    </g>
  ),
  fuente: (f) => (
    <g>
      <rect x={20} y={40} width={160} height={120} rx={10} fill="#5B6478" stroke={T} strokeWidth={S} />
      <Aspas cx={78} cy={100} r={40} giro={f * 9} />
      <rect x={132} y={70} width={32} height={26} rx={4} fill="#1C1F27" stroke={T} strokeWidth={3} />
      <path
        d="M148 140 C140 128 124 130 124 120 C124 112 134 110 140 116 C146 110 156 112 156 120 C156 130 140 132 148 140Z"
        fill={C.rojo}
        stroke={T}
        strokeWidth={3}
        transform={`translate(140 126) scale(${1 + 0.15 * Math.abs(Math.sin(f / 6))}) translate(-140 -126)`}
      />
    </g>
  ),
  gpu: (f) => (
    <g>
      <rect x={8} y={50} width={184} height={92} rx={10} fill="#2A3142" stroke={T} strokeWidth={S} />
      <Aspas cx={58} cy={96} r={34} giro={f * 8} color={C.cian} />
      <Aspas cx={142} cy={96} r={34} giro={-f * 8} color={C.cian} />
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={30 + i * 11} y={142} width={7} height={12} fill="#F1C232" />
      ))}
    </g>
  ),
  ventilador: (f) => (
    <g>
      <rect x={20} y={20} width={160} height={160} rx={18} fill="#3B4252" stroke={T} strokeWidth={S} />
      <Aspas cx={100} cy={100} r={66} giro={f * 12} color="#D7DEE8" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M188 ${70 + i * 30} q 8 -6 0 -12`} stroke={C.cian} strokeWidth={4} fill="none" opacity={0.5 + 0.5 * Math.sin(f / 5 + i)} />
      ))}
    </g>
  ),
  portatil: (f) => (
    <g>
      <rect x={34} y={30} width={132} height={92} rx={8} fill="#2A3142" stroke={T} strokeWidth={S} />
      <rect x={44} y={40} width={112} height={72} rx={3} fill={C.noche} />
      <circle cx={100} cy={76} r={18} fill={C.cian} opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 14))} />
      <path d="M14 132 H186 L176 152 H24Z" fill="#9AA4B5" stroke={T} strokeWidth={S} strokeLinejoin="round" />
      <rect x={82} y={134} width={36} height={6} rx={3} fill="#6B7587" />
    </g>
  ),
  eniac: (f) => (
    <g>
      {[0, 1, 2, 3].map((p) => (
        <g key={p}>
          <rect x={4 + p * 48} y={20} width={44} height={150} rx={4} fill="#3E4A3D" stroke={T} strokeWidth={4} />
          {Array.from({length: 24}).map((_, i) => (
            <circle
              key={i}
              cx={14 + p * 48 + (i % 3) * 12}
              cy={34 + Math.floor(i / 3) * 16}
              r={4}
              fill={(i + p + Math.floor(f / 8)) % 5 === 0 ? C.naranja : '#F7E3B0'}
              stroke={T}
              strokeWidth={1.5}
            />
          ))}
        </g>
      ))}
      {/* personita para la escala */}
      <circle cx={186} cy={150} r={5} fill="#C98B5E" stroke={T} strokeWidth={2} />
      <rect x={182} y={156} width={8} height={16} rx={3} fill={C.rojo} stroke={T} strokeWidth={2} />
      <rect x={0} y={170} width={200} height={10} fill="#6B5A43" />
    </g>
  ),
  semaforo: (f) => (
    <g>
      <rect x={60} y={10} width={80} height={170} rx={18} fill="#2A3142" stroke={T} strokeWidth={S} />
      <circle cx={100} cy={46} r={22} fill={C.rojo} stroke={T} strokeWidth={4} opacity={Math.floor(f / 30) % 3 === 0 ? 1 : 0.45} />
      <circle cx={100} cy={95} r={22} fill={C.amarillo} stroke={T} strokeWidth={4} opacity={Math.floor(f / 30) % 3 === 1 ? 1 : 0.45} />
      <circle cx={100} cy={144} r={22} fill={C.verde} stroke={T} strokeWidth={4} opacity={Math.floor(f / 30) % 3 === 2 ? 1 : 0.45} />
      <rect x={92} y={180} width={16} height={18} fill="#4A5468" stroke={T} strokeWidth={3} />
    </g>
  ),
  pizarra: () => (
    <g>
      <rect x={10} y={30} width={180} height={124} rx={8} fill="#8B5A2B" stroke={T} strokeWidth={S} />
      <rect x={22} y={42} width={156} height={100} rx={4} fill="#1F4D3A" />
      <path d="M40 80 Q70 60 100 82 T160 76" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M44 112 H120" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      <path d="M60 154 L46 192 M140 154 L154 192" stroke={T} strokeWidth={S} strokeLinecap="round" />
    </g>
  ),
  libreta: () => (
    <g>
      <rect x={40} y={16} width={124} height={168} rx={10} fill="#FFF6E0" stroke={T} strokeWidth={S} />
      {[50, 76, 102, 128, 154].map((y) => (
        <line key={y} x1={60} y1={y} x2={148} y2={y} stroke="#9FC5E8" strokeWidth={3} />
      ))}
      {[34, 70, 106, 142, 170].map((y) => (
        <circle key={y} cx={40} cy={y} r={7} fill="#fff" stroke={T} strokeWidth={3} />
      ))}
      <path d="M64 60 L100 60 M64 86 L130 86" stroke={C.rojo} strokeWidth={4} strokeLinecap="round" />
    </g>
  ),
  bombillo: (f) => (
    <g>
      <circle cx={100} cy={80} r={64} fill={C.amarillo} opacity={0.25 + 0.2 * Math.abs(Math.sin(f / 10))} />
      <path d="M100 22 C64 22 44 50 44 78 C44 104 64 116 70 140 H130 C136 116 156 104 156 78 C156 50 136 22 100 22Z" fill={C.amarillo} stroke={T} strokeWidth={S} />
      <rect x={70} y={140} width={60} height={20} rx={4} fill="#9AA4B5" stroke={T} strokeWidth={4} />
      <rect x={78} y={160} width={44} height={16} rx={6} fill="#6B7587" stroke={T} strokeWidth={4} />
      <path d="M84 110 L92 84 L100 104 L108 84 L116 110" stroke={T} strokeWidth={4} fill="none" />
    </g>
  ),
  /* Prototipo internacional del metro (1889): barra de platino e iridio con sección en X, sobre dos rodillos. */
  'metro-barra': (f) => (
    <g>
      <rect x={6} y={150} width={188} height={14} rx={7} fill="#8C6A43" stroke={T} strokeWidth={4} />
      <circle cx={46} cy={142} r={9} fill="#9AA4B5" stroke={T} strokeWidth={3} />
      <circle cx={154} cy={142} r={9} fill="#9AA4B5" stroke={T} strokeWidth={3} />
      <rect x={10} y={112} width={180} height={22} rx={3} fill="#D8DDE6" stroke={T} strokeWidth={S} />
      <rect x={10} y={112} width={180} height={7} fill="#fff" opacity={0.5 + 0.3 * Math.sin(f / 14)} />
      <line x1={22} y1={104} x2={22} y2={142} stroke={C.rojo} strokeWidth={4} />
      <line x1={178} y1={104} x2={178} y2={142} stroke={C.rojo} strokeWidth={4} />
      <g transform="translate(100 52)">
        <path d="M-26 -26 H-10 L0 -10 L10 -26 H26 V-10 L10 0 L26 10 V26 H10 L0 10 L-10 26 H-26 V10 L-10 0 L-26 -10Z" fill="#D8DDE6" stroke={T} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <Txt x={100} y={190} t="1 m" tam={24} color={C.amarillo} />
    </g>
  ),
  /* El «Gran K» (1889): cilindro de platino e iridio bajo dos campanas de vidrio. */
  'gran-k': (f) => (
    <g>
      <rect x={22} y={170} width={156} height={16} rx={6} fill="#6B7587" stroke={T} strokeWidth={4} />
      <path d="M30 170 V58 C30 12 170 12 170 58 V170Z" fill={C.cian} opacity={0.14} stroke={T} strokeWidth={4} />
      <path d="M44 170 V70 C44 30 156 30 156 70 V170Z" fill={C.cian} opacity={0.18} stroke={T} strokeWidth={4} />
      <path d="M60 170 V90 C60 58 140 58 140 90 V170Z" fill={C.cian} opacity={0.22} stroke={T} strokeWidth={4} />
      <ellipse cx={100} cy={124} rx={24} ry={7} fill="#E8ECF2" stroke={T} strokeWidth={3} />
      <path d="M76 124 V160 C76 168 124 168 124 160 V124" fill="#C9CFD9" stroke={T} strokeWidth={4} />
      <ellipse cx={100} cy={124} rx={24} ry={7} fill="#F2F4F8" stroke={T} strokeWidth={3} />
      <rect x={84} y={130} width={6} height={28} rx={3} fill="#fff" opacity={0.55 + 0.3 * Math.sin(f / 12)} />
      <path d="M70 46 Q100 30 130 46" stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
  ),
  /* Balanza de dos platillos que se mece suavemente. */
  balanza: (f) => {
    const a = Math.sin(f / 18) * 4;
    return (
      <g>
        <rect x={92} y={50} width={16} height={120} rx={4} fill="#8C6A43" stroke={T} strokeWidth={4} />
        <rect x={56} y={168} width={88} height={16} rx={6} fill="#8C6A43" stroke={T} strokeWidth={4} />
        <g transform={`rotate(${a} 100 52)`}>
          <rect x={24} y={46} width={152} height={12} rx={6} fill="#B8C4D6" stroke={T} strokeWidth={4} />
          {[36, 164].map((x) => (
            <g key={x} transform={`rotate(${-a} ${x} 56)`}>
              <line x1={x} y1={56} x2={x - 22} y2={110} stroke={T} strokeWidth={3} />
              <line x1={x} y1={56} x2={x + 22} y2={110} stroke={T} strokeWidth={3} />
              <path d={`M${x - 30} 110 H${x + 30} Q${x} 136 ${x - 30} 110Z`} fill={C.amarillo} stroke={T} strokeWidth={4} />
            </g>
          ))}
        </g>
        <circle cx={100} cy={52} r={8} fill={C.rojo} stroke={T} strokeWidth={3} />
      </g>
    );
  },
};

export const Dibujo: React.FC<{nombre: NombreDibujo; tam: number; etiqueta?: string; style?: React.CSSProperties}> = ({nombre, tam, etiqueta, style}) => {
  const f = useCurrentFrame();
  return (
    <svg width={tam} height={tam} viewBox="0 0 200 200" style={{overflow: 'visible', ...style}}>
      {piezas[nombre](f, etiqueta)}
    </svg>
  );
};

/** Dibujo SVG propio, ícono/foto de la biblioteca abierta ('fluent-emoji:robot', 'img:eniac') o emoji, del mismo tamaño. */
export const FiguraVista: React.FC<{icono?: string; dibujo?: NombreDibujo; etiqueta?: string; tam: number}> = ({icono, dibujo, etiqueta, tam}) =>
  dibujo ? (
    <Dibujo nombre={dibujo} tam={tam} etiqueta={etiqueta} />
  ) : icono && imagenDe(icono) ? (
    <FotoMedio src={icono} ancho={tam} alto={tam} zoom={false} borde={`6px solid ${C.tinta}`} sombra={`0 10px 0 ${C.tinta}`} radio={tam * 0.14} />
  ) : icono && esMedio(icono) ? (
    <div style={{width: tam, height: tam, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Icono v={icono} tam={tam * 0.9} color={C.tinta} />
    </div>
  ) : icono ? (
    <div style={{fontSize: tam * 0.78, lineHeight: 1, width: tam, height: tam, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Segoe UI Emoji", "Noto Color Emoji", sans-serif'}}>{icono}</div>
  ) : null;
