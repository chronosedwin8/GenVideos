import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from './tema';
import {Expresion, Mateo, ProfeEdwin, Sofi, Tempo} from './personajes';

/* Marca de Los Atemporales: logo, avatar, banner, hoja del elenco y cortinilla (ver canales/los-atemporales/marca.md). */

const T = C.tinta;

// ---------- piezas ----------
export const Estrellas: React.FC<{n?: number; semilla?: string; ancho: number; alto: number}> = ({n = 120, semilla = 'e', ancho, alto}) => {
  const f = useCurrentFrame();
  return (
    <svg width={ancho} height={alto} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const x = random(`${semilla}x${i}`) * ancho;
        const y = random(`${semilla}y${i}`) * alto;
        const r = 0.8 + random(`${semilla}r${i}`) * 2.6;
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(f / 20 + i));
        return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={tw * (0.4 + random(`${semilla}o${i}`) * 0.6)} />;
      })}
    </svg>
  );
};

// Remolino del portal del tiempo (anillos cian discontinuos que giran).
export const Portal: React.FC<{r: number; giro?: number; abre?: number}> = ({r, giro = 0, abre = 1}) => {
  const f = useCurrentFrame();
  const anillos = [1, 0.84, 0.68, 0.52, 0.36];
  return (
    <svg width={r * 2} height={r * 2} viewBox={`${-r} ${-r} ${r * 2} ${r * 2}`} style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id={`portal-${r}`}>
          <stop offset="0%" stopColor="#9FF3FF" stopOpacity={0.95} />
          <stop offset="35%" stopColor={C.cian} stopOpacity={0.55} />
          <stop offset="75%" stopColor="#3B4BD8" stopOpacity={0.25} />
          <stop offset="100%" stopColor={C.noche} stopOpacity={0} />
        </radialGradient>
      </defs>
      <g transform={`scale(${abre})`}>
        <circle r={r} fill={`url(#portal-${r})`} />
        {anillos.map((k, i) => (
          <circle
            key={i}
            r={r * k * 0.92}
            fill="none"
            stroke={i % 2 ? '#B8F6FF' : C.cian}
            strokeWidth={r * 0.03}
            strokeDasharray={`${r * k * 1.6} ${r * k * 0.7}`}
            strokeLinecap="round"
            opacity={0.85 - i * 0.1}
            transform={`rotate(${(giro + f * (i % 2 ? -1.6 : 2.2)) * (1 + i * 0.25)})`}
          />
        ))}
      </g>
    </svg>
  );
};

