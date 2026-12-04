import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './tema';

/*
 * Elenco fijo de Los Atemporales (personajes originales en SVG, ver canales/los-atemporales/marca.md):
 *   <ProfeEdwin/>  narrador (voz clonada de Edwin)
 *   <Tempo/>       robot viajero del tiempo, mascota y logo del canal
 *   <Sofi/> <Mateo/>  niños curiosos (hablan con globos de texto)
 * Todos aceptan expresion, pose, habla (0–1 = apertura de la boca, para sincronizar con la voz) y mirar (-1…1).
 */

export type Expresion = 'normal' | 'feliz' | 'sorpresa' | 'pensando' | 'guino' | 'preocupado';
export type Pose = 'quieto' | 'senala' | 'explica' | 'celebra' | 'saluda' | 'piensa';

export interface PropsPersonaje {
  expresion?: Expresion;
  pose?: Pose;
  habla?: number;
  mirar?: number;
  alto?: number; // alto en px del SVG
  style?: React.CSSProperties;
  idle?: boolean; // respiración / flotación suave (por defecto sí)
}

export const T = C.tinta;
export const LINEA = 5;

export const useParpadeo = (desfase: number) => {
  const f = useCurrentFrame();
  return (f + desfase) % 110 >= 104;
};

// Ángulo del brazo (grados SVG; 0 = colgando hacia abajo). lado: 1 = brazo a la derecha del espectador.
export const angulos = (pose: Pose, f: number): [number, number] => {
  const ola = Math.sin(f / 4) * 14;
  switch (pose) {
    case 'senala':
      return [18, -112];
    case 'explica':
      return [38, -58];
    case 'celebra':
      return [148 + Math.sin(f / 5) * 6, -148 - Math.sin(f / 5) * 6];
    case 'saluda':
      return [14, -150 + ola];
    case 'piensa':
      return [14, -165];
    default:
      return [12, -12];
  }
};

