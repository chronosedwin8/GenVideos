import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {esMedio, ICONOS, imagenDe} from './catalogo';

export {esMedio, existeMedio, imagenDe, mediosFaltantes, proporcion} from './catalogo';
export type {ImagenCat} from './catalogo';

/**
 * Íconos e imágenes de bibliotecas abiertas (ver scripts/medios.py y docs/medios.md), para todos los canales.
 *
 * Una referencia de medio es:
 *   'fluent-emoji:robot'  → ícono de Iconify (el SVG vive en catalogo.json: el render no usa internet)
 *   'img:eniac'           → imagen en public/medios/imagenes/ (con su crédito en el catálogo)
 * Cualquier otro texto (p. ej. un emoji '🤖') se dibuja como texto, igual que antes.
 */

/** Ruta para <Img>/staticFile: acepta 'img:nombre' o una ruta normal dentro de public/. */
export const rutaImagen = (src: string) => staticFile(imagenDe(src)?.archivo ?? src);

const EMOJI = '"Segoe UI Emoji", "Noto Color Emoji", "Apple Color Emoji", sans-serif';

/** Los SVG con degradados traen ids: se renombran por instancia para que dos íconos iguales no choquen. */
const conIdsUnicos = (body: string, sufijo: string) => {
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (!ids.length) return body;
  let b = body;
  for (const id of ids) {
    const nuevo = `${id}-${sufijo}`;
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    b = b
      .replace(new RegExp(`id="${esc}"`, 'g'), `id="${nuevo}"`)
      .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${nuevo})`)
      .replace(new RegExp(`href="#${esc}"`, 'g'), `href="#${nuevo}"`);
  }
  return b;
};

/**
 * Ícono genérico: referencia de Iconify, imagen del catálogo o emoji.
 * `tam` es el alto en px; `color` solo afecta a los íconos de línea (los de color traen los suyos).
 */
export const Icono: React.FC<{v: string; tam: number; color?: string; style?: React.CSSProperties; radio?: number}> = ({v, tam, color, style, radio}) => {
  const sufijo = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  if (!esMedio(v)) {
    return <span style={{fontFamily: EMOJI, fontSize: tam * 0.86, lineHeight: 1, display: 'inline-block', ...style}}>{v}</span>;
  }
  const img = imagenDe(v);
  if (img) {
    return <Img src={staticFile(img.archivo)} style={{width: tam, height: tam, objectFit: 'cover', borderRadius: radio ?? tam * 0.18, display: 'block', ...style}} />;
  }
  const ic = ICONOS[v];
  if (!ic) {
    // Falta en el catálogo: se ve en la vista previa y `npm run validar` lo reporta.
    return (
      <span style={{width: tam, height: tam, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '4px dashed red', color: 'red', fontSize: tam * 0.4, fontWeight: 900, ...style}}>?</span>
    );
  }
  return (
    <svg
      width={(tam * ic.w) / ic.h}
      height={tam}
      viewBox={`0 0 ${ic.w} ${ic.h}`}
      style={{display: 'block', color: color ?? 'currentColor', flex: 'none', ...style}}
      dangerouslySetInnerHTML={{__html: conIdsUnicos(ic.body, sufijo)}}
    />
  );
};

/** Igual que <Icono>, pero si `v` no es un medio usa el elemento original (para no cambiar lo que ya existe). */
export const iconoO = (v: string | undefined, tam: number, original: React.ReactNode, color?: string) =>
  esMedio(v) ? <Icono v={v} tam={tam} color={color} /> : original;

/**
 * Foto o ilustración del catálogo con marco, acercamiento lento (Ken Burns) y crédito sobre la imagen.
 * El crédito en pantalla es obligatorio para CC BY y de buena práctica para las demás.
 */
export const FotoMedio: React.FC<{
  src: string;
  ancho: number;
  alto: number;
  /** segundo de la escena en que aparece (para el movimiento) */
  desde?: number;
  zoom?: boolean;
  /** 'contain' para diagramas o fotos que no se deben recortar */
  ajuste?: 'cover' | 'contain';
  borde?: string;
  sombra?: string;
  radio?: number;
  fondo?: string;
  fuenteCredito?: string;
}> = ({src, ancho, alto, desde = 0, zoom = true, ajuste = 'cover', borde = '6px solid #000', sombra = '12px 12px 0 #000', radio = 26, fondo = '#fff', fuenteCredito}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const img = imagenDe(src);
  const t = frame / fps - desde;
  const escala = zoom && ajuste === 'cover' ? interpolate(t, [0, 12], [1.0, 1.09], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  return (
    <div style={{position: 'relative', width: ancho, height: alto, border: borde, boxShadow: sombra, borderRadius: radio, overflow: 'hidden', background: fondo, flex: 'none'}}>
      {img || !esMedio(src) ? (
        <Img src={rutaImagen(src)} style={{width: '100%', height: '100%', objectFit: ajuste, transform: `scale(${escala})`, transformOrigin: '50% 45%'}} />
      ) : (
        <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'red', fontSize: 40, fontWeight: 900}}>falta {src}</div>
      )}
      {img ? (
        <div
          style={{
            position: 'absolute',
            right: 10,
            bottom: 10,
            maxWidth: ancho - 20,
            background: 'rgba(0,0,0,0.62)',
            color: 'white',
            fontFamily: fuenteCredito ?? 'Segoe UI, sans-serif',
            fontSize: Math.max(15, Math.round(ancho / 60)),
            fontWeight: 600,
            padding: '3px 10px',
            borderRadius: 8,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {img.credito}
        </div>
      ) : null}
    </div>
  );
};
