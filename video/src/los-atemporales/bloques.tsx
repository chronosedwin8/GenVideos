import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {entrada, progreso, useSegundos} from '../comun/tiempo';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from './tema';
import {FiguraVista} from './dibujos';
import {FotoMedio, iconoO, proporcion} from '../comun/medios/Medio';
import {Portal, TextoMarca} from './marca';
import type {CatScratch, Figura} from './motor-tipos';

/* Bloques visuales del motor de Los Atemporales. Todos se dibujan dentro de la "zona" libre (W×H) que dejan los personajes. */

const T = C.tinta;
export const SOMBRA = `0 10px 0 ${T}`;
const EMOJI = '"Segoe UI Emoji", "Noto Color Emoji", sans-serif';

export const colorA = (c?: string, defecto: string = C.turquesa) => {
  if (!c) return defecto;
  const m: Record<string, string> = {
    rojo: C.rojo,
    amarillo: C.amarillo,
    turquesa: C.turquesa,
    noche: C.noche,
    cian: C.cian,
    verde: C.verde,
    naranja: C.naranja,
    violeta: C.violeta,
    blanco: C.blanco,
    tinta: C.tinta,
    arena: C.arena,
  };
  return m[c] ?? c;
};

/** Texto con **resaltado** (color de acento) y `código`. */
export const Rico: React.FC<{texto: string; acento?: string}> = ({texto, acento = C.rojo}) => {
  const partes = texto.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith('**') ? (
          <span key={i} style={{color: acento, fontWeight: 900}}>
            {p.slice(2, -2)}
          </span>
        ) : p.startsWith('`') ? (
          <span key={i} style={{fontFamily: 'JetBrains Mono, monospace', background: 'rgba(0,0,0,0.08)', padding: '0 8px', borderRadius: 8}}>
            {p.slice(1, -1)}
          </span>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
    </>
  );
};

const usePop = (desde: number, rigidez = 170) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, desde, rigidez);
  return {p, s, fps, estilo: {opacity: Math.min(1, p * 1.4), transform: `scale(${0.6 + 0.4 * p}) translateY(${(1 - p) * 40}px)`} as React.CSSProperties};
};

const Caja: React.FC<{children: React.ReactNode; style?: React.CSSProperties; fondo?: string}> = ({children, style, fondo = '#fff'}) => (
  <div style={{background: fondo, border: `6px solid ${T}`, borderRadius: 30, boxShadow: SOMBRA, ...style}}>{children}</div>
);

const Encabezado: React.FC<{texto: string; tam?: number; color?: string; desde: number}> = ({texto, tam = 64, color = '#fff', desde}) => {
  const {estilo} = usePop(desde);
  return (
    <div style={{...estilo, display: 'flex', justifyContent: 'center'}}>
      <TextoMarca texto={texto} tam={tam} color={color} style={{whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.1}} />
    </div>
  );
};

export const ajustarTam = (texto: string, ancho: number, max: number, factor = 0.56) => Math.min(max, Math.floor(ancho / (Math.max(texto.length, 1) * factor)));

/* ───────── Título ───────── */
export const TituloA: React.FC<{lineas: {texto: string; color?: string; tamano?: number}[]; sub?: string; rotacion?: number; desde: number; W: number}> = ({lineas, sub, rotacion = -2, desde, W}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `rotate(${rotacion}deg)`}}>
      {lineas.map((l, i) => {
        const p = entrada(s, fps, desde + i * 0.18, 200);
        const tam = ajustarTam(l.texto, W - 60, l.tamano ?? 150);
        return (
          <div key={i} style={{transform: `scale(${p})`, opacity: Math.min(1, p * 2)}}>
            <TextoMarca texto={l.texto} tam={tam} color={colorA(l.color, C.amarillo)} />
          </div>
        );
      })}
      {sub ? <PildoraA texto={sub} desde={desde + 0.4 + lineas.length * 0.18} /> : null}
    </div>
  );
};

/* ───────── Píldora ───────── */
export const PildoraA: React.FC<{texto: string; desde: number; color?: string; tam?: number}> = ({texto, desde, color = C.rojo, tam = 46}) => {
  const {estilo} = usePop(desde, 220);
  return (
    <div
      style={{
        ...estilo,
        background: colorA(color, C.rojo),
        color: color === 'amarillo' || color === 'blanco' ? T : '#fff',
        fontFamily: FUENTE_TEXTO,
        fontWeight: 900,
        fontSize: tam,
        padding: `${tam * 0.22}px ${tam * 0.6}px`,
        borderRadius: 999,
        border: `5px solid ${T}`,
        boxShadow: `0 7px 0 ${T}`,
        whiteSpace: 'nowrap',
      }}
    >
      <Rico texto={texto} acento={C.amarillo} />
    </div>
  );
};