export const TextoMarca: React.FC<{texto: string; tam: number; color?: string; borde?: number; style?: React.CSSProperties}> = ({texto, tam, color = C.amarillo, borde, style}) => (
  <div
    style={{
      fontFamily: FUENTE_TITULO,
      fontSize: tam,
      color,
      lineHeight: 1,
      WebkitTextStroke: `${borde ?? Math.round(tam * 0.11)}px ${T}`,
      paintOrder: 'stroke fill',
      textShadow: `0 ${Math.round(tam * 0.07)}px 0 ${T}`,
      letterSpacing: tam * 0.01,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {texto}
  </div>
);

// Cinta roja con el nombre del canal.
const Cinta: React.FC<{ancho: number; tam: number}> = ({ancho, tam}) => {
  const alto = tam * 1.55;
  const ala = alto * 0.55;
  return (
    <div style={{position: 'relative', width: ancho + ala * 2, height: alto + 24}}>
      <svg width={ancho + ala * 2} height={alto + 24} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {/* alas dobladas */}
        <path d={`M0 22 L${ala + 10} 22 L${ala + 10} ${alto + 22} L0 ${alto + 22} L${ala * 0.55} ${alto / 2 + 22} Z`} fill={C.rojoOscuro} stroke={T} strokeWidth={8} strokeLinejoin="round" />
        <path
          d={`M${ancho + ala * 2} 22 L${ancho + ala - 10} 22 L${ancho + ala - 10} ${alto + 22} L${ancho + ala * 2} ${alto + 22} L${ancho + ala * 2 - ala * 0.55} ${alto / 2 + 22} Z`}
          fill={C.rojoOscuro}
          stroke={T}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <rect x={ala} y={0} width={ancho} height={alto} rx={18} fill={C.rojo} stroke={T} strokeWidth={9} />
        <rect x={ala + 14} y={12} width={ancho - 28} height={alto * 0.22} rx={10} fill="rgba(255,255,255,0.18)" />
      </svg>
      <div style={{position: 'absolute', left: ala, top: 0, width: ancho, height: alto, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <TextoMarca texto="LOS ATEMPORALES" tam={tam} />
      </div>
    </div>
  );
};

// ---------- Logo (insignia) ----------
export const LogoAtemporales: React.FC<{expresion?: Expresion}> = ({expresion = 'feliz'}) => {
  const {width} = useVideoConfig();
  const s = width / 1024;
  return (
    <AbsoluteFill style={{background: 'transparent'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: '0 0', width: 1024, height: 1024}}>
        {/* disco cósmico */}
        <div
          style={{
            position: 'absolute',
            left: 32,
            top: 32,
            width: 960,
            height: 960,
            borderRadius: '50%',
            overflow: 'hidden',
            background: `radial-gradient(circle at 50% 42%, #1B2F7A 0%, ${C.noche} 55%, ${C.nocheProfunda} 100%)`,
            border: `26px solid ${C.rojo}`,
            boxShadow: `0 0 0 10px ${T}, inset 0 0 0 10px ${T}, inset 0 0 0 20px ${C.amarillo}, inset 0 0 0 28px ${T}`,
          }}
        >
          <Estrellas ancho={960} alto={960} n={90} semilla="logo" />
          <div style={{position: 'absolute', left: 480 - 330, top: 330 - 330}}>
            <Portal r={330} giro={20} />
          </div>
        </div>
        <div style={{position: 'absolute', left: 512 - 215, top: 92}}>
          <Tempo alto={580} expresion={expresion} pose="saluda" idle={false} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}>
          <Cinta ancho={780} tam={96} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 832, display: 'flex', justifyContent: 'center'}}>
          <div
            style={{
              fontFamily: FUENTE_TEXTO,
              fontWeight: 900,
              fontSize: 38,
              color: '#fff',
              letterSpacing: 4,
              WebkitTextStroke: `8px ${T}`,
              paintOrder: 'stroke fill',
            }}
          >
            CIENCIA · TECNOLOGÍA · IA
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Avatar del canal (YouTube lo recorta en círculo) ----------
export const AvatarAtemporales: React.FC = () => {
  const {width} = useVideoConfig();
  const s = width / 800;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #1B2F7A 0%, ${C.noche} 55%, ${C.nocheProfunda} 100%)`}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: '0 0', width: 800, height: 800}}>
        <Estrellas ancho={800} alto={800} n={70} semilla="avatar" />
        <div style={{position: 'absolute', left: 400 - 330, top: 330 - 330}}>
          <Portal r={330} giro={40} />
        </div>
        <div style={{position: 'absolute', left: 400 - 255, top: 50}}>
          <Tempo alto={690} expresion="feliz" pose="saluda" idle={false} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Banner de YouTube (2560×1440; zona segura 1546×423 al centro) ----------
const Icono: React.FC<{tipo: 'atomo' | 'foco' | 'fraccion' | 'codigo' | 'hoja' | 'chip'; x: number; y: number; tam: number; giro?: number}> = ({tipo, x, y, tam, giro = 0}) => {
  const f = useCurrentFrame();
  const g = giro + Math.sin(f / 20 + x) * 4;
  const caja: React.CSSProperties = {position: 'absolute', left: x, top: y, width: tam, height: tam, transform: `rotate(${g}deg)`};
  const trazo = {stroke: T, strokeWidth: 6, strokeLinejoin: 'round' as const};
  return (
    <svg viewBox="0 0 100 100" style={caja}>
      <circle cx={50} cy={50} r={46} fill="#fff" {...trazo} />
      {tipo === 'atomo' ? (
        <g fill="none" stroke={C.violeta} strokeWidth={5}>
          <ellipse cx={50} cy={50} rx={34} ry={13} />
          <ellipse cx={50} cy={50} rx={34} ry={13} transform="rotate(60 50 50)" />
          <ellipse cx={50} cy={50} rx={34} ry={13} transform="rotate(-60 50 50)" />
          <circle cx={50} cy={50} r={6} fill={C.rojo} stroke="none" />
        </g>
      ) : null}
      {tipo === 'foco' ? (
        <g {...trazo} strokeWidth={4}>
          <path d="M50 18 C30 18 24 38 32 50 C38 58 38 62 38 70 L62 70 C62 62 62 58 68 50 C76 38 70 18 50 18 Z" fill={C.amarillo} />
          <rect x={38} y={70} width={24} height={12} rx={3} fill="#bbb" />
        </g>
      ) : null}
      {tipo === 'fraccion' ? (
        <g fontFamily={FUENTE_TITULO} fontSize={34} textAnchor="middle" fill={C.naranja} stroke={T} strokeWidth={2}>
          <text x={50} y={44}>1</text>
          <rect x={30} y={50} width={40} height={5} fill={T} />
          <text x={50} y={86}>2</text>
        </g>
      ) : null}
      {tipo === 'codigo' ? (
        <text x={50} y={64} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={34} fill={C.turquesaOscuro}>
          {'</>'}
        </text>
      ) : null}
      {tipo === 'hoja' ? (
        <g {...trazo} strokeWidth={4}>
          <path d="M26 74 C26 40 50 22 78 22 C78 54 60 76 26 74 Z" fill={C.verde} />
          <path d="M28 72 L62 40" fill="none" />
        </g>
      ) : null}
      {tipo === 'chip' ? (
        <g {...trazo} strokeWidth={4}>
          <rect x={28} y={28} width={44} height={44} rx={6} fill={C.turquesa} />
          {[36, 50, 64].map((p) => (
            <g key={p}>
              <line x1={p} y1={16} x2={p} y2={28} />
              <line x1={p} y1={72} x2={p} y2={84} />
              <line x1={16} y1={p} x2={28} y2={p} />
              <line x1={72} y1={p} x2={84} y2={p} />
            </g>
          ))}
        </g>
      ) : null}
    </svg>
  );
};

export const BannerAtemporales: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, #1B2F7A 0%, ${C.noche} 45%, ${C.nocheProfunda} 100%)`, overflow: 'hidden'}}>
    <Estrellas ancho={2560} alto={1440} n={260} semilla="banner" />
    {/* rayos rojos laterales como las miniaturas del canal */}
    <svg width={2560} height={1440} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 18}).map((_, i) => {
        const a0 = (i / 18) * Math.PI * 2;
        const a1 = a0 + Math.PI / 36;
        const R = 2200;
        return (
          <path
            key={i}
            d={`M1280 720 L${1280 + Math.cos(a0) * R} ${720 + Math.sin(a0) * R} L${1280 + Math.cos(a1) * R} ${720 + Math.sin(a1) * R} Z`}
            fill={C.cian}
            opacity={0.05}
          />
        );
      })}
    </svg>
    <div style={{position: 'absolute', left: 1280 - 520, top: 720 - 520, opacity: 0.55}}>
      <Portal r={520} giro={10} />
    </div>
    {/* íconos de materias (fuera y dentro de la zona segura) */}
    <Icono tipo="atomo" x={170} y={560} tam={130} giro={-10} />
    <Icono tipo="fraccion" x={140} y={880} tam={110} giro={8} />
    <Icono tipo="hoja" x={250} y={380} tam={90} giro={-6} />
    <Icono tipo="codigo" x={2230} y={360} tam={100} giro={6} />
    <Icono tipo="foco" x={2380} y={560} tam={120} giro={10} />
    <Icono tipo="chip" x={2360} y={880} tam={100} giro={-8} />
    {/* elenco */}
    <div style={{position: 'absolute', left: 515, top: 512}}>
      <ProfeEdwin alto={414} expresion="feliz" pose="saluda" idle={false} />
    </div>
    <div style={{position: 'absolute', left: 1770, top: 560}}>
      <Tempo alto={340} expresion="feliz" pose="celebra" idle={false} />
    </div>
    <div style={{position: 'absolute', left: 2050, top: 640}}>
      <Sofi alto={290} expresion="feliz" pose="saluda" idle={false} />
    </div>
    <div style={{position: 'absolute', left: 330, top: 640}}>
      <Mateo alto={280} expresion="feliz" pose="celebra" idle={false} />
    </div>
    {/* título */}
    <div style={{position: 'absolute', left: 820, width: 940, top: 566, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
      <TextoMarca texto="LOS ATEMPORALES" tam={106} />
      <div
        style={{
          fontFamily: FUENTE_TEXTO,
          fontWeight: 900,
          fontSize: 46,
          color: '#fff',
          WebkitTextStroke: `9px ${T}`,
          paintOrder: 'stroke fill',
          whiteSpace: 'nowrap',
        }}
      >
        Lo que aprendes hoy no pasa de moda
      </div>
      <div
        style={{
          marginTop: 6,
          background: C.rojo,
          border: `6px solid ${T}`,
          borderRadius: 999,
          padding: '10px 34px',
          fontFamily: FUENTE_TEXTO,
          fontWeight: 900,
          fontSize: 34,
          color: C.amarillo,
          boxShadow: `0 7px 0 ${T}`,
          whiteSpace: 'nowrap',
        }}
      >
        Ciencias · Mates · Tecnología · IA · Educación
      </div>
      <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 30, color: C.cian, letterSpacing: 2, whiteSpace: 'nowrap'}}>NUEVOS VIDEOS · MIÉRCOLES Y SÁBADOS</div>
    </div>
  </AbsoluteFill>
);