export const Brazo: React.FC<{
  x: number;
  y: number;
  ang: number;
  largo: number;
  grosor: number;
  manga: string;
  piel: string;
  dedo?: boolean;
  puno?: React.ReactNode;
}> = ({x, y, ang, largo, grosor, manga, piel, dedo, puno}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`}>
    <rect x={-grosor / 2} y={-grosor / 2} width={grosor} height={largo} rx={grosor / 2} fill={manga} stroke={T} strokeWidth={LINEA} />
    {dedo ? (
      <rect x={-6} y={largo + grosor * 0.35} width={12} height={grosor * 0.75} rx={6} fill={piel} stroke={T} strokeWidth={4} />
    ) : null}
    <circle cx={0} cy={largo + 2} r={grosor * 0.58} fill={piel} stroke={T} strokeWidth={LINEA} />
    {puno}
  </g>
);

// ---------- Ojos y boca humanos ----------
export const OjosHumanos: React.FC<{
  cx1: number;
  cx2: number;
  cy: number;
  rx: number;
  ry: number;
  expresion: Expresion;
  mirar: number;
  parpadea: boolean;
  iris: string;
}> = ({cx1, cx2, cy, rx, ry, expresion, mirar, parpadea, iris}) => {
  const uno = (cx: number, derecho: boolean) => {
    const cerrado = parpadea || (expresion === 'guino' && derecho);
    if (expresion === 'feliz' || cerrado) {
      return (
        <path
          d={cerrado && expresion !== 'feliz' ? `M${cx - rx} ${cy} Q${cx} ${cy + 6} ${cx + rx} ${cy}` : `M${cx - rx} ${cy + 4} Q${cx} ${cy - ry} ${cx + rx} ${cy + 4}`}
          fill="none"
          stroke={T}
          strokeWidth={6}
          strokeLinecap="round"
        />
      );
    }
    const k = expresion === 'sorpresa' ? 1.18 : 1;
    const pr = expresion === 'sorpresa' ? rx * 0.42 : rx * 0.58;
    const py = expresion === 'pensando' ? cy - ry * 0.35 : cy + 2;
    const px = cx + (expresion === 'pensando' ? rx * 0.35 : mirar * rx * 0.35);
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={rx * k} ry={ry * k} fill="#fff" stroke={T} strokeWidth={4} />
        <circle cx={px} cy={py} r={pr} fill={iris} />
        <circle cx={px} cy={py} r={pr * 0.55} fill="#120a05" />
        <circle cx={px + pr * 0.35} cy={py - pr * 0.4} r={pr * 0.28} fill="#fff" />
      </g>
    );
  };
  return (
    <g>
      {uno(cx1, false)}
      {uno(cx2, true)}
    </g>
  );
};

export const Cejas: React.FC<{cx1: number; cx2: number; y: number; ancho: number; grosor: number; expresion: Expresion; color: string}> = ({
  cx1,
  cx2,
  y,
  ancho,
  grosor,
  expresion,
  color,
}) => {
  const sube = expresion === 'sorpresa' ? -12 : expresion === 'feliz' ? -5 : 0;
  const giro = expresion === 'preocupado' ? 14 : expresion === 'pensando' ? -10 : 0;
  const ceja = (cx: number, lado: number, extra: number) => (
    <rect
      x={cx - ancho / 2}
      y={y + sube + extra - grosor / 2}
      width={ancho}
      height={grosor}
      rx={grosor / 2}
      fill={color}
      transform={`rotate(${giro * lado} ${cx} ${y + sube})`}
    />
  );
  return (
    <g>
      {ceja(cx1, -1, 0)}
      {ceja(cx2, 1, expresion === 'pensando' ? -8 : 0)}
    </g>
  );
};

export const BocaHumana: React.FC<{cx: number; cy: number; ancho: number; expresion: Expresion; habla: number}> = ({cx, cy, ancho, expresion, habla}) => {
  const w = ancho / 2;
  if (habla > 0.05 || expresion === 'sorpresa') {
    const alto = expresion === 'sorpresa' ? 14 + habla * 6 : 4 + habla * 20;
    const ww = expresion === 'sorpresa' ? w * 0.45 : w * (0.75 + habla * 0.1);
    return (
      <g>
        <ellipse cx={cx} cy={cy + alto * 0.35} rx={ww} ry={alto} fill="#6B1A1A" stroke={T} strokeWidth={4} />
        {alto > 10 ? <ellipse cx={cx} cy={cy + alto * 0.85} rx={ww * 0.55} ry={alto * 0.35} fill="#E86A6A" /> : null}
        {expresion !== 'sorpresa' ? <rect x={cx - ww * 0.7} y={cy + alto * 0.35 - alto + 2} width={ww * 1.4} height={Math.min(8, alto * 0.5)} rx={3} fill="#fff" /> : null}
      </g>
    );
  }
  if (expresion === 'feliz' || expresion === 'guino') {
    return (
      <g>
        <path d={`M${cx - w} ${cy - 4} Q${cx} ${cy + w * 1.05} ${cx + w} ${cy - 4} Z`} fill="#6B1A1A" stroke={T} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${cx - w * 0.8} ${cy - 1} L${cx + w * 0.8} ${cy - 1} L${cx + w * 0.7} ${cy + 7} L${cx - w * 0.7} ${cy + 7} Z`} fill="#fff" />
        <ellipse cx={cx} cy={cy + w * 0.6} rx={w * 0.4} ry={w * 0.18} fill="#E86A6A" />
      </g>
    );
  }
  if (expresion === 'preocupado') {
    return <path d={`M${cx - w * 0.7} ${cy + 6} Q${cx} ${cy - 8} ${cx + w * 0.7} ${cy + 6}`} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />;
  }
  if (expresion === 'pensando') {
    return <path d={`M${cx - w * 0.6} ${cy + 2} Q${cx} ${cy + 6} ${cx + w * 0.6} ${cy - 6}`} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />;
  }
  return <path d={`M${cx - w * 0.8} ${cy - 2} Q${cx} ${cy + w * 0.55} ${cx + w * 0.8} ${cy - 2}`} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />;
};

// ---------- Profe Edwin ----------
const PIEL_EDWIN = '#C98B5E';
const SACO = '#3D4352';