/* ───────── Tarjeta ───────── */
export const TarjetaA: React.FC<{titulo: string; texto: string; fig?: Figura; fuente?: string; color?: string; desde: number; ancho: number; compacta?: boolean}> = ({titulo, texto, fig, fuente, color, desde, ancho, compacta}) => {
  const {estilo} = usePop(desde);
  const c = colorA(color);
  const tamFig = compacta ? 130 : 190;
  return (
    <Caja style={{...estilo, width: ancho, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
      <div style={{background: c, borderBottom: `6px solid ${T}`, padding: '18px 30px', display: 'flex', justifyContent: 'center'}}>
        <TextoMarca texto={titulo} tam={ajustarTam(titulo, ancho - 70, compacta ? 54 : 66)} color={c === C.amarillo ? '#fff' : C.amarillo} />
      </div>
      <div style={{padding: compacta ? '22px 26px' : '30px 40px', display: 'flex', flexDirection: compacta ? 'column' : 'row', alignItems: 'center', gap: compacta ? 14 : 34, flex: 1}}>
        {fig && (fig.icono || fig.dibujo) ? <FiguraVista {...fig} tam={tamFig} /> : null}
        <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: compacta ? 36 : 44, lineHeight: 1.28, color: T, textAlign: compacta || !fig ? 'center' : 'left'}}>
          <Rico texto={texto} />
        </div>
      </div>
      {fuente ? (
        <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 24, color: '#5B6478', padding: '0 30px 18px', textAlign: 'right'}}>Fuente: {fuente}</div>
      ) : null}
    </Caja>
  );
};

export const TarjetasA: React.FC<{titulo?: string; items: ({titulo: string; texto: string; desde?: number; color?: string; fuente?: string} & Figura)[]; desde: number; W: number}> = ({titulo, items, desde, W}) => {
  const cols = items.length === 4 ? 2 : items.length;
  const gap = 34;
  const ancho = Math.min(cols === 1 ? 1100 : 640, (W - 40 - gap * (cols - 1)) / cols);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
      {titulo ? <Encabezado texto={titulo} desde={desde} tam={ajustarTam(titulo, W - 80, 70)} /> : null}
      <div style={{display: 'flex', flexWrap: 'wrap', gap, justifyContent: 'center', width: W - 20}}>
        {items.map((it, i) => (
          <TarjetaA key={i} titulo={it.titulo} texto={it.texto} fig={it} color={it.color} fuente={it.fuente} desde={it.desde ?? desde + 0.25 * i} ancho={ancho} compacta />
        ))}
      </div>
    </div>
  );
};