// ---------- Hoja del elenco (para revisión) ----------
const Ficha: React.FC<{nombre: string; rol: string; color: string; children: React.ReactNode}> = ({nombre, rol, color, children}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 420}}>
    <div style={{height: 640, display: 'flex', alignItems: 'flex-end'}}>{children}</div>
    <div style={{marginTop: 12, background: '#fff', border: `6px solid ${T}`, borderRadius: 22, boxShadow: `0 9px 0 ${T}`, padding: '12px 20px', width: 380, textAlign: 'center'}}>
      <div style={{fontFamily: FUENTE_TITULO, fontSize: 54, color, WebkitTextStroke: `3px ${T}`, paintOrder: 'stroke fill'}}>{nombre}</div>
      <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 25, color: T, lineHeight: 1.2}}>{rol}</div>
    </div>
  </div>
);

export const ElencoAtemporales: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #5FE3D6 0%, ${C.turquesa} 60%, ${C.turquesaOscuro} 100%)`}}>
    <div style={{position: 'absolute', top: 34, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <TextoMarca texto="EL ELENCO DE LOS ATEMPORALES" tam={70} />
    </div>
    <div style={{position: 'absolute', top: 150, left: 40, right: 40, display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end'}}>
      <Ficha nombre="Profe Edwin" rol="Explica con calma y celebra cada pregunta" color={C.amarillo}>
        <ProfeEdwin alto={620} expresion="feliz" pose="explica" idle={false} />
      </Ficha>
      <Ficha nombre="Tempo" rol="Robot del año 2388: datos curiosos y portal del tiempo" color={C.cian}>
        <Tempo alto={500} expresion="feliz" pose="saluda" idle={false} />
      </Ficha>
      <Ficha nombre="Sofi" rol="10 años · curiosa, pregunta y experimenta" color={C.amarillo}>
        <Sofi alto={460} expresion="feliz" pose="quieto" idle={false} />
      </Ficha>
      <Ficha nombre="Mateo" rol="9 años · divertido, se equivoca y aprende" color={C.verde}>
        <Mateo alto={450} expresion="guino" pose="saluda" idle={false} />
      </Ficha>
    </div>
  </AbsoluteFill>
);

// Expresiones y poses para revisar el motor de personajes.
export const ExpresionesAtemporales: React.FC = () => {
  const ex: Expresion[] = ['normal', 'feliz', 'sorpresa', 'pensando', 'preocupado', 'guino'];
  const poses = ['quieto', 'senala', 'explica', 'celebra', 'saluda', 'piensa'] as const;
  return (
    <AbsoluteFill style={{background: '#F4F7FB'}}>
      <div style={{display: 'flex', justifyContent: 'space-around', paddingTop: 20}}>
        {ex.map((e, i) => (
          <div key={e} style={{textAlign: 'center', fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 24}}>
            <ProfeEdwin alto={330} expresion={e} pose={poses[i]} idle={false} habla={e === 'normal' ? 0.7 : 0} />
            <div>{e} · {poses[i]}</div>
          </div>
        ))}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-around', paddingTop: 30}}>
        {ex.map((e, i) => (
          <div key={e} style={{display: 'flex', alignItems: 'flex-end', gap: 2}}>
            <Tempo alto={170} expresion={e} pose={poses[i]} idle={false} />
            <Sofi alto={160} expresion={e} pose={poses[(i + 2) % 6]} idle={false} />
            <Mateo alto={155} expresion={e} pose={poses[(i + 4) % 6]} idle={false} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cortinilla animada (3,5 s) ----------
export const CortinillaAtemporales: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const abre = spring({frame: f, fps, config: {damping: 14}});
  const llega = spring({frame: f - 12, fps, config: {damping: 11}});
  const texto = spring({frame: f - 34, fps, config: {damping: 9}});
  const sale = interpolate(f, [92, 105], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #1B2F7A 0%, ${C.noche} 55%, ${C.nocheProfunda} 100%)`, opacity: sale}}>
      <Estrellas ancho={1920} alto={1080} n={160} semilla="cort" />
      <div style={{position: 'absolute', left: 960 - 420, top: 470 - 420}}>
        <Portal r={420} abre={abre} giro={f * 3} />
      </div>
      <div style={{position: 'absolute', left: 960 - 185, top: 120, transform: `translateY(${(1 - llega) * -500}px) scale(${0.3 + 0.7 * llega}) rotate(${(1 - llega) * 360}deg)`}}>
        <Tempo alto={500} expresion={f > 40 ? 'feliz' : 'sorpresa'} pose={f > 40 ? 'celebra' : 'quieto'} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', transform: `scale(${texto})`}}>
        <Cinta ancho={980} tam={118} />
      </div>
    </AbsoluteFill>
  );
};
