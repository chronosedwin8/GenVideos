import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {Fondo, LogoEO, Pildora, Subtitulos, TituloContorno, type VarianteFondo} from '../Basicos';
import {FotoMedio, Icono, iconoO} from '../medios/Medio';
import {planificar, type BloqueResuelto} from '../motor-plan';
import {Efectos} from '../Efectos';
import type {BloqueV, EspecEpisodio, EspecVertical} from '../motor-tipos';
import {contorno, entrada, progreso, useSegundos} from '../tiempo';
import type {Tema} from '../tipos';

/**
 * Motor de Shorts verticales NATIVOS (1080×1920): cada Short tiene su guion, su voz y escenas diseñadas para el formato.
 * Zonas seguras de YouTube Shorts: el contenido va entre y = 250 y 1480 y deja libres los 140 px de la derecha
 * (botones) y los ~330 px de abajo (título y canal). Los subtítulos van justo encima de esa franja.
 */

const ESC = {x: 50, y: 250, w: 880, h: 1230};
const SUB_ABAJO = 340;

const colorDe = (tema: Tema, c?: string) => {
  if (!c) return undefined;
  const m: Record<string, string> = {
    blanco: 'white', negro: '#000', amarillo: tema.colores.acento, verde: tema.colores.acento2, magenta: tema.colores.acento3,
    turquesa: tema.colores.acento4, rojo: tema.colores.rojo, azul: tema.colores.azul, naranja: tema.colores.principal, oscuro: tema.colores.oscuro,
  };
  return m[c] ?? c;
};

/** Duración en frames de un Short vertical (su manifest + 0,8 s de cola). */
export const duracionVertical = (v: EspecVertical, fps = 30) => Math.ceil((v.manifest.duracion_total + 0.8) * fps);

const Escenario: React.FC<{children: React.ReactNode; justify?: React.CSSProperties['justifyContent']; gap?: number}> = ({children, justify = 'center', gap = 40}) => (
  <div style={{position: 'absolute', left: ESC.x, top: ESC.y, width: ESC.w, height: ESC.h, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: justify, gap}}>
    {children}
  </div>
);

/* ───────── Hoja de Excel vertical ───────── */

const letraIdx = (l: string) => l.toUpperCase().charCodeAt(0) - 65;
const ref = (r: string) => {
  const m = /^([A-Za-z])(\d+)$/.exec(r.trim());
  return m ? {c: letraIdx(m[1]), f: parseInt(m[2], 10)} : {c: 0, f: 1};
};

type HojaB = Extract<BloqueV, {tipo: 'hoja'}>;

