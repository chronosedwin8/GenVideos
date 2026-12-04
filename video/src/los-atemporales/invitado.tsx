import React from 'react';
import {useCurrentFrame} from 'remotion';
import {angulos, BocaHumana, Brazo, Cejas, LINEA, OjosHumanos, T, useParpadeo, type PropsPersonaje} from './personajes';
import type {DatosInvitado} from './motor-tipos';

/*
 * Invitado histórico (temporada 9): personaje paramétrico con el mismo trazo del elenco.
 * Se configura con DatosInvitado (pelo, barba, ropa, accesorio, gafas). Habla con globos; no tiene voz.
 * Es una caricatura respetuosa: no pretende ser un retrato fiel de la persona.
 */

const PIELES = {clara: '#F2C9A0', media: '#C98B5E', oscura: '#7A4A2A'};
const ROPA_DEF: Record<NonNullable<DatosInvitado['ropa']>, string> = {tunica: '#E8DCC2', levita: '#4A3A5E', bata: '#F4F6FA', traje: '#3A4A5A', vestido: '#2E5E8A'};

export const Invitado: React.FC<PropsPersonaje & {datos?: DatosInvitado}> = ({expresion = 'normal', pose = 'quieto', habla = 0, mirar = 0, alto = 600, style, idle = true, datos}) => {
  const f = useCurrentFrame();
  const parpadea = useParpadeo(37);
  const d: DatosInvitado = datos ?? {nombre: ''};
  const piel = PIELES[d.piel ?? 'clara'];
  const ropa = d.ropa ?? 'levita';
  const cRopa = d.colorRopa ?? ROPA_DEF[ropa];
  const pelo = d.pelo ?? 'corto';
  const cPelo = d.colorPelo ?? (pelo === 'peluca' || pelo === 'canoso' ? '#ECECEC' : '#3B2A1E');
  const resp = idle ? Math.sin(f / 19) * 3 : 0;
  const [aIzq, aDer] = angulos(pose, f);
  const largo = ropa === 'tunica' || ropa === 'vestido' || ropa === 'bata';
  const conBarba = d.barba === 'larga' || d.barba === 'corta';
  const zapato = ropa === 'tunica' ? '#8B5A2B' : '#1A1A1A';
  return (
    <svg viewBox="0 0 400 660" height={alto} width={(alto * 400) / 660} style={{overflow: 'visible', ...style}}>
      <ellipse cx={200} cy={642} rx={120} ry={14} fill="rgba(0,0,0,0.18)" />
      {largo ? null : (
        <>
          <rect x={146} y={470} width={50} height={150} rx={14} fill="#2B2B33" stroke={T} strokeWidth={LINEA} />
          <rect x={204} y={470} width={50} height={150} rx={14} fill="#2B2B33" stroke={T} strokeWidth={LINEA} />
        </>
      )}
      <ellipse cx={164} cy={624} rx={40} ry={18} fill={zapato} stroke={T} strokeWidth={LINEA} />
      <ellipse cx={236} cy={624} rx={40} ry={18} fill={zapato} stroke={T} strokeWidth={LINEA} />
      <g transform={`translate(0 ${resp})`}>
        <Brazo x={118} y={330} ang={aIzq} largo={135} grosor={44} manga={cRopa} piel={piel} />
        {largo ? (
          <path d="M112 318 Q118 296 160 292 L240 292 Q282 296 288 318 L314 612 Q200 630 86 612 Z" fill={cRopa} stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
        ) : (
          <path d="M112 318 Q118 296 160 292 L240 292 Q282 296 288 318 L298 476 Q200 494 102 476 Z" fill={cRopa} stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
        )}
        {ropa === 'tunica' ? <path d="M150 300 Q200 420 262 300 M130 330 Q140 470 120 600" fill="none" stroke={T} strokeWidth={4} opacity={0.45} /> : null}
        {ropa === 'levita' ? (
          <>
            <path d="M176 292 L200 340 L224 292 Z" fill="#FFFFFF" stroke={T} strokeWidth={4} />
            <path d="M184 300 Q200 312 216 300 L210 318 Q200 326 190 318 Z" fill="#FFFFFF" stroke={T} strokeWidth={3} />
            <circle cx={200} cy={380} r={5} fill="#E0B84A" stroke={T} strokeWidth={2} />
            <circle cx={200} cy={420} r={5} fill="#E0B84A" stroke={T} strokeWidth={2} />
          </>
        ) : null}
        {ropa === 'bata' ? <path d="M200 296 L200 600 M168 300 L200 360 L232 300" fill="none" stroke={T} strokeWidth={4} /> : null}
        {ropa === 'traje' ? (
          <>
            <path d="M168 292 L232 292 L200 400 Z" fill="#F2F2F2" stroke={T} strokeWidth={4} />
            <path d="M194 300 L206 300 L212 380 L200 396 L188 380 Z" fill="#8A2E2E" stroke={T} strokeWidth={3.5} />
          </>
        ) : null}
        {ropa === 'vestido' ? <path d="M150 300 Q200 340 250 300" fill="none" stroke="#FFFFFF" strokeWidth={8} /> : null}
        <rect x={178} y={258} width={44} height={42} rx={12} fill={piel} stroke={T} strokeWidth={LINEA} />
        {/* cabeza */}
        {pelo === 'largo' || pelo === 'peluca' ? <path d="M96 170 Q90 280 130 300 L270 300 Q310 280 304 170 Z" fill={cPelo} stroke={T} strokeWidth={LINEA} /> : null}
        <circle cx={108} cy={192} r={20} fill={piel} stroke={T} strokeWidth={LINEA} />
        <circle cx={292} cy={192} r={20} fill={piel} stroke={T} strokeWidth={LINEA} />
        <ellipse cx={200} cy={180} rx={94} ry={100} fill={piel} stroke={T} strokeWidth={LINEA} />
        {pelo === 'corto' || pelo === 'largo' || pelo === 'canoso' || pelo === 'mono' ? (
          <path d="M106 170 C100 110 146 78 200 78 C258 78 304 110 294 170 C276 130 240 116 200 118 C160 116 124 130 106 170 Z" fill={cPelo} stroke={T} strokeWidth={LINEA} strokeLinejoin="round" />
        ) : null}
        {pelo === 'mono' ? <circle cx={200} cy={66} r={30} fill={cPelo} stroke={T} strokeWidth={LINEA} /> : null}
        {pelo === 'peluca' ? (
          <>
            <path d="M100 176 C92 100 150 70 200 70 C252 70 310 100 300 176 C290 140 250 112 200 114 C150 112 110 140 100 176 Z" fill={cPelo} stroke={T} strokeWidth={LINEA} />
            {[210, 252].map((y) => (
              <React.Fragment key={y}>
                <circle cx={104} cy={y} r={21} fill={cPelo} stroke={T} strokeWidth={4} />
                <circle cx={296} cy={y} r={21} fill={cPelo} stroke={T} strokeWidth={4} />
              </React.Fragment>
            ))}
          </>
        ) : null}
        {pelo === 'calvo' ? <path d="M108 190 C102 160 112 140 124 132 M292 190 C298 160 288 140 276 132" stroke={cPelo} strokeWidth={14} fill="none" strokeLinecap="round" /> : null}
        {pelo === 'tocado' ? <path d="M104 160 C100 96 150 66 200 66 C250 66 300 96 296 160 Q200 138 104 160 Z" fill={cPelo} stroke={T} strokeWidth={LINEA} /> : null}
        <Cejas cx1={160} cx2={240} y={150} ancho={40} grosor={10} expresion={expresion} color={pelo === 'peluca' ? '#8A8A8A' : cPelo} />
        <OjosHumanos cx1={160} cx2={240} cy={185} rx={16} ry={18} expresion={expresion} mirar={mirar} parpadea={parpadea} iris="#4A6A8A" />
        {d.gafas ? (
          <g fill="none" stroke={T} strokeWidth={5}>
            <circle cx={160} cy={186} r={27} />
            <circle cx={240} cy={186} r={27} />
            <path d="M187 184 L213 184" />
          </g>
        ) : null}
        <path d="M200 196 Q190 222 198 228 Q206 230 212 224" fill="none" stroke={T} strokeWidth={4.5} strokeLinecap="round" />
        {conBarba ? (
          <path
            d={d.barba === 'larga' ? 'M116 210 Q130 340 200 350 Q270 340 284 210 Q250 270 200 268 Q150 270 116 210 Z' : 'M122 214 Q134 292 200 298 Q266 292 278 214 Q246 262 200 262 Q154 262 122 214 Z'}
            fill={cPelo}
            stroke={T}
            strokeWidth={LINEA}
            strokeLinejoin="round"
          />
        ) : null}
        {d.barba && d.barba !== 'no' ? <path d="M168 236 Q200 222 232 236 Q200 248 168 236 Z" fill={cPelo} stroke={T} strokeWidth={3.5} /> : null}
        <BocaHumana cx={200} cy={conBarba ? 254 : 246} ancho={54} expresion={expresion} habla={habla} />
        <Brazo x={282} y={330} ang={aDer} largo={135} grosor={44} manga={cRopa} piel={piel} dedo={pose === 'senala'} />
        {d.accesorio === 'libro' ? (
          <g transform="translate(150 380) rotate(-8)">
            <rect x={0} y={0} width={100} height={74} rx={6} fill="#8A2E2E" stroke={T} strokeWidth={4} />
            <rect x={8} y={6} width={84} height={62} rx={4} fill="#F5E9C8" stroke={T} strokeWidth={2.5} />
            <path d="M50 6 L50 68" stroke={T} strokeWidth={3} />
          </g>
        ) : null}
        {d.accesorio === 'rollo' ? (
          <g transform="translate(140 390) rotate(-10)">
            <rect x={10} y={0} width={110} height={56} fill="#F0DDA8" stroke={T} strokeWidth={4} />
            <circle cx={10} cy={28} r={16} fill="#D9BE7A" stroke={T} strokeWidth={4} />
            <circle cx={120} cy={28} r={16} fill="#D9BE7A" stroke={T} strokeWidth={4} />
          </g>
        ) : null}
        {d.accesorio === 'lupa' ? (
          <g transform="translate(250 390) rotate(20)">
            <circle cx={0} cy={0} r={30} fill="rgba(56,225,255,0.35)" stroke={T} strokeWidth={6} />
            <rect x={-7} y={28} width={14} height={60} rx={6} fill="#6B4A2A" stroke={T} strokeWidth={4} />
          </g>
        ) : null}
        {d.accesorio === 'telescopio' ? (
          <g transform="translate(250 420) rotate(-35)">
            <rect x={0} y={-16} width={150} height={32} rx={8} fill="#B8873A" stroke={T} strokeWidth={4} />
            <rect x={140} y={-22} width={30} height={44} rx={6} fill="#8A6020" stroke={T} strokeWidth={4} />
          </g>
        ) : null}
        {d.accesorio === 'baston' ? <rect x={300} y={330} width={14} height={290} rx={7} fill="#7A5230" stroke={T} strokeWidth={4} /> : null}
      </g>
    </svg>
  );
};
