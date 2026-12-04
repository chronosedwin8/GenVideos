import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useVideoConfig} from 'remotion';
import {entrada, progreso, useSegundos} from '../comun/tiempo';
import type {EscenaManifest, Palabra} from '../comun/tipos';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from './tema';
import {Mateo, ProfeEdwin, Sofi, Tempo} from './personajes';
import {Invitado} from './invitado';
import {TextoMarca} from './marca';
import {PildoraA} from './bloques';
import {FondoAtemporales, RenderBloque, SubtitulosA} from './motor';
import {FondoDiagrama} from './diagrama';
import {planificarEscena} from './motor-plan';
import type {EpisodioA, VerticalA} from './motor-tipos';

/*
 * Shorts verticales NATIVOS de Los Atemporales (temporada 9 en adelante): guion, voz y escenas propias en 1080×1920.
 * Zonas seguras de YouTube Shorts: contenido entre y = 250 y 1480; se dejan libres los 140 px de la derecha.
 *   cabecera (logo + materia) · bloques (y 250–1130) · personaje (abajo a la izquierda) · subtítulos grandes (y ≈ 1180–1460)
 */

const ZONA = {x: 50, y: 250, w: 890, h: 880};
const T = C.tinta;

export const duracionVerticalA = (v: VerticalA, fps = 30) => Math.ceil((v.manifest.duracion_total + 0.8) * fps);

const hablaDe = (s: number, palabras: Palabra[], voz?: string) => {
  const w = palabras.find((p) => (p as Palabra & {voz?: string}).voz === voz && s >= p.inicio - 0.02 && s <= p.fin + 0.02);
  return w ? 0.25 + 0.75 * Math.abs(Math.sin((s - w.inicio) * 15)) : 0;
};

const Acompanante: React.FC<{v: VerticalA; palabras: Palabra[]; expresion?: string; pose?: string}> = ({v, palabras, expresion, pose}) => {
  const s = useSegundos();
  const quien = v.quien ?? 'tempo';
  const habla = quien === 'tempo' ? hablaDe(s, palabras, 'tempo') : quien === 'profe' ? hablaDe(s, palabras) : 0;
  const props = {expresion: (expresion ?? 'feliz') as never, pose: (pose ?? 'explica') as never, habla, mirar: 0.5};
  const alto = quien === 'tempo' ? 300 : quien === 'profe' ? 380 : 330;
  const Comp = quien === 'profe' ? ProfeEdwin : quien === 'sofi' ? Sofi : quien === 'mateo' ? Mateo : Tempo;
  return (
    <div style={{position: 'absolute', left: 30, top: 1150 - alto + 20, zIndex: 30}}>
      {quien === 'invitado' ? <Invitado alto={alto} {...props} datos={v.invitado} /> : <Comp alto={alto} {...props} />}
    </div>
  );
};

const Cabecera: React.FC<{materia: string}> = ({materia}) => (
  <div style={{position: 'absolute', top: 120, left: 40, right: 160, display: 'flex', alignItems: 'center', gap: 18, zIndex: 50}}>
    <Img src={staticFile('los-atemporales/marca/Logo.png')} style={{width: 110, height: 110}} />
    <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
      <TextoMarca texto="LOS ATEMPORALES" tam={46} color="#fff" />
      <div style={{alignSelf: 'flex-start', background: C.amarillo, border: `5px solid ${T}`, borderRadius: 14, padding: '2px 16px', fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 30, color: T}}>{materia}</div>
    </div>
  </div>
);

const Progreso: React.FC<{total: number}> = ({total}) => {
  const s = useSegundos();
  return (
    <div style={{position: 'absolute', top: 0, left: 0, width: 1080, height: 14, background: 'rgba(0,0,0,0.25)', zIndex: 80}}>
      <div style={{width: `${Math.min(100, (s / total) * 100)}%`, height: '100%', background: C.amarillo}} />
    </div>
  );
};

const EscenaV: React.FC<{esp: EpisodioA; v: VerticalA; e: EscenaManifest; ultima: boolean}> = ({esp, v, e, ultima}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const def = v.escenas[e.num] ?? {bloques: []};
  const plan = React.useMemo(() => planificarEscena({bloques: def.bloques, elenco: []}, e.palabras, e.duracion), [def, e]);
  const fondo = def.fondo ?? (esp.estilo === 'blueprint' ? 'blueprint' : 'noche');
  const fin = e.duracion;
  return (
    <AbsoluteFill>
      <FondoAtemporales variante={fondo} semilla={`v${e.num}`} />
      <Cabecera materia={esp.materia} />
      {plan.bloques.map((b, i) => {
        if (s < b.de - 0.02 || s >= b.a) return null;
        const salida = b.a === Infinity ? 1 : 1 - progreso(s, b.a - 0.18, 0.18);
        return (
          <div key={i} style={{position: 'absolute', left: ZONA.x, top: ZONA.y, width: ZONA.w, height: ZONA.h, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: salida, zIndex: b.capa ? 30 : 10}}>
            <FondoDiagrama.Provider value={fondo}>
              <RenderBloque b={b} W={ZONA.w} H={ZONA.h} ninos={esp.ninos} />
            </FondoDiagrama.Provider>
          </div>
        );
      })}
      <Acompanante v={v} palabras={e.palabras} expresion={def.expresion} pose={def.pose} />
      <div style={{position: 'absolute', top: 1150, left: 0, width: 1080, height: 330}}>
        <SubtitulosA palabras={e.palabras} x={40} w={900} tam={76} abajo={40} max={3} />
      </div>
      {ultima ? (
        <div style={{position: 'absolute', top: 1500, left: 0, right: 140, display: 'flex', justifyContent: 'center', opacity: entrada(s, fps, 0.3, 200)}}>
          <PildoraA texto="Video completo en el canal 👆" desde={0.3} color="amarillo" tam={50} />
        </div>
      ) : null}
      {ultima && s > fin - 0.6 ? null : null}
    </AbsoluteFill>
  );
};

export const VerticalAtemporales: React.FC<{esp: EpisodioA; n: number}> = ({esp, n}) => {
  const {fps} = useVideoConfig();
  const v = esp.verticales![n];
  const m = v.manifest;
  const base = `${esp.canal}/${esp.slug}/${v.id}`;
  const pausa = m.pausa_entre_escenas ?? 0.4;
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: FUENTE_TITULO}}>
      {m.escenas.map((e, i) => {
        const desde = Math.round(e.inicio * fps);
        const sig = m.escenas[i + 1];
        const hasta = sig ? Math.round(sig.inicio * fps) : Math.ceil((e.inicio + e.duracion + pausa + 0.8) * fps);
        return (
          <Sequence key={e.num} from={desde} durationInFrames={Math.max(1, hasta - desde)} name={`${v.id} · ${e.num}`}>
            <EscenaV esp={esp} v={v} e={e} ultima={i === m.escenas.length - 1} />
            <Audio src={staticFile(`${base}/${e.audio}`)} />
          </Sequence>
        );
      })}
      <Progreso total={m.duracion_total} />
    </AbsoluteFill>
  );
};
