import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Fondo, LogoEO, Pildora, type LineaTitulo, TituloContorno, type VarianteFondo} from './Basicos';
import type {Tema} from './tipos';
import {contorno} from './tiempo';
import {FotoMedio, Icono, imagenDe, proporcion} from './medios/Medio';

export type MiniaturaProps = {
  tema: Tema;
  lineas: LineaTitulo[];
  pildora?: string;
  /** Ruta dentro de public/ (p. ej. 'edwin-o/edwin-foto.png'). Si no hay, se usa `apoyo`. */
  foto?: string;
  /** Elemento visual alternativo a la foto (maqueta de Excel, gráfico, código…). */
  apoyo?: React.ReactNode;
  insignia?: string;
  /** Variaciones (dic 2026): fondo, lado del apoyo, sticker con el resultado y marco de color. */
  fondo?: VarianteFondo;
  apoyoA?: 'izq' | 'der';
  sticker?: string;
  marco?: string;
};

/** Ancho útil del título (px) y ancho medio de un carácter de la fuente de títulos (en em, con contorno). */
const ANCHO_TITULO = 660;
const EM_CARACTER = 0.56;

/** Reduce cada línea para que quepa en el ancho del título (las palabras largas se salían del borde). */
const ajustarLineas = (lineas: LineaTitulo[], altoUtil: number): LineaTitulo[] => {
  const porAncho = lineas.map((l) => {
    const base = l.tamano ?? 150;
    const cabe = Math.floor(ANCHO_TITULO / (Math.max(l.texto.length, 1) * EM_CARACTER));
    return {...l, tamano: Math.min(base, cabe)};
  });
  // Y que el bloque completo no choque con la píldora de abajo ni con la insignia de arriba.
  const alto = porAncho.reduce((s, l) => s + (l.tamano ?? 150), 0);
  const k = alto > altoUtil ? altoUtil / alto : 1;
  return porAncho.map((l) => ({...l, tamano: Math.floor((l.tamano ?? 150) * k)}));
};

/** Miniatura 1280×720 con el estilo actual del canal (componer como Still). */
export const Miniatura: React.FC<MiniaturaProps> = ({tema, lineas, pildora, foto, apoyo, insignia, fondo = 'naranja', apoyoA = 'izq', sticker, marco}) => {
  const der = apoyoA === 'der';
  return (
    <AbsoluteFill>
      <Fondo tema={tema} variante={fondo} />
      <AbsoluteFill style={{left: der ? 720 : 0, width: 560}}>
        {foto ? (
          <Img src={staticFile(foto)} style={{position: 'absolute', bottom: 0, left: -10, height: 690, objectFit: 'contain', filter: 'drop-shadow(10px 10px 0 rgba(0,0,0,0.35))'}} />
        ) : (
          <div style={{position: 'absolute', left: der ? 10 : 30, top: 70, width: 520, height: 580, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{apoyo}</div>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{left: der ? 0 : 560, width: 720, alignItems: 'center', justifyContent: 'center', paddingBottom: pildora ? 110 : sticker ? 130 : 0, paddingTop: insignia || der ? 80 : 0}}>
        <TituloContorno tema={tema} lineas={ajustarLineas(lineas, 720 - (pildora ? 110 : sticker ? 130 : 0) - (insignia || der ? 80 : 0) - 160)} tamano={150} rotacion={-4} desde={-5} />
      </AbsoluteFill>
      {pildora ? (
        <div style={{position: 'absolute', [der ? 'left' : 'right']: 40, bottom: 40}}>
          <Pildora tema={tema} texto={pildora} tamano={78} desde={-5} />
        </div>
      ) : null}
      {sticker ? (
        <div
          style={{
            position: 'absolute', [der ? 'right' : 'left']: der ? 380 : 380, bottom: 34, background: tema.colores.acento, color: '#000', fontFamily: tema.fuentes.titulo,
            fontSize: 64, padding: '6px 26px', borderRadius: 20, border: '6px solid #000', boxShadow: '8px 8px 0 #000', transform: 'rotate(-7deg)', whiteSpace: 'nowrap',
          }}
        >
          {sticker}
        </div>
      ) : null}
      {insignia ? (
        <div style={{position: 'absolute', right: der ? undefined : 34, left: der ? 200 : undefined, top: 28, background: tema.colores.rojo, color: 'white', fontFamily: tema.fuentes.titulo, fontSize: 52, padding: '4px 22px', borderRadius: 14, border: '5px solid #000', transform: 'rotate(6deg)', textShadow: contorno(2, '#000', false)}}>
          {insignia}
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 24, top: 22, transform: 'scale(0.5)', transformOrigin: 'top left'}}>
        <LogoEO tema={tema} tamano={150} />
      </div>
      {marco ? <AbsoluteFill style={{border: `16px solid ${marco}`, boxShadow: 'inset 0 0 0 5px #000'}} /> : null}
    </AbsoluteFill>
  );
};

/** Ícono grande o foto de la biblioteca abierta como `apoyo` de la miniatura. */
export const MiniFigura: React.FC<{v: string}> = ({v}) =>
  imagenDe(v) ? (
    <div style={{transform: 'rotate(-4deg)'}}>
      <FotoMedio src={v} ancho={500} alto={Math.round(500 / Math.max(0.8, Math.min(1.6, proporcion(v))))} zoom={false} />
    </div>
  ) : (
    <div style={{transform: 'rotate(-6deg)', filter: 'drop-shadow(12px 12px 0 rgba(0,0,0,0.45))'}}>
      <Icono v={v} tam={430} color="white" />
    </div>
  );

/** Mini maqueta de hoja para usar como `apoyo` en miniaturas. */
export const MiniHoja: React.FC<{filas: (string | number)[][]; resaltarFila?: number; formula?: string}> = ({filas, resaltarFila, formula}) => (
  <div style={{background: 'white', border: '6px solid #000', borderRadius: 18, boxShadow: '12px 12px 0 #000', overflow: 'hidden', transform: 'rotate(-4deg)', fontFamily: 'Segoe UI, Poppins, sans-serif', width: 500}}>
    <div style={{background: '#217346', color: 'white', fontWeight: 800, fontSize: 26, padding: '8px 16px'}}>X  Excel</div>
    {formula ? <div style={{fontFamily: 'Consolas, monospace', fontSize: 24, padding: '8px 14px', borderBottom: '2px solid #DDD', whiteSpace: 'nowrap', overflow: 'hidden'}}>fx {formula}</div> : null}
    {filas.map((f, i) => (
      <div key={i} style={{display: 'flex', borderBottom: '2px solid #E5E5E5', background: i === 0 ? '#E9F3EC' : i === resaltarFila ? '#FFE500' : 'white', fontWeight: i === 0 || i === resaltarFila ? 800 : 500}}>
        {f.map((c, j) => (
          <div key={j} style={{flex: 1, padding: '10px 12px', fontSize: 28, borderRight: '2px solid #E5E5E5', textAlign: j === 0 ? 'left' : 'right'}}>
            {c}
          </div>
        ))}
      </div>
    ))}
  </div>
);