export const ProfeEdwin: React.FC<PropsPersonaje> = ({expresion = 'normal', pose = 'quieto', habla = 0, mirar = 0, alto = 640, style, idle = true}) => {
  const f = useCurrentFrame();
  const parpadea = useParpadeo(0);
  const resp = idle ? Math.sin(f / 18) * 3 : 0;
  const [aIzq, aDer] = angulos(pose, f);
  const inclina = pose === 'piensa' ? -4 : pose === 'explica' ? 2 : 0;
  return (
    <svg viewBox="0 0 400 660" height={alto} width={(alto * 400) / 660} style={{overflow: 'visible', ...style}}>
      {/* sombra */}
      <ellipse cx={200} cy={642} rx={120} ry={14} fill="rgba(0,0,0,0.18)" />
      {/* piernas y zapatos */}
      <rect x={146} y={470} width={50} height={150} rx={14} fill="#2B2F3A" stroke={T} strokeWidth={LINEA} />
      <rect x={204} y={470} width={50} height={150} rx={14} fill="#2B2F3A" stroke={T} strokeWidth={LINEA} />
      <ellipse cx={164} cy={624} rx={40} ry={18} fill="#1A1A1A" stroke={T} strokeWidth={LINEA} />
      <ellipse cx={236} cy={624} rx={40} ry={18} fill="#1A1A1A" stroke={T} strokeWidth={LINEA} />
      <g transform={`translate(0 ${resp}) rotate(${inclina} 200 470)`}>
        {/* brazo de atrás (izquierda del espectador) */}
        <Brazo x={118} y={330} ang={aIzq} largo={135} grosor={44} manga={SACO} piel={PIEL_EDWIN} />
        {/* torso: saco */}
        <path d="M112 318 Q118 296 160 292 L240 292 Q282 296 288 318 L298 476 Q200 494 102 476 Z" fill={SACO} stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
        {/* camisa en V y corbata */}
        <path d="M168 292 L232 292 L200 400 Z" fill="#E4EEFA" stroke={T} strokeWidth={4} strokeLinejoin="round" />
        <path d="M188 300 L212 300 L206 318 L194 318 Z" fill="#2F7FD8" stroke={T} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M194 318 L206 318 L216 392 L200 412 L184 392 Z" fill="#2F7FD8" stroke={T} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M190 340 L210 335 M187 362 L213 356 M186 384 L214 377" stroke="#8EC1F5" strokeWidth={3} />
        {/* solapas */}
        <path d="M160 292 L200 404 L176 330 L150 318 Z" fill="#30364A" stroke={T} strokeWidth={4} strokeLinejoin="round" />
        <path d="M240 292 L200 404 L224 330 L250 318 Z" fill="#30364A" stroke={T} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={200} cy={440} r={6} fill="#1A1A1A" />
        {/* cuello */}
        <rect x={178} y={258} width={44} height={42} rx={12} fill={PIEL_EDWIN} stroke={T} strokeWidth={LINEA} />
        {/* cabeza */}
        <g transform={`rotate(${pose === 'piensa' ? -5 : 0} 200 250)`}>
          <circle cx={108} cy={192} r={20} fill={PIEL_EDWIN} stroke={T} strokeWidth={LINEA} />
          <circle cx={292} cy={192} r={20} fill={PIEL_EDWIN} stroke={T} strokeWidth={LINEA} />
          <ellipse cx={200} cy={180} rx={94} ry={100} fill={PIEL_EDWIN} stroke={T} strokeWidth={LINEA} />
          {/* cabello negro corto con copete */}
          <path
            d="M106 176 C96 112 140 74 200 72 C262 72 306 108 294 176 C288 150 276 132 256 126 C246 112 226 108 210 116 C196 102 168 104 156 120 C134 120 114 140 106 176 Z"
            fill="#15110E"
            stroke={T}
            strokeWidth={LINEA}
            strokeLinejoin="round"
          />
          <path d="M150 96 Q178 82 206 88" stroke="#3A332E" strokeWidth={6} fill="none" strokeLinecap="round" />
          <Cejas cx1={160} cx2={240} y={152} ancho={40} grosor={11} expresion={expresion} color="#15110E" />
          <OjosHumanos cx1={160} cx2={240} cy={185} rx={17} ry={19} expresion={expresion} mirar={mirar} parpadea={parpadea} iris="#6B4A2A" />
          <path d="M200 196 Q190 222 198 228 Q206 230 212 224" fill="none" stroke={T} strokeWidth={4.5} strokeLinecap="round" />
          <ellipse cx={142} cy={222} rx={16} ry={9} fill="#E77B6B" opacity={0.35} />
          <ellipse cx={258} cy={222} rx={16} ry={9} fill="#E77B6B" opacity={0.35} />
          <BocaHumana cx={200} cy={246} ancho={64} expresion={expresion} habla={habla} />
        </g>
        {/* brazo de adelante (derecha del espectador) */}
        <Brazo x={282} y={330} ang={aDer} largo={135} grosor={44} manga={SACO} piel={PIEL_EDWIN} dedo={pose === 'senala'} />
      </g>
    </svg>
  );
};