/* ───────── Lista ───────── */
export const ListaA: React.FC<{titulo?: string; numerada?: boolean; items: {texto: string; desde: number; icono?: string; color?: string}[]; desde: number; W: number; H: number}> = ({titulo, numerada, items, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const tam = items.length > 5 ? 34 : items.length > 4 ? 38 : 42;
  const ultimo = items.reduce((k, it, i) => (s >= it.desde ? i : k), -1);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: items.length > 5 ? 14 : 20, maxHeight: H}}>
      {titulo ? <Encabezado texto={titulo} desde={desde} tam={ajustarTam(titulo, W - 80, 66)} /> : null}
      {items.map((it, i) => {
        const p = entrada(s, fps, it.desde);
        const activo = i === ultimo;
        return (
          <div
            key={i}
            style={{
              opacity: Math.min(1, p * 1.5),
              transform: `translateX(${(1 - p) * -120}px) scale(${activo ? 1.03 : 1})`,
              width: Math.min(W - 60, 1150),
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              background: activo ? '#fff' : 'rgba(255,255,255,0.88)',
              border: `5px solid ${T}`,
              borderRadius: 24,
              boxShadow: `0 7px 0 ${T}`,
              padding: '12px 26px',
            }}
          >
            <div
              style={{
                minWidth: tam * 1.7,
                height: tam * 1.7,
                borderRadius: 999,
                background: colorA(it.color, numerada ? C.rojo : C.amarillo),
                border: `4px solid ${T}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: numerada ? FUENTE_TITULO : EMOJI,
                fontSize: tam * (numerada ? 1.05 : 0.95),
                color: '#fff',
                WebkitTextStroke: numerada ? `3px ${T}` : undefined,
                paintOrder: 'stroke fill',
              }}
            >
              {numerada ? i + 1 : iconoO(it.icono, tam * 1.15, it.icono ?? '✔️', T)}
            </div>
            <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: tam, color: T, lineHeight: 1.2}}>
              <Rico texto={it.texto} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── Piezas (cuadrícula de figuras que aparecen y se iluminan) ───────── */
export const PiezasA: React.FC<{titulo?: string; columnas?: number; items: ({texto: string; sub?: string; desde: number; color?: string} & Figura)[]; desde: number; W: number; H: number}> = ({titulo, columnas, items, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const cols = columnas ?? (items.length <= 3 ? items.length : items.length === 4 ? 4 : 3);
  const filas = Math.ceil(items.length / cols);
  const gap = 26;
  const ancho = Math.min(380, (W - 40 - gap * (cols - 1)) / cols);
  const altoDisp = H - (titulo ? 120 : 0) - gap * (filas - 1);
  const alto = Math.min(ancho * 1.05, altoDisp / filas);
  const tamFig = Math.min(ancho * 0.6, alto - (items.some((i) => i.sub) ? 120 : 90));
  const ultimo = items.reduce((k, it, i) => (s >= it.desde ? i : k), -1);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
      {titulo ? <Encabezado texto={titulo} desde={desde} tam={ajustarTam(titulo, W - 80, 66)} /> : null}
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${ancho}px)`, gap}}>
        {items.map((it, i) => {
          const p = entrada(s, fps, it.desde, 190);
          const activo = i === ultimo;
          return (
            <div
              key={i}
              style={{
                height: alto,
                opacity: Math.min(1, p * 1.5),
                transform: `scale(${(0.5 + 0.5 * p) * (activo ? 1.05 : 1)})`,
                background: activo ? colorA(it.color, C.amarillo) : '#fff',
                border: `6px solid ${T}`,
                borderRadius: 28,
                boxShadow: SOMBRA,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: 10,
              }}
            >
              <FiguraVista {...it} tam={tamFig} />
              <div style={{fontFamily: FUENTE_TITULO, fontSize: ajustarTam(it.texto, ancho - 30, 46, 0.52), color: T, textAlign: 'center', lineHeight: 1}}>{it.texto}</div>
              {it.sub ? <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 26, color: '#3B4252', textAlign: 'center', lineHeight: 1.15}}>{it.sub}</div> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ───────── Comparar ───────── */
type Col = {titulo: string; icono?: string; color?: string; desde?: number; items: {texto: string; desde: number; icono?: string}[]};
export const CompararA: React.FC<{titulo?: string; izq: Col; der: Col; desde: number; W: number}> = ({titulo, izq, der, desde, W}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const ancho = Math.min(620, (W - 140) / 2);
  const col = (c: Col, d: number, defecto: string) => {
    const p = entrada(s, fps, c.desde ?? d);
    const cc = colorA(c.color, defecto);
    return (
      <Caja style={{width: ancho, overflow: 'hidden', opacity: Math.min(1, p * 1.5), transform: `scale(${0.7 + 0.3 * p})`}}>
        <div style={{background: cc, borderBottom: `6px solid ${T}`, padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'center'}}>
          {c.icono ? iconoO(c.icono, 64, <span style={{fontFamily: EMOJI, fontSize: 56}}>{c.icono}</span>, '#fff') : null}
          <TextoMarca texto={c.titulo} tam={ajustarTam(c.titulo, ancho - (c.icono ? 120 : 50), 60)} color="#fff" />
        </div>
        <div style={{padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14}}>
          {c.items.map((it, i) => {
            const q = entrada(s, fps, it.desde);
            return (
              <div key={i} style={{opacity: Math.min(1, q * 1.5), transform: `translateY(${(1 - q) * 30}px)`, display: 'flex', gap: 16, alignItems: 'center', fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 38, color: T, lineHeight: 1.2}}>
                {iconoO(it.icono, 48, <span style={{fontFamily: EMOJI, fontSize: 42}}>{it.icono ?? '•'}</span>, T)}
                <span>
                  <Rico texto={it.texto} />
                </span>
              </div>
            );
          })}
        </div>
      </Caja>
    );
  };
  const vs = entrada(s, fps, (der.desde ?? desde) + 0.1, 220);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
      {titulo ? <Encabezado texto={titulo} desde={desde} tam={ajustarTam(titulo, W - 80, 66)} /> : null}
      <div style={{display: 'flex', gap: 30, alignItems: 'flex-start'}}>
        {col(izq, desde, C.turquesa)}
        <div style={{alignSelf: 'center', transform: `scale(${vs})`}}>
          <TextoMarca texto="VS" tam={70} color={C.rojo} />
        </div>
        {col(der, desde + 0.3, C.violeta)}
      </div>
    </div>
  );
};

/* ───────── Analogía: pieza = cosa conocida ───────── */
export const AnalogiaA: React.FC<{titulo?: string; items: ({texto: string; es: string; icono2: string; desde: number; color?: string} & Figura)[]; desde: number; W: number; H: number}> = ({titulo, items, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const alto = Math.min(210, (H - (titulo ? 120 : 0) - 24 * items.length) / items.length);
  const ancho = Math.min(W - 60, 1200);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
      {titulo ? <Encabezado texto={titulo} desde={desde} tam={ajustarTam(titulo, W - 80, 66)} /> : null}
      {items.map((it, i) => {
        const p = entrada(s, fps, it.desde);
        const q = entrada(s, fps, it.desde + 0.6);
        return (
          <div key={i} style={{width: ancho, height: alto, display: 'flex', alignItems: 'center', gap: 24, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * -100}px)`}}>
            <Caja style={{flex: 1, height: '100%', display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px'}}>
              <FiguraVista {...it} tam={alto * 0.72} />
              <div style={{fontFamily: FUENTE_TITULO, fontSize: ajustarTam(it.texto, ancho / 2 - alto - 60, 60), color: T}}>{it.texto}</div>
            </Caja>
            <div style={{transform: `scale(${q})`}}>
              <TextoMarca texto="=" tam={90} color={C.amarillo} />
            </div>
            <Caja fondo={colorA(it.color, C.amarillo)} style={{flex: 1, height: '100%', display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', opacity: Math.min(1, q * 1.5), transform: `scale(${0.6 + 0.4 * q})`}}>
              {iconoO(it.icono2, alto * 0.62, <span style={{fontFamily: EMOJI, fontSize: alto * 0.55}}>{it.icono2}</span>, T)}
              <div style={{fontFamily: FUENTE_TITULO, fontSize: ajustarTam(it.es, ancho / 2 - alto - 40, 58), color: T}}>{it.es}</div>
            </Caja>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── Cifra ───────── */
export const CifraA: React.FC<{valor: string; texto: string; fuente?: string; color?: string; icono?: string; desde: number; W: number}> = ({valor, texto, fuente, color, icono, desde, W}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, desde, 150);
  const m = /^([^\d]*)([\d.,]+)(.*)$/.exec(valor);
  let mostrado = valor;
  if (m) {
    const limpio = m[2].replace(/\./g, '').replace(',', '.');
    const num = parseFloat(limpio);
    const dec = m[2].includes(',') ? m[2].split(',')[1].length : 0;
    const k = progreso(s, desde, 1.1);
    const v = num * k;
    const txt = dec ? v.toFixed(dec).replace('.', ',') : Math.round(v).toLocaleString('es-CO');
    mostrado = `${m[1]}${txt}${m[3]}`;
  }
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 1.5)}}>
      {icono ? iconoO(icono, 140, <span style={{fontFamily: EMOJI, fontSize: 120}}>{icono}</span>, '#fff') : null}
      <TextoMarca texto={mostrado} tam={ajustarTam(valor, W - 80, 230, 0.6)} color={colorA(color, C.amarillo)} />
      <Caja style={{padding: '20px 40px', maxWidth: W - 80}}>
        <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 44, color: T, textAlign: 'center', lineHeight: 1.25}}>
          <Rico texto={texto} />
        </div>
      </Caja>
      {fuente ? <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 28, color: '#fff', textShadow: `0 3px 0 ${T}`}}>Fuente: {fuente}</div> : null}
    </div>
  );
};

/* ───────── Barras horizontales ───────── */
export const BarrasA: React.FC<{titulo?: string; items: {texto: string; valor: number; desde?: number; color?: string}[]; fuente?: string; sufijo?: string; desde: number; W: number}> = ({titulo, items, fuente, sufijo = ' %', desde, W}) => {
  const s = useSegundos();
  const max = sufijo.includes('%') ? 100 : Math.max(...items.map((i) => i.valor), 1);
  const ancho = Math.min(W - 80, 1250);
  const etiqueta = Math.min(420, ancho * 0.36);
  const barra = ancho - etiqueta - 170;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
      {titulo ? <Encabezado texto={titulo} desde={desde} tam={ajustarTam(titulo, W - 80, 62)} /> : null}
      <Caja style={{padding: '30px 36px', display: 'flex', flexDirection: 'column', gap: 18, width: ancho}}>
        {items.map((it, i) => {
          const d = it.desde ?? desde + 0.3 + i * 0.25;
          const k = progreso(s, d, 0.9);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, opacity: s >= d - 0.05 ? 1 : 0.15}}>
              <div style={{width: etiqueta, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 32, color: T, textAlign: 'right', lineHeight: 1.1}}>{it.texto}</div>
              <div style={{width: barra, height: 50, background: '#E6EAF0', borderRadius: 14, border: `4px solid ${T}`, overflow: 'hidden'}}>
                <div style={{width: `${(it.valor / max) * 100 * k}%`, height: '100%', background: colorA(it.color, C.turquesa)}} />
              </div>
              <div style={{width: 130, fontFamily: FUENTE_TITULO, fontSize: 48, color: T}}>
                {Math.round(it.valor * k)}
                {sufijo}
              </div>
            </div>
          );
        })}
        {fuente ? <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 24, color: '#5B6478', textAlign: 'right'}}>Fuente: {fuente}</div> : null}
      </Caja>
    </div>
  );
};

/* ───────── Chat con un asistente de IA genérico ───────── */
export const ChatA: React.FC<{titulo?: string; mensajes: {rol: 'yo' | 'ia'; texto: string; desde: number}[]; nota?: string; desde: number; W: number; H: number}> = ({titulo = 'Asistente de IA', mensajes, nota, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, desde);
  const ancho = Math.min(W - 60, 1150);
  const visibles = mensajes.filter((m) => s >= m.desde - 0.1);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`}}>
      <Caja style={{width: ancho, height: Math.min(H - 70, 720), overflow: 'hidden', display: 'flex', flexDirection: 'column'}} fondo="#F4F6FA">
        <div style={{background: C.noche, padding: '16px 28px', display: 'flex', alignItems: 'center', gap: 16, borderBottom: `6px solid ${T}`}}>
          <div style={{width: 46, height: 46, borderRadius: 999, background: C.cian, border: `4px solid ${T}`, fontFamily: EMOJI, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✨</div>
          <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 34, color: '#fff'}}>{titulo}</div>
          <div style={{marginLeft: 'auto', fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 22, color: C.noche, background: C.amarillo, borderRadius: 999, padding: '4px 16px'}}>Recreación</div>
        </div>
        <div style={{flex: 1, padding: '22px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 16, overflow: 'hidden'}}>
          {visibles.map((m, i) => {
            const q = entrada(s, fps, m.desde);
            const yo = m.rol === 'yo';
            const letras = yo ? m.texto.length : Math.floor(interpolate(s, [m.desde, m.desde + Math.max(1, m.texto.length / 45)], [0, m.texto.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
            return (
              <div
                key={i}
                style={{
                  alignSelf: yo ? 'flex-end' : 'flex-start',
                  maxWidth: '82%',
                  background: yo ? C.turquesa : '#fff',
                  border: `4px solid ${T}`,
                  borderRadius: 24,
                  borderBottomRightRadius: yo ? 6 : 24,
                  borderBottomLeftRadius: yo ? 24 : 6,
                  padding: '14px 22px',
                  fontFamily: FUENTE_TEXTO,
                  fontWeight: 700,
                  fontSize: 32,
                  lineHeight: 1.3,
                  color: T,
                  opacity: Math.min(1, q * 1.5),
                  transform: `translateY(${(1 - q) * 30}px)`,
                  whiteSpace: 'pre-wrap',
                }}
              >
                <Rico texto={m.texto.slice(0, letras)} acento={yo ? '#fff' : C.rojo} />
              </div>
            );
          })}
        </div>
      </Caja>
      {nota ? <PildoraA texto={nota} desde={desde + 0.5} color="amarillo" tam={32} /> : null}
    </div>
  );
};

/* ───────── Bloques tipo Scratch ───────── */
const CAT: Record<CatScratch, {fondo: string; borde: string}> = {
  evento: {fondo: '#FFBF00', borde: '#CC9900'},
  control: {fondo: '#FFAB19', borde: '#CF8B17'},
  movimiento: {fondo: '#4C97FF', borde: '#3373CC'},
  apariencia: {fondo: '#9966FF', borde: '#774DCB'},
  sonido: {fondo: '#CF63CF', borde: '#BD42BD'},
  sensores: {fondo: '#5CB1D6', borde: '#2E8EB8'},
  operadores: {fondo: '#59C059', borde: '#389438'},
  variables: {fondo: '#FF8C1A', borde: '#DB6E00'},
  lapiz: {fondo: '#0FBD8C', borde: '#0B8E69'},
};

/** Dibuja el texto de un bloque: (valor) = óvalo blanco, <condición> = hexágono celeste. */
const TextoBloque: React.FC<{texto: string; tam: number}> = ({texto, tam}) => {
  const partes = texto.split(/(\([^)]*\)|<[^>]*>)/g).filter(Boolean);
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap: 10, flexWrap: 'nowrap'}}>
      {partes.map((p, i) =>
        p.startsWith('(') ? (
          <span key={i} style={{background: '#fff', color: '#575E75', borderRadius: 999, padding: `2px ${tam * 0.5}px`, fontSize: tam * 0.9, border: '2px solid rgba(0,0,0,0.15)'}}>
            {p.slice(1, -1)}
          </span>
        ) : p.startsWith('<') ? (
          <span key={i} style={{background: CAT.sensores.fondo, color: '#fff', padding: `4px ${tam * 0.7}px`, fontSize: tam * 0.9, clipPath: 'polygon(14px 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0 50%)', border: 'none'}}>
            {p.slice(1, -1).replace(/[()]/g, '')}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </span>
  );
};

type Fila = {texto: string; cat: CatScratch; nivel?: number; c?: boolean; sombrero?: boolean; desde?: number; mal?: boolean};

export const ScratchA: React.FC<{
  titulo?: string;
  pila: Fila[];
  resaltar?: {fila: number; desde: number; hasta?: number}[];
  notas?: {texto: string; desde: number; icono?: string}[];
  sello?: {tipo: 'mal' | 'bien'; desde: number};
  desde: number;
  W: number;
  H: number;
}> = ({titulo, pila, resaltar = [], notas = [], sello, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const alto = Math.min(78, (H - (titulo ? 130 : 30)) / (pila.length + pila.filter((f) => f.c).length * 0.45 + 0.6));
  const tam = alto * 0.42;
  const sangria = alto * 0.6;
  // Posición vertical de cada fila (las C añaden un pie al cerrar).
  const ys: number[] = [];
  let y = 0;
  const pies: {y: number; nivel: number; cat: CatScratch; desde?: number}[] = [];
  const abiertas: {nivel: number; cat: CatScratch; desde?: number}[] = [];
  pila.forEach((f, i) => {
    const n = f.nivel ?? 0;
    while (abiertas.length && abiertas[abiertas.length - 1].nivel >= n) {
      const a = abiertas.pop()!;
      pies.push({y, nivel: a.nivel, cat: a.cat, desde: a.desde});
      y += alto * 0.45;
    }
    ys[i] = y;
    y += alto;
    if (f.c) abiertas.push({nivel: n, cat: f.cat, desde: f.desde});
  });
  while (abiertas.length) {
    const a = abiertas.pop()!;
    pies.push({y, nivel: a.nivel, cat: a.cat, desde: a.desde});
    y += alto * 0.45;
  }
  const altoTotal = y;
  const anchoPila = Math.min(notas.length ? W * 0.56 : W - 80, 900);
  const vis = (d?: number) => entrada(s, fps, d ?? desde, 200);
  const brazos = pila
    .map((f, i) => ({f, i}))
    .filter(({f}) => f.c)
    .map(({f, i}) => {
      const n = f.nivel ?? 0;
      const pie = pies.find((p) => p.nivel === n && p.y > ys[i])!;
      return {x: n * sangria, y0: ys[i] + alto, y1: pie.y, cat: f.cat, desde: f.desde};
    });
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
      {titulo ? <Encabezado texto={titulo} desde={desde} tam={ajustarTam(titulo, W - 80, 62)} /> : null}
      <div style={{display: 'flex', gap: 40, alignItems: 'center'}}>
        <div style={{position: 'relative', width: anchoPila, height: altoTotal + 20}}>
          {brazos.map((b, i) => {
            const p = vis(b.desde);
            return <div key={`b${i}`} style={{position: 'absolute', left: b.x, top: b.y0 - 4, width: sangria * 0.8, height: b.y1 - b.y0 + 8, background: CAT[b.cat].fondo, borderLeft: `3px solid ${CAT[b.cat].borde}`, opacity: Math.min(1, p * 1.5)}} />;
          })}
          {pies.map((pie, i) => {
            const p = vis(pie.desde);
            return (
              <div key={`p${i}`} style={{position: 'absolute', left: pie.nivel * sangria, top: pie.y, width: Math.min(anchoPila * 0.55, 420), height: alto * 0.45, background: CAT[pie.cat].fondo, border: `3px solid ${CAT[pie.cat].borde}`, borderRadius: '0 0 12px 12px', opacity: Math.min(1, p * 1.5)}} />
            );
          })}
          {pila.map((f, i) => {
            const p = vis(f.desde);
            const res = resaltar.some((r) => r.fila === i && s >= r.desde && s < (r.hasta ?? Infinity));
            const c = CAT[f.cat];
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: (f.nivel ?? 0) * sangria,
                  top: ys[i],
                  height: alto,
                  minWidth: 260,
                  background: c.fondo,
                  border: `3px solid ${c.borde}`,
                  borderRadius: f.sombrero ? `${alto * 0.9}px ${alto * 0.9}px 12px 12px` : 12,
                  padding: `0 ${tam * 0.9}px`,
                  display: 'flex',
                  alignItems: 'center',
                  fontFamily: FUENTE_TEXTO,
                  fontWeight: 900,
                  fontSize: tam,
                  color: '#fff',
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, p * 1.5),
                  transform: `translateX(${(1 - p) * -60}px)`,
                  boxShadow: res ? `0 0 0 6px ${C.amarillo}, 0 0 30px 10px ${C.amarillo}` : f.mal ? `0 0 0 5px ${C.rojo}` : '0 4px 0 rgba(0,0,0,0.25)',
                  zIndex: 2,
                }}
              >
                <TextoBloque texto={f.texto} tam={tam} />
              </div>
            );
          })}
          {sello ? <Sello texto={sello.tipo === 'mal' ? '✗' : '✓'} bien={sello.tipo === 'bien'} desde={sello.desde} tam={200} /> : null}
        </div>
        {notas.length ? (
          <div style={{display: 'flex', flexDirection: 'column', gap: 16, width: W - anchoPila - 100}}>
            {notas.map((n, i) => {
              const p = entrada(s, fps, n.desde);
              return (
                <Caja key={i} style={{padding: '14px 20px', display: 'flex', gap: 14, alignItems: 'center', opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 60}px)`}}>
                  {n.icono ? iconoO(n.icono, 46, <span style={{fontFamily: EMOJI, fontSize: 40}}>{n.icono}</span>, T) : null}
                  <span style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 32, color: T, lineHeight: 1.2}}>
                    <Rico texto={n.texto} />
                  </span>
                </Caja>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/* ───────── Sello ✓ / ✗ ───────── */
export const Sello: React.FC<{texto: string; bien?: boolean; desde: number; tam?: number}> = ({texto, bien, desde, tam = 150}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  if (s < desde) return null;
  const p = entrada(s, fps, desde, 260);
  const corto = texto.length <= 2;
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10, pointerEvents: 'none'}}>
      <div
        style={{
          transform: `scale(${2 - p}) rotate(-12deg)`,
          opacity: Math.min(1, p * 2),
          background: bien ? C.verde : C.rojo,
          color: '#fff',
          border: `8px solid ${T}`,
          borderRadius: corto ? 999 : 30,
          width: corto ? tam : undefined,
          height: corto ? tam : undefined,
          padding: corto ? 0 : '14px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FUENTE_TITULO,
          fontSize: corto ? tam * 0.62 : tam * 0.6,
          boxShadow: SOMBRA,
          whiteSpace: 'nowrap',
        }}
      >
        {texto}
      </div>
    </div>
  );
};

/* ───────── Quiz ───────── */
export const QuizA: React.FC<{n: number; total: number; pregunta: string; opciones: string[]; correcta: number; cuenta?: number; respuesta: number; explica?: string; desde: number; W: number}> = ({
  n,
  total,
  pregunta,
  opciones,
  correcta,
  cuenta,
  respuesta,
  explica,
  desde,
  W,
}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, desde);
  const rev = s >= respuesta;
  const ancho = Math.min(W - 60, 1200);
  const restante = cuenta !== undefined ? Math.max(0, Math.ceil(5 - (s - cuenta))) : 0;
  const enCuenta = cuenta !== undefined && s >= cuenta && !rev && s < cuenta + 5;
  const letras = ['A', 'B', 'C', 'D'];
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
        <PildoraA texto={`QUIZ · ${n} de ${total}`} desde={desde} color="rojo" tam={40} />
        {enCuenta ? (
          <div style={{width: 92, height: 92, borderRadius: 999, background: C.amarillo, border: `6px solid ${T}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE_TITULO, fontSize: 60, color: T, transform: `scale(${1 + 0.12 * Math.max(0, 1 - ((s - cuenta!) % 1) * 3)})`}}>
            {restante}
          </div>
        ) : null}
      </div>
      <Caja style={{width: ancho, padding: '26px 40px'}}>
        <div style={{fontFamily: FUENTE_TITULO, fontSize: ajustarTam(pregunta, ancho * 1.9, 64, 0.5), color: T, textAlign: 'center', lineHeight: 1.15}}>{pregunta}</div>
      </Caja>
      <div style={{display: 'flex', flexDirection: opciones.length > 2 || opciones.some((o) => o.length > 22) ? 'column' : 'row', gap: 18, width: ancho}}>
        {opciones.map((o, i) => {
          const q = entrada(s, fps, desde + 0.3 + i * 0.2);
          const ok = i === correcta;
          const fondo = rev ? (ok ? C.verde : '#D7DEE8') : '#fff';
          return (
            <div
              key={i}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                background: fondo,
                border: `6px solid ${T}`,
                borderRadius: 24,
                boxShadow: `0 8px 0 ${T}`,
                padding: '14px 24px',
                opacity: Math.min(1, q * 1.5) * (rev && !ok ? 0.6 : 1),
                transform: `scale(${(0.7 + 0.3 * q) * (rev && ok ? 1.04 : 1)})`,
              }}
            >
              <div style={{minWidth: 70, height: 70, borderRadius: 999, background: rev && ok ? '#fff' : C.noche, color: rev && ok ? C.verde : '#fff', border: `4px solid ${T}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE_TITULO, fontSize: 44}}>
                {rev && ok ? '✓' : letras[i]}
              </div>
              <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 40, color: rev && ok ? '#fff' : T, lineHeight: 1.15}}>{o}</div>
            </div>
          );
        })}
      </div>
      {explica && rev ? <PildoraA texto={explica} desde={respuesta + 0.3} color="amarillo" tam={36} /> : null}
    </div>
  );
};

/* ───────── Pizarra ───────── */
export const PizarraA: React.FC<{titulo?: string; lineas: {texto: string; desde: number; color?: string}[]; fuente?: string; desde: number; W: number; H: number}> = ({titulo, lineas, fuente, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, desde);
  const ancho = Math.min(W - 40, 1300);
  const largo = Math.max(...lineas.map((l) => l.texto.length), titulo?.length ?? 0);
  const tam = Math.min(58, Math.floor((ancho - 120) / (largo * 0.5)));
  return (
    <div style={{opacity: Math.min(1, p * 1.5), transform: `scale(${0.85 + 0.15 * p})`}}>
      <div style={{width: ancho, maxHeight: H - 20, background: '#8B5A2B', border: `6px solid ${T}`, borderRadius: 24, padding: 22, boxShadow: SOMBRA}}>
        <div style={{background: 'radial-gradient(circle at 30% 30%, #2B6A4F 0%, #1F4D3A 70%)', borderRadius: 12, padding: '30px 50px', display: 'flex', flexDirection: 'column', gap: 18}}>
          {titulo ? <div style={{fontFamily: FUENTE_TITULO, fontSize: tam * 1.2, color: C.amarillo, textAlign: 'center'}}>{titulo}</div> : null}
          {lineas.map((l, i) => {
            const k = progreso(s, l.desde, Math.max(0.6, l.texto.length / 40));
            const n = Math.floor(l.texto.length * k);
            return (
              <div key={i} style={{fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: tam, color: colorA(l.color, '#F5F5F0'), lineHeight: 1.25, minHeight: tam * 1.25, textShadow: '0 0 2px rgba(255,255,255,0.4)'}}>
                {l.texto.slice(0, n)}
              </div>
            );
          })}
          {fuente ? <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 26, color: '#BFD8C8', textAlign: 'right'}}>Fuente: {fuente}</div> : null}
        </div>
      </div>
    </div>
  );
};

/* ───────── Resumen ───────── */
export const ResumenA: React.FC<{titulo?: string; ideas: {texto: string; desde: number; icono?: string}[]; desde: number; W: number; H: number}> = ({titulo = 'REPASEMOS', ideas, desde, W, H}) => (
  <ListaA titulo={titulo} numerada items={ideas} desde={desde} W={W} H={H} />
);

/* ───────── Portal de misión ───────── */
export const PortalA: React.FC<{titulo: string; sub?: string; anio?: string; desde: number; W: number}> = ({titulo, sub, anio, desde, W}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const abre = entrada(s, fps, desde, 90);
  const txt = entrada(s, fps, desde + 0.5, 180);
  const r = 330;
  return (
    <div style={{position: 'relative', width: W, height: 760, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', left: W / 2 - r, top: 380 - r}}>
        <Portal r={r} abre={abre} giro={s * 90} />
      </div>
      <div style={{position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, transform: `scale(${txt})`}}>
        {anio ? <TextoMarca texto={anio} tam={150} color="#fff" /> : null}
        <TextoMarca texto={titulo} tam={ajustarTam(titulo, W - 80, 130)} color={C.amarillo} />
        {sub ? <PildoraA texto={sub} desde={desde + 0.8} color="rojo" tam={50} /> : null}
      </div>
    </div>
  );
};

/* ───────── Figura grande con etiquetas ───────── */
export const FiguraA: React.FC<Figura & {texto?: string; sub?: string; etiquetas?: {texto: string; desde: number}[]; tamano?: number; desde: number; W: number; H: number}> = ({texto, sub, etiquetas = [], tamano, desde, W, H, ...fig}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, desde, 150);
  const tam = tamano ?? Math.min(H - (texto ? 260 : 120), etiquetas.length ? W * 0.45 : W * 0.6, 560);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <div style={{transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -15}deg)`, opacity: Math.min(1, p * 1.5)}}>
          <FiguraVista {...fig} tam={tam} />
        </div>
        {texto ? <TextoMarca texto={texto} tam={ajustarTam(texto, W * 0.6, 96)} color={C.amarillo} style={{opacity: Math.min(1, p * 1.5)}} /> : null}
        {sub ? <PildoraA texto={sub} desde={desde + 0.4} color="rojo" tam={40} /> : null}
      </div>
      {etiquetas.length ? (
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, maxWidth: W - tam - 80}}>
          {etiquetas.map((e, i) => {
            const q = entrada(s, fps, e.desde);
            return (
              <Caja key={i} style={{padding: '14px 26px', opacity: Math.min(1, q * 1.5), transform: `translateX(${(1 - q) * 80}px)`}}>
                <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 38, color: T, lineHeight: 1.2}}>
                  <Rico texto={e.texto} />
                </div>
              </Caja>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

/* ───────── Foto o ilustración de la biblioteca abierta (con crédito) ───────── */
export const FotoA: React.FC<{src: string; titulo?: string; pie?: string; ajuste?: 'cover' | 'contain'; desde: number; W: number; H: number}> = ({src, titulo, pie, ajuste, desde, W, H}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, desde, 150);
  const prop = Math.max(0.7, Math.min(2.0, proporcion(src)));
  const altoMax = H - (titulo ? 150 : 40) - (pie ? 110 : 0);
  const ancho = Math.round(Math.min(W - 60, altoMax * prop, 1300));
  const alto = Math.round(ancho / prop);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
      {titulo ? <TextoMarca texto={titulo} tam={ajustarTam(titulo, W - 80, 90)} color={C.amarillo} style={{opacity: Math.min(1, p * 1.5)}} /> : null}
      <div style={{transform: `scale(${0.5 + 0.5 * p}) rotate(${(1 - p) * -8 - 1.5}deg)`, opacity: Math.min(1, p * 1.5)}}>
        <FotoMedio src={src} ancho={ancho} alto={alto} desde={desde} ajuste={ajuste} borde={`7px solid ${T}`} sombra={SOMBRA} radio={28} fuenteCredito={FUENTE_TEXTO} />
      </div>
      {pie ? <PildoraA texto={pie} desde={desde + 0.4} color="rojo" tam={44} /> : null}
    </div>
  );
};

/* ───────── Cierre: siguiente video + suscripción ───────── */
export const CierreA: React.FC<{siguiente: string; ninos: boolean; suscribir?: number; desde: number; W: number}> = ({siguiente, ninos, suscribir, desde, W}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, desde);
  const ancho = Math.min(W - 80, 1000);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
      <div style={{opacity: Math.min(1, p * 1.5), transform: `scale(${0.7 + 0.3 * p})`}}>
        <Caja style={{width: ancho, overflow: 'hidden'}}>
          <div style={{background: C.rojo, borderBottom: `6px solid ${T}`, padding: '14px 24px', display: 'flex', justifyContent: 'center'}}>
            <TextoMarca texto="PRÓXIMO VIDEO" tam={56} />
          </div>
          <div style={{background: `radial-gradient(circle at 50% 40%, #1B2F7A 0%, ${C.noche} 80%)`, padding: '40px 40px', display: 'flex', justifyContent: 'center'}}>
            <TextoMarca texto={siguiente} tam={ajustarTam(siguiente, ancho * 1.8, 74)} color="#fff" style={{whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.15}} />
          </div>
        </Caja>
      </div>
      {suscribir !== undefined ? <PildoraA texto={ninos ? '👨‍👩‍👧 Pídele a un adulto que te ayude a suscribirte' : '🔔 Suscríbete a Los Atemporales'} desde={suscribir} color="amarillo" tam={40} /> : null}
    </div>
  );
};