const HojaV: React.FC<{tema: Tema; b: HojaB; desde: number}> = ({tema, b, desde}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const c0 = letraIdx(b.primeraCol ?? 'A');
  const nf = b.filas ?? 8;
  const ALTO = nf > 9 ? 70 : 82;
  const CAB = 70;
  const BORDE = 12; // 6 px de borde a cada lado: se suma al ancho para que no recorte la última columna
  // Escala: lo que permita el alto (máx. 1,3) y el ancho; luego las columnas se estiran para ocupar
  // todo el ancho seguro, así la hoja nunca queda angosta ni con la última columna cortada.
  const sumaBase = b.anchos.reduce((a, v) => a + v, 0);
  const altoTotal = 72 + 110 + 54 + nf * ALTO + (b.notas?.length ?? 0) * 110;
  const anchoDisp = ESC.w - 24;
  const escala = Math.min(1.3, (ESC.h - 40) / altoTotal, anchoDisp / (CAB + sumaBase + BORDE));
  const factor = Math.max(1, (anchoDisp / escala - CAB - BORDE) / sumaBase);
  const anchos = b.anchos.map((w) => Math.floor(w * factor));
  const x = (c: number) => CAB + anchos.slice(0, c - c0).reduce((a, v) => a + v, 0);
  const caja = (r: string) => {
    const {c, f} = ref(r);
    return {x: x(c), y: (f - 1) * ALTO, w: anchos[c - c0] ?? 150, h: ALTO};
  };
  const rango = (r: string) => {
    const [a, z] = r.split(':');
    const A = caja(a);
    const Z = caja(z ?? a);
    return {x: Math.min(A.x, Z.x), y: Math.min(A.y, Z.y), w: Math.abs(Z.x - A.x) + Z.w, h: Math.abs(Z.y - A.y) + Z.h};
  };
  const escr = (b.escritura ?? []) as unknown as {celda: string; texto: string; desde: number; duracion?: number; enter?: number}[];
  const activa = [...escr].filter((w) => w.desde <= s).pop();
  const escrito = (w: (typeof escr)[number]) => {
    const dur = w.duracion ?? Math.max(0.8, w.texto.length / 16);
    const n = Math.round(progreso(s, w.desde, dur) * w.texto.length);
    const fin = w.enter ?? w.desde + dur + 0.25;
    return {texto: w.texto.slice(0, n), listo: s >= fin, fin};
  };
  const fx = activa ? escrito(activa).texto + (!escrito(activa).listo && Math.floor(s * 2.5) % 2 === 0 ? '|' : '') : b.fx ?? '';
  const e = entrada(s, fps, desde, 150);
  const anchoTotal = CAB + anchos.reduce((a, v) => a + v, 0) + BORDE;
  const celdas = b.celdas as unknown as (Omit<HojaB['celdas'][number], 'desde' | 'hasta'> & {desde?: number; hasta?: number})[];
  return (
    <div style={{transform: `scale(${escala * (0.85 + 0.15 * e)})`, opacity: e, transformOrigin: 'center center', width: anchoTotal, flex: 'none'}}>
      <div style={{width: anchoTotal, boxSizing: 'border-box', background: 'white', border: '6px solid #000', borderRadius: 26, boxShadow: '14px 14px 0 rgba(0,0,0,0.85)', overflow: 'hidden', fontFamily: 'Segoe UI, Poppins, sans-serif'}}>
        <div style={{background: '#217346', color: 'white', height: 72, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', fontSize: 32, fontWeight: 700}}>
          <div style={{width: 46, height: 46, background: 'white', color: '#217346', borderRadius: 8, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>X</div>
          <div style={{whiteSpace: 'nowrap', overflow: 'hidden'}}>{b.archivo ?? 'Libro1.xlsx'}</div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-start', borderBottom: '2px solid #DDD', minHeight: 96, padding: '14px 0'}}>
          <div style={{width: 90, textAlign: 'center', color: '#666', fontStyle: 'italic', fontFamily: 'serif', fontSize: 40, lineHeight: '64px'}}>fx</div>
          <div style={{flex: 1, fontFamily: 'Consolas, JetBrains Mono, monospace', fontVariantLigatures: 'none', fontSize: 40, lineHeight: 1.35, color: '#111', paddingRight: 20, wordBreak: 'break-all'}}>{fx}</div>
        </div>
        <div style={{position: 'relative', height: 54 + nf * ALTO}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 54, background: '#F0F0F0', borderBottom: '2px solid #CCC'}}>
            {anchos.map((w, i) => (
              <div key={i} style={{position: 'absolute', left: x(c0 + i), width: w, height: 54, lineHeight: '54px', textAlign: 'center', fontSize: 30, color: '#444', borderRight: '2px solid #D6D6D6'}}>
                {String.fromCharCode(65 + c0 + i)}
              </div>
            ))}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 54, bottom: 0}}>
            {new Array(nf).fill(0).map((_, r) => (
              <div key={r} style={{position: 'absolute', top: r * ALTO, left: 0, right: 0, height: ALTO, borderBottom: '2px solid #E4E4E4'}}>
                <div style={{position: 'absolute', left: 0, width: CAB, height: ALTO, background: '#F0F0F0', borderRight: '2px solid #CCC', textAlign: 'center', lineHeight: `${ALTO}px`, fontSize: 28, color: '#555'}}>
                  {r + 1}
                </div>
                {anchos.map((w, i) => (
                  <div key={i} style={{position: 'absolute', left: x(c0 + i), width: w, height: ALTO, borderRight: '2px solid #E4E4E4'}} />
                ))}
              </div>
            ))}
            {celdas.map((c, i) => {
              if (c.hasta !== undefined && s >= c.hasta) return null;
              const w = escr.filter((q) => q.celda === c.ref && q.desde <= s).pop();
              const es = w ? escrito(w) : null;
              const d0 = es ? Math.max(es.fin, c.desde ?? 0) : c.desde ?? 0;
              let texto: string | number | null = null;
              let k = 1;
              if (es && !es.listo) texto = es.texto;
              else if (s >= d0) {
                texto = c.valor;
                k = entrada(s, fps, d0, 220);
              }
              if (texto === null) return null;
              const bx = caja(c.ref);
              const brillo = s >= d0 && s < d0 + 0.6 && (c.desde !== undefined || es) ? 1 - (s - d0) / 0.6 : 0;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute', left: bx.x, top: bx.y, width: bx.w, height: bx.h, padding: '0 20px', boxSizing: 'border-box',
                    display: 'flex', alignItems: 'center', justifyContent: c.alinear === 'right' ? 'flex-end' : c.alinear === 'center' ? 'center' : 'flex-start',
                    fontSize: es && !es.listo ? 34 : 40, fontWeight: c.negrita ? 800 : 600, color: c.color ?? '#111',
                    fontFamily: es && !es.listo ? 'Consolas, JetBrains Mono, monospace' : undefined,
                    background: c.fondo ?? (brillo ? `rgba(255,229,0,${0.6 * brillo})` : undefined),
                    whiteSpace: 'nowrap', overflow: es && !es.listo ? 'visible' : 'hidden', zIndex: es && !es.listo ? 5 : 1,
                    transform: `scale(${0.6 + 0.4 * k})`,
                    outline: es && !es.listo ? '5px solid #217346' : undefined,
                  }}
                >
                  {texto}
                </div>
              );
            })}
            {((b.resaltes ?? []) as unknown as {rango: string; desde: number; hasta?: number; color?: string}[]).map((r, i) => {
              if (s < r.desde || (r.hasta !== undefined && s >= r.hasta)) return null;
              const bx = rango(r.rango);
              const k = entrada(s, fps, r.desde, 200);
              return (
                <div key={`r${i}`} style={{position: 'absolute', left: bx.x - 4, top: bx.y - 4, width: bx.w + 8, height: bx.h + 8, border: `7px solid ${r.color ?? tema.colores.acento3}`, borderRadius: 10, opacity: k, boxShadow: `0 0 0 4px rgba(255,255,255,0.7)`, zIndex: 8}} />
              );
            })}
          </div>
        </div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, marginTop: 34}}>
        {((b.notas ?? []) as unknown as {texto: string; desde: number; hasta?: number; color?: string}[]).map((n, i) =>
          s >= n.desde && (n.hasta === undefined || s < n.hasta) ? (
            <div key={i} style={{transform: `scale(${entrada(s, fps, n.desde)})`, background: n.color ?? tema.colores.oscuro, color: n.color ? 'white' : tema.colores.acento4, fontFamily: tema.fuentes.titulo, fontSize: 54, padding: '10px 34px', borderRadius: 60, border: '5px solid #000', boxShadow: '8px 8px 0 #000', textShadow: contorno(2, '#000', false), whiteSpace: 'nowrap'}}>
              {n.texto}
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
};

/* ───────── Fórmula grande ───────── */

type FormulaB = Extract<BloqueV, {tipo: 'formula'}>;
const COLORES_PARTE = ['#FFE500', '#3DD6C8', '#FF8FC8', '#9BE15D', '#FFB300'];

const FormulaV: React.FC<{tema: Tema; b: FormulaB; desde: number}> = ({tema, b, desde}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const partes = (b.partes ?? []) as unknown as {texto: string; nota: string; desde: number; color?: string}[];
  // Segmenta la fórmula marcando cada parte (primera aparición) con su color cuando ya llegó su momento.
  const marcas: {i: number; f: number; color: string; activa: boolean}[] = [];
  partes.forEach((p, k) => {
    const i = b.formula.indexOf(p.texto);
    if (i >= 0) marcas.push({i, f: i + p.texto.length, color: p.color ?? COLORES_PARTE[k % COLORES_PARTE.length], activa: s >= p.desde});
  });
  const segs: {t: string; color?: string}[] = [];
  let i = 0;
  for (const m of [...marcas].sort((a, z) => a.i - z.i)) {
    if (m.i < i) continue;
    if (m.i > i) segs.push({t: b.formula.slice(i, m.i)});
    segs.push({t: b.formula.slice(m.i, m.f), color: m.activa ? m.color : undefined});
    i = m.f;
  }
  if (i < b.formula.length) segs.push({t: b.formula.slice(i)});
  // Cortes de línea solo después de separadores (; , / * + & =), nunca a mitad de un nombre de función.
  const conCortes = (t: string) => t.replace(/([;,/*+&=])/g, '$1​');
  const e = entrada(s, fps, desde, 160);
  const tam = Math.max(54, Math.min(76, Math.floor(790 / (b.formula.length * 0.6))));
  return (
    <Escenario gap={36}>
      {b.titulo ? <Pildora tema={tema} texto={b.titulo} desde={desde} tamano={56} /> : null}
      <div style={{transform: `scale(${0.8 + 0.2 * e})`, opacity: e, width: ESC.w, background: '#1E1E1E', border: '6px solid #000', borderRadius: 30, boxShadow: '14px 14px 0 #000', padding: '40px 40px'}}>
        <div style={{fontFamily: 'Consolas, JetBrains Mono, monospace', fontVariantLigatures: 'none', fontSize: tam, lineHeight: 1.4, color: 'white', overflowWrap: 'break-word', wordBreak: 'normal'}}>
          {segs.map((g, k) => (
            <span key={k} style={{background: g.color ? g.color : undefined, color: g.color ? '#000' : 'white', borderRadius: 10, padding: g.color ? '0 4px' : 0}}>
              {conCortes(g.t)}
            </span>
          ))}
        </div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 20, width: ESC.w}}>
        {partes.map((p, k) =>
          s >= p.desde ? (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20, transform: `translateX(${(1 - entrada(s, fps, p.desde)) * -300}px)`, opacity: entrada(s, fps, p.desde)}}>
              <div style={{width: 44, height: 44, borderRadius: 12, background: p.color ?? COLORES_PARTE[k % COLORES_PARTE.length], border: '4px solid #000', flex: 'none'}} />
              <div style={{fontFamily: tema.fuentes.texto, fontWeight: 800, fontSize: 48, color: 'white', textShadow: contorno(4, '#000', false), lineHeight: 1.15}}>{p.nota}</div>
            </div>
          ) : null,
        )}
      </div>
    </Escenario>
  );
};

/* ───────── Bloques sencillos ───────── */

const Tarjetica: React.FC<{tema: Tema; children: React.ReactNode; color?: string; desde: number}> = ({children, color, desde}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const e = entrada(s, fps, desde);
  return (
    <div style={{width: ESC.w, background: 'white', border: '6px solid #000', borderLeft: `26px solid ${color ?? '#000'}`, borderRadius: 28, boxShadow: '12px 12px 0 #000', padding: '30px 36px', transform: `scale(${0.7 + 0.3 * e}) rotate(${(1 - e) * -3}deg)`, opacity: e}}>
      {children}
    </div>
  );
};

const RenderV: React.FC<{tema: Tema; b: BloqueResuelto<BloqueV>}> = ({tema, b}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const d = b.de;
  switch (b.tipo) {
    case 'gancho': {
      const g = b as Extract<BloqueV, {tipo: 'gancho'}>;
      return (
        <Escenario gap={44}>
          {g.icono ? <div style={{transform: `scale(${entrada(s, fps, d, 140)}) rotate(${Math.sin(s * 2) * 4}deg)`, filter: 'drop-shadow(12px 14px 0 rgba(0,0,0,0.45))'}}>{iconoO(g.icono, 300, <span style={{fontSize: 260}}>{g.icono}</span>)}</div> : null}
          <TituloContorno tema={tema} desde={d} tamano={130} rotacion={-3} lineas={g.lineas.map((l) => ({...l, color: colorDe(tema, l.color)}))} />
          {g.sub ? <Pildora tema={tema} texto={g.sub} desde={d + 0.35} tamano={58} /> : null}
        </Escenario>
      );
    }
    case 'hoja':
      return (
        <Escenario>
          <HojaV tema={tema} b={b as HojaB} desde={d} />
        </Escenario>
      );
    case 'formula':
      return <FormulaV tema={tema} b={b as FormulaB} desde={d} />;
    case 'cifra': {
      const c = b as Extract<BloqueV, {tipo: 'cifra'}>;
      const e = entrada(s, fps, d, 130);
      return (
        <Escenario gap={30}>
          {c.icono ? iconoO(c.icono, 240, <span style={{fontSize: 200}}>{c.icono}</span>) : null}
          <div style={{fontFamily: tema.fuentes.titulo, fontSize: c.valor.length > 6 ? 200 : 280, lineHeight: 1, color: colorDe(tema, c.color) ?? tema.colores.acento, textShadow: contorno(14, '#000'), transform: `scale(${0.4 + 0.6 * e}) rotate(-4deg)`}}>{c.valor}</div>
          <div style={{fontFamily: tema.fuentes.texto, fontWeight: 800, fontSize: 56, color: 'white', textAlign: 'center', textShadow: contorno(5, '#000', false), opacity: progreso(s, d + 0.3, 0.3), lineHeight: 1.2}}>{c.texto}</div>
        </Escenario>
      );
    }
    case 'lista': {
      const l = b as Extract<BloqueV, {tipo: 'lista'}>;
      return (
        <Escenario gap={26}>
          {l.titulo ? <TituloContorno tema={tema} desde={d} tamano={96} rotacion={0} lineas={[{texto: l.titulo, color: 'white'}]} /> : null}
          {(l.items as unknown as {texto: string; desde: number; icono?: string}[]).map((it, k) =>
            s >= it.desde ? (
              <Tarjetica key={k} tema={tema} desde={it.desde} color={[tema.colores.acento2, tema.colores.acento3, tema.colores.azul, tema.colores.principal][k % 4]}>
                <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
                  {it.icono ? iconoO(it.icono, 90, <span style={{fontSize: 76}}>{it.icono}</span>) : null}
                  <div style={{fontFamily: tema.fuentes.texto, fontWeight: 800, fontSize: 50, lineHeight: 1.15, color: tema.colores.texto}}>{it.texto}</div>
                </div>
              </Tarjetica>
            ) : null,
          )}
        </Escenario>
      );
    }
    case 'comparar': {
      const c = b as unknown as {arriba: {titulo: string; texto: string; icono?: string; color?: string}; abajo: {titulo: string; texto: string; icono?: string; color?: string; desde: number}};
      const lado = (x: typeof c.arriba, desde: number, malo: boolean) => (
        <Tarjetica tema={tema} desde={desde} color={colorDe(tema, x.color) ?? (malo ? tema.colores.rojo : tema.colores.acento2)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            {iconoO(x.icono ?? (malo ? '❌' : '✅'), 92, <span style={{fontSize: 80}}>{x.icono ?? (malo ? '❌' : '✅')}</span>)}
            <div style={{fontFamily: tema.fuentes.titulo, fontSize: 74, lineHeight: 1, color: malo ? tema.colores.rojo : tema.colores.acento2}}>{x.titulo}</div>
          </div>
          <div style={{fontFamily: tema.fuentes.texto, fontWeight: 700, fontSize: 46, marginTop: 16, lineHeight: 1.2, color: tema.colores.texto, wordBreak: 'break-word'}}>{x.texto}</div>
        </Tarjetica>
      );
      return (
        <Escenario gap={50}>
          {lado(c.arriba, d, true)}
          {s >= c.abajo.desde ? lado(c.abajo, c.abajo.desde, false) : <div style={{height: 300}} />}
        </Escenario>
      );
    }
    case 'teclas': {
      const t = b as Extract<BloqueV, {tipo: 'teclas'}>;
      return (
        <Escenario gap={60}>
          <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
            {t.teclas.map((k, i) => {
              const e = entrada(s, fps, d + i * 0.2, 200);
              const pulsa = Math.sin(Math.max(0, s - d - 0.6) * 6) > 0.6 ? 10 : 0;
              return (
                <React.Fragment key={i}>
                  {i > 0 ? <div style={{fontFamily: tema.fuentes.titulo, fontSize: 120, color: 'white', textShadow: contorno(8, '#000')}}>+</div> : null}
                  <div style={{minWidth: 230, height: 230, padding: '0 30px', background: 'white', border: '8px solid #000', borderRadius: 36, boxShadow: `0 ${22 - pulsa}px 0 #000`, transform: `translateY(${pulsa}px) scale(${e})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: tema.fuentes.titulo, fontSize: k.length > 3 ? 90 : 130, color: tema.colores.texto}}>
                    {k}
                  </div>
                </React.Fragment>
              );
            })}
          </div>
          {t.texto ? <TituloContorno tema={tema} desde={d + 0.4} tamano={80} rotacion={-2} lineas={[{texto: t.texto, color: 'white'}]} /> : null}
        </Escenario>
      );
    }
    case 'icono': {
      const c = b as Extract<BloqueV, {tipo: 'icono'}>;
      return (
        <Escenario gap={40}>
          <div style={{transform: `scale(${entrada(s, fps, d, 120)}) rotate(${Math.sin(s * 2.2) * 5}deg)`, filter: 'drop-shadow(14px 16px 0 rgba(0,0,0,0.45))'}}>{iconoO(c.icono, 440, <span style={{fontSize: 380}}>{c.icono}</span>)}</div>
          {c.texto ? <TituloContorno tema={tema} desde={d + 0.2} tamano={110} rotacion={-3} lineas={[{texto: c.texto}]} /> : null}
          {c.sub ? <Pildora tema={tema} texto={c.sub} desde={d + 0.5} tamano={54} /> : null}
        </Escenario>
      );
    }
    case 'foto': {
      const f = b as Extract<BloqueV, {tipo: 'foto'}>;
      return (
        <Escenario gap={40}>
          <div style={{transform: `rotate(-2deg) scale(${0.85 + 0.15 * entrada(s, fps, d)})`}}>
            <FotoMedio src={f.src} ancho={ESC.w} alto={720} desde={d} />
          </div>
          {f.titulo ? <TituloContorno tema={tema} desde={d + 0.2} tamano={100} rotacion={-3} lineas={[{texto: f.titulo}]} /> : null}
          {f.texto ? <div style={{fontFamily: tema.fuentes.texto, fontWeight: 800, fontSize: 50, color: 'white', textAlign: 'center', textShadow: contorno(5, '#000', false)}}>{f.texto}</div> : null}
        </Escenario>
      );
    }
    case 'cta': {
      const c = b as Extract<BloqueV, {tipo: 'cta'}>;
      const latido = 1 + 0.05 * Math.sin(s * 7);
      return (
        <Escenario gap={46}>
          <div style={{transform: `scale(${entrada(s, fps, d, 140)})`}}>
            <LogoEO tema={tema} tamano={230} />
          </div>
          <TituloContorno tema={tema} desde={d + 0.15} tamano={104} rotacion={-3} lineas={[{texto: c.texto ?? 'VIDEO COMPLETO', color: 'white'}, {texto: 'EN EL CANAL 👆'}]} />
          <Pildora tema={tema} texto="🛒 edwinortiz.net/tienda" desde={d + 0.5} tamano={58} />
          <div style={{transform: `scale(${entrada(s, fps, d + 0.8) * latido})`, background: tema.colores.rojo, color: 'white', fontFamily: tema.fuentes.titulo, fontSize: 78, padding: '14px 60px', borderRadius: 24, border: '6px solid #000', boxShadow: '10px 10px 0 #000', textShadow: contorno(3, '#000', false)}}>
            SÍGUEME 🔔
          </div>
        </Escenario>
      );
    }
    case 'pildora': {
      const p = b as Extract<BloqueV, {tipo: 'pildora'}>;
      return (
        <div style={{position: 'absolute', left: ESC.x, width: ESC.w, top: p.abajo ? ESC.y + ESC.h - 110 : ESC.y - 10, display: 'flex', justifyContent: 'center', zIndex: 30}}>
          <Pildora tema={tema} texto={p.texto} desde={d} tamano={56} />
        </div>
      );
    }
    default:
      return null;
  }
};

const CapaV: React.FC<{de: number; a: number; children: React.ReactNode}> = ({de, a, children}) => {
  const s = useSegundos();
  if (s < de - 0.02 || s >= a) return null;
  const salida = a === Infinity ? 1 : 1 - progreso(s, a - 0.15, 0.15);
  return <AbsoluteFill style={{opacity: salida}}>{children}</AbsoluteFill>;
};

const EscenaV: React.FC<{tema: Tema; esp: EspecVertical['escenas'][string]; palabras: EspecVertical['manifest']['escenas'][number]['palabras']; duracion: number}> = ({tema, esp, palabras, duracion}) => {
  const plan = React.useMemo(() => planificar(esp, palabras, duracion), [esp, palabras, duracion]);
  return (
    <>
      {plan.map((b, i) => (
        <CapaV key={i} de={b.de} a={b.a}>
          <RenderV tema={tema} b={b} />
        </CapaV>
      ))}
      <Efectos plan={plan as never} />
    </>
  );
};

/** Cabecera fija: logo + etiqueta del tema, y barra de progreso del Short. */
const Cabecera: React.FC<{tema: Tema; texto?: string; total: number}> = ({tema, texto, total}) => {
  const s = useSegundos();
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, height: 14, width: `${Math.min(1, s / total) * 100}%`, background: tema.colores.acento, boxShadow: '0 4px 0 #000'}} />
      <div style={{position: 'absolute', left: ESC.x, top: 150, display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{transform: 'scale(0.42)', transformOrigin: 'left center', width: 110, height: 110, display: 'flex', alignItems: 'center'}}>
          <LogoEO tema={tema} tamano={220} />
        </div>
        {texto ? (
          <div style={{background: '#217346', color: 'white', fontFamily: tema.fuentes.titulo, fontSize: 46, padding: '6px 26px', borderRadius: 16, border: '5px solid #000', boxShadow: '6px 6px 0 #000', letterSpacing: 1}}>{texto}</div>
        ) : null}
      </div>
    </>
  );
};

/** Short vertical nativo completo: fondo, escenas con su voz, subtítulos grandes y cabecera. */
export const ShortVertical: React.FC<{tema: Tema; esp: EspecEpisodio; n: number}> = ({tema, esp, n}) => {
  const {fps} = useVideoConfig();
  const v = (esp.verticales ?? [])[n];
  const base = `${esp.canal}/${esp.slug}/${v.id}`;
  const m = v.manifest;
  const pausa = m.pausa_entre_escenas ?? 0.4;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {m.escenas.map((e, i) => {
        const def = v.escenas[e.num];
        const desde = Math.round(e.inicio * fps);
        const sig = m.escenas[i + 1];
        const hasta = sig ? Math.round(sig.inicio * fps) : Math.ceil((e.inicio + e.duracion + pausa + 0.8) * fps);
        return (
          <Sequence key={e.num} from={desde} durationInFrames={Math.max(1, hasta - desde)} name={`${v.id} · ${e.num}`}>
            <Fondo tema={tema} variante={(def?.fondo ?? v.fondo ?? esp.fondoBase ?? 'naranja') as VarianteFondo} semilla={`${v.id}${e.num}`} />
            {def ? <EscenaV tema={tema} esp={def} palabras={e.palabras} duracion={e.duracion} /> : null}
            <div style={{position: 'absolute', left: 0, top: 0, width: 1080 - 90, height: 1920}}>
              <Subtitulos tema={tema} palabras={e.palabras} maxPalabras={3} tamano={76} abajo={SUB_ABAJO} />
            </div>
            <Audio src={staticFile(`${base}/${e.audio}`)} />
          </Sequence>
        );
      })}
      <Cabecera tema={tema} texto={v.cabecera} total={m.duracion_total} />
    </AbsoluteFill>
  );
};

export {Icono};