// ---------- Tempo (robot viajero del tiempo) ----------
export const Tempo: React.FC<PropsPersonaje & {brillo?: number}> = ({expresion = 'normal', pose = 'quieto', habla = 0, mirar = 0, alto = 520, style, idle = true, brillo = 1}) => {
  const f = useCurrentFrame();
  const parpadea = useParpadeo(37);
  const flota = idle ? Math.sin(f / 14) * 9 : 0;
  const [aIzq, aDer] = angulos(pose, f);
  const luz = 0.55 + 0.45 * Math.abs(Math.sin(f / 10));
  const ojo = (cx: number, derecho: boolean) => {
    const cerrado = parpadea || (expresion === 'guino' && derecho);
    const ox = mirar * 8;
    if (expresion === 'feliz' || cerrado) {
      return (
        <path
          d={cerrado && expresion !== 'feliz' ? `M${cx - 16} ${188} L${cx + 16} ${188}` : `M${cx - 17} ${196} Q${cx} ${170} ${cx + 17} ${196}`}
          stroke={C.cian}
          strokeWidth={9}
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (expresion === 'sorpresa') return <circle cx={cx + ox} cy={186} r={19} fill="none" stroke={C.cian} strokeWidth={8} />;
    if (expresion === 'pensando' && derecho) return <rect x={cx - 14 + ox} y={182} width={28} height={12} rx={6} fill={C.cian} />;
    if (expresion === 'preocupado') return <rect x={cx - 12 + ox} y={176} width={24} height={30} rx={12} fill={C.cian} transform={`rotate(${derecho ? 12 : -12} ${cx} 190)`} />;
    return <rect x={cx - 13 + ox} y={166} width={26} height={42} rx={13} fill={C.cian} />;
  };
  const boca = () => {
    if (habla > 0.05 || expresion === 'sorpresa') {
      const h = expresion === 'sorpresa' ? 12 : 4 + habla * 14;
      return <ellipse cx={200} cy={226} rx={expresion === 'sorpresa' ? 10 : 22} ry={h} fill={C.cian} />;
    }
    if (expresion === 'preocupado') return <path d="M180 232 Q200 218 220 232" stroke={C.cian} strokeWidth={7} fill="none" strokeLinecap="round" />;
    return <path d={expresion === 'feliz' ? 'M172 218 Q200 248 228 218' : 'M180 222 Q200 238 220 222'} stroke={C.cian} strokeWidth={7} fill="none" strokeLinecap="round" />;
  };
  return (
    <svg viewBox="0 0 400 540" height={alto} width={(alto * 400) / 540} style={{overflow: 'visible', ...style}}>
      <defs>
        <radialGradient id="tempo-propulsor" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor={C.cian} stopOpacity={0.9} />
          <stop offset="100%" stopColor={C.cian} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="tempo-cuerpo" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#5FE3D6" />
          <stop offset="100%" stopColor={C.turquesa} />
        </radialGradient>
      </defs>
      {/* sombra y propulsor */}
      <ellipse cx={200} cy={522} rx={80 - flota * 2} ry={11} fill="rgba(0,0,0,0.18)" />
      <g transform={`translate(0 ${flota})`}>
        <path d="M168 440 Q200 520 232 440 Z" fill="url(#tempo-propulsor)" opacity={0.6 + 0.4 * luz} />
        {/* brazo de atrás */}
        <Brazo x={116} y={352} ang={aIzq} largo={70} grosor={34} manga={C.turquesaOscuro} piel="#E8F7F5" />
        {/* cuerpo */}
        <ellipse cx={200} cy={362} rx={96} ry={88} fill="url(#tempo-cuerpo)" stroke={T} strokeWidth={LINEA} />
        <path d="M128 400 Q200 446 272 400" stroke={C.turquesaOscuro} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* reloj de arena en el pecho */}
        <circle cx={200} cy={360} r={46} fill={C.noche} stroke={T} strokeWidth={LINEA} />
        <circle cx={200} cy={360} r={40} fill="none" stroke={C.cian} strokeWidth={3} opacity={0.5 + 0.5 * luz * brillo} />
        <path d="M178 332 L222 332 L204 360 L222 388 L178 388 L196 360 Z" fill="rgba(255,255,255,0.15)" stroke={C.arena} strokeWidth={4} strokeLinejoin="round" />
        <path d="M184 338 L216 338 L200 356 Z" fill={C.arena} />
        <path d="M200 362 L200 380" stroke={C.arena} strokeWidth={3} strokeDasharray="3 4" strokeDashoffset={-f % 14} />
        <path d="M186 384 Q200 372 214 384 Z" fill={C.arena} />
        <rect x={174} y={326} width={52} height={8} rx={4} fill="#C9A227" stroke={T} strokeWidth={3} />
        <rect x={174} y={386} width={52} height={8} rx={4} fill="#C9A227" stroke={T} strokeWidth={3} />
        {/* cuello */}
        <rect x={176} y={262} width={48} height={22} rx={8} fill={C.turquesaOscuro} stroke={T} strokeWidth={LINEA} />
        {/* antena */}
        <line x1={200} y1={110} x2={200} y2={58} stroke={T} strokeWidth={8} strokeLinecap="round" />
        <circle cx={200} cy={46} r={26} fill={C.cian} opacity={0.25 * luz * brillo} />
        <circle cx={200} cy={46} r={15} fill={C.cian} stroke={T} strokeWidth={LINEA} />
        <circle cx={195} cy={41} r={5} fill="#fff" />
        {/* orejas */}
        <circle cx={86} cy={192} r={24} fill={C.turquesaOscuro} stroke={T} strokeWidth={LINEA} />
        <circle cx={314} cy={192} r={24} fill={C.turquesaOscuro} stroke={T} strokeWidth={LINEA} />
        <circle cx={86} cy={192} r={8} fill={C.cian} opacity={luz} />
        <circle cx={314} cy={192} r={8} fill={C.cian} opacity={luz} />
        {/* cabeza */}
        <rect x={92} y={104} width={216} height={166} rx={74} fill="url(#tempo-cuerpo)" stroke={T} strokeWidth={LINEA} />
        <rect x={116} y={132} width={168} height={114} rx={50} fill={C.noche} stroke={T} strokeWidth={LINEA} />
        <path d="M134 150 Q150 138 172 136" stroke="rgba(255,255,255,0.35)" strokeWidth={6} fill="none" strokeLinecap="round" />
        {ojo(166, false)}
        {ojo(234, true)}
        {boca()}
        {/* brazo de adelante */}
        <Brazo x={284} y={352} ang={aDer} largo={70} grosor={34} manga={C.turquesaOscuro} piel="#E8F7F5" />
      </g>
    </svg>
  );
};

// ---------- Niños (Sofi y Mateo) ----------
interface PropsNino extends PropsPersonaje {
  quien: 'sofi' | 'mateo';
}

const Nino: React.FC<PropsNino> = ({quien, expresion = 'normal', pose = 'quieto', habla = 0, mirar = 0, alto = 470, style, idle = true}) => {
  const f = useCurrentFrame();
  const parpadea = useParpadeo(quien === 'sofi' ? 61 : 83);
  const salto = idle ? Math.abs(Math.sin(f / (quien === 'sofi' ? 16 : 13))) * (pose === 'celebra' ? 14 : 2) : 0;
  const [aIzq, aDer] = angulos(pose, f);
  const sofi = quien === 'sofi';
  const piel = sofi ? '#D9A273' : '#B97A4E';
  const camisa = sofi ? '#FFD21F' : '#22B14C';
  const pelo = sofi ? '#3B2314' : '#1E140D';
  const lupa = sofi && pose === 'quieto' ? (
    <g transform="translate(0 70) rotate(180)">
      <rect x={-5} y={-8} width={10} height={34} rx={5} fill="#8B5A2B" stroke={T} strokeWidth={3} />
      <circle cx={0} cy={-26} r={20} fill="rgba(180,235,255,0.6)" stroke={T} strokeWidth={5} />
    </g>
  ) : null;
  return (
    <svg viewBox="0 0 300 480" height={alto} width={(alto * 300) / 480} style={{overflow: 'visible', ...style}}>
      <ellipse cx={150} cy={466} rx={80} ry={10} fill="rgba(0,0,0,0.18)" />
      <g transform={`translate(0 ${-salto})`}>
        {/* piernas */}
        <rect x={112} y={360} width={32} height={86} rx={12} fill={piel} stroke={T} strokeWidth={LINEA} />
        <rect x={156} y={360} width={32} height={86} rx={12} fill={piel} stroke={T} strokeWidth={LINEA} />
        <ellipse cx={124} cy={450} rx={28} ry={13} fill={sofi ? '#E10600' : '#F5F5F5'} stroke={T} strokeWidth={LINEA} />
        <ellipse cx={176} cy={450} rx={28} ry={13} fill={sofi ? '#E10600' : '#F5F5F5'} stroke={T} strokeWidth={LINEA} />
        {/* short o falda */}
        {sofi ? (
          <path d="M96 330 L204 330 L222 384 L78 384 Z" fill="#2F7FD8" stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
        ) : (
          <path d="M100 330 L200 330 L204 380 L156 380 L150 360 L144 380 L96 380 Z" fill="#2F4F8F" stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
        )}
        <Brazo x={98} y={250} ang={aIzq} largo={88} grosor={30} manga={camisa} piel={piel} />
        {/* camiseta */}
        <path d="M96 252 Q100 228 130 224 L170 224 Q200 228 204 252 L206 338 L94 338 Z" fill={camisa} stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
        {sofi ? (
          <path d="M150 262 L157 278 L174 279 L161 290 L166 307 L150 297 L134 307 L139 290 L126 279 L143 278 Z" fill="#fff" stroke={T} strokeWidth={3} strokeLinejoin="round" />
        ) : (
          <text x={150} y={300} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontWeight={900} fontSize={40} fill="#fff" stroke={T} strokeWidth={2}>
            9
          </text>
        )}
        {/* cabeza */}
        {sofi ? (
          <>
            <circle cx={66} cy={118} r={30} fill={pelo} stroke={T} strokeWidth={LINEA} />
            <circle cx={234} cy={118} r={30} fill={pelo} stroke={T} strokeWidth={LINEA} />
            <circle cx={88} cy={106} r={9} fill={C.amarillo} stroke={T} strokeWidth={3} />
            <circle cx={212} cy={106} r={9} fill={C.amarillo} stroke={T} strokeWidth={3} />
          </>
        ) : null}
        <rect x={134} y={200} width={32} height={30} rx={10} fill={piel} stroke={T} strokeWidth={LINEA} />
        <circle cx={78} cy={150} r={16} fill={piel} stroke={T} strokeWidth={LINEA} />
        <circle cx={222} cy={150} r={16} fill={piel} stroke={T} strokeWidth={LINEA} />
        <ellipse cx={150} cy={140} rx={74} ry={76} fill={piel} stroke={T} strokeWidth={LINEA} />
        {sofi ? (
          <path d="M76 140 C70 84 108 60 150 60 C196 60 232 86 224 140 C214 112 196 98 170 100 C160 92 140 92 130 100 C104 100 84 114 76 140 Z" fill={pelo} stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
        ) : (
          <>
            {/* gorra roja al revés */}
            <path d="M74 128 C72 76 110 52 150 52 C192 52 230 76 226 128 Z" fill={C.rojo} stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
            <path d="M150 54 L150 126" stroke={C.rojoOscuro} strokeWidth={4} />
            <rect x={128} y={44} width={44} height={14} rx={7} fill={C.rojoOscuro} stroke={T} strokeWidth={4} />
            <path d="M92 128 L100 112 L110 128 L120 110 L130 128 L140 114 L150 128" fill={pelo} stroke={T} strokeWidth={3} strokeLinejoin="round" />
            <circle cx={112} cy={170} r={2.5} fill="#7A4A2A" />
            <circle cx={120} cy={176} r={2.5} fill="#7A4A2A" />
            <circle cx={180} cy={170} r={2.5} fill="#7A4A2A" />
            <circle cx={188} cy={176} r={2.5} fill="#7A4A2A" />
          </>
        )}
        <Cejas cx1={122} cx2={178} y={sofi ? 118 : 120} ancho={26} grosor={7} expresion={expresion} color={pelo} />
        <OjosHumanos cx1={122} cx2={178} cy={146} rx={16} ry={19} expresion={expresion} mirar={mirar} parpadea={parpadea} iris={sofi ? '#5A3A1E' : '#3A2A1A'} />
        <ellipse cx={106} cy={176} rx={11} ry={6} fill="#E77B6B" opacity={0.45} />
        <ellipse cx={194} cy={176} rx={11} ry={6} fill="#E77B6B" opacity={0.45} />
        <path d="M148 158 Q144 170 152 172" fill="none" stroke={T} strokeWidth={3.5} strokeLinecap="round" />
        <BocaHumana cx={150} cy={188} ancho={40} expresion={expresion} habla={habla} />
        <Brazo x={202} y={250} ang={aDer} largo={88} grosor={30} manga={camisa} piel={piel} dedo={pose === 'senala'} puno={lupa} />
      </g>
    </svg>
  );
};

export const Sofi: React.FC<PropsPersonaje> = (p) => <Nino quien="sofi" {...p} />;
export const Mateo: React.FC<PropsPersonaje> = (p) => <Nino quien="mateo" {...p} />;
