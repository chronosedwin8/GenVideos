import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useVideoConfig} from 'remotion';
import {entrada, progreso, useSegundos} from '../comun/tiempo';
import {resolverCue} from '../comun/motor-plan';
import {crearT} from '../comun/tiempo';
import type {EscenaManifest, Palabra} from '../comun/tipos';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from './tema';
import {Mateo, ProfeEdwin, Sofi, Tempo, type PropsPersonaje} from './personajes';
import {Invitado} from './invitado';
import {DiagramaA, FondoDiagrama, FUENTE_MONO} from './diagrama';
import {CortinillaAtemporales, Estrellas, TextoMarca} from './marca';
import {FiguraVista} from './dibujos';
import {FraccionesA, OperacionA} from './fracciones';
import {
  AnalogiaA,
  BarrasA,
  ChatA,
  CierreA,
  CifraA,
  CompararA,
  FiguraA,
  FotoA,
  ListaA,
  PiezasA,
  PildoraA,
  PizarraA,
  PortalA,
  QuizA,
  ResumenA,
  ScratchA,
  Sello,
  TarjetaA,
  TarjetasA,
  TituloA,
} from './bloques';
import {planificarEscena, type ActorR, type BloqueR, type GloboR} from './motor-plan';
import type {EpisodioA, EscenaA, FondoA, Lugar, Quien} from './motor-tipos';

const T = C.tinta;
const ANCHO = 1920;
const ALTO = 1080;
const PISO = 1072;

/* ───────── Fondos ───────── */
export const FondoAtemporales: React.FC<{variante?: FondoA; semilla?: string}> = ({variante = 'aula', semilla = 'f'}) => {
  const piso = (color: string, linea: string) => (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: color, borderTop: `8px solid ${linea}`}} />
  );
  switch (variante) {
    case 'noche':
      return (
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, #1B2F7A 0%, ${C.noche} 55%, ${C.nocheProfunda} 100%)`}}>
          <Estrellas ancho={ANCHO} alto={ALTO} n={140} semilla={semilla} />
        </AbsoluteFill>
      );
    case 'pasado':
      return (
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 35%, #E8C891 0%, #B98B4E 60%, #7A5730 100%)'}}>
          <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.04) 0 3px, transparent 3px 7px)'}} />
          {piso('#6B4A28', '#4A3219')}
        </AbsoluteFill>
      );
    case 'rojo':
      return (
        <AbsoluteFill style={{background: C.rojo}}>
          <AbsoluteFill style={{background: `repeating-conic-gradient(from 0deg at 50% 55%, ${C.rojoOscuro} 0deg 9deg, ${C.rojo} 9deg 18deg)`, opacity: 0.55}} />
          <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,230,0,0.25) 0%, transparent 60%)'}} />
        </AbsoluteFill>
      );
    case 'pizarra':
      return (
        <AbsoluteFill style={{background: 'radial-gradient(circle at 40% 35%, #2E7556 0%, #1F4D3A 70%, #163829 100%)'}}>
          {piso('#8B5A2B', '#5E3B1A')}
        </AbsoluteFill>
      );
    case 'cuarto':
      return (
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #8C63FF 0%, #6A45E0 100%)'}}>
          <AbsoluteFill style={{background: 'radial-gradient(circle, rgba(255,255,255,0.10) 3px, transparent 4px) 0 0 / 60px 60px'}} />
          <div style={{position: 'absolute', right: 140, top: 110, width: 300, height: 260, background: C.noche, border: `10px solid ${T}`, borderRadius: 16, overflow: 'hidden'}}>
            <Estrellas ancho={300} alto={260} n={20} semilla={`v${semilla}`} />
            <div style={{position: 'absolute', left: 140, top: 0, width: 10, height: 260, background: T}} />
          </div>
          {piso('#C98B5E', '#8B5A2B')}
        </AbsoluteFill>
      );
    case 'blueprint':
      return (
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2464C6 0%, #1E5BB8 55%, #164A99 100%)'}}>
          <AbsoluteFill style={{background: 'linear-gradient(rgba(255,255,255,0.13) 2px, transparent 2px) 0 0 / 120px 120px, linear-gradient(90deg, rgba(255,255,255,0.13) 2px, transparent 2px) 0 0 / 120px 120px'}} />
          <AbsoluteFill style={{background: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px) 0 0 / 24px 24px, linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px) 0 0 / 24px 24px'}} />
          <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(4,20,60,0.55)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 10, background: 'rgba(244,248,255,0.85)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, height: 22, background: 'repeating-linear-gradient(135deg, rgba(244,248,255,0.55) 0 3px, transparent 3px 16px)'}} />
        </AbsoluteFill>
      );
    case 'claro':
      return (
        <AbsoluteFill style={{background: '#FFF6E0'}}>
          <AbsoluteFill style={{background: 'radial-gradient(circle, rgba(46,196,182,0.18) 3px, transparent 4px) 0 0 / 56px 56px'}} />
          {piso('#FFC93C', '#E0A800')}
        </AbsoluteFill>
      );
    default:
      return (
        <AbsoluteFill style={{background: `linear-gradient(180deg, #45D6C9 0%, ${C.turquesa} 45%, ${C.turquesaOscuro} 100%)`}}>
          <AbsoluteFill style={{background: 'radial-gradient(circle, rgba(255,255,255,0.13) 3px, transparent 4px) 0 0 / 64px 64px'}} />
          {piso('#FFC93C', '#E0A800')}
        </AbsoluteFill>
      );
  }
};

/* ───────── Elenco ───────── */
const MEDIDAS: Record<Quien, {alto: number; vbAncho: number; vbAlto: number}> = {
  profe: {alto: 600, vbAncho: 400, vbAlto: 660},
  tempo: {alto: 440, vbAncho: 400, vbAlto: 540},
  sofi: {alto: 420, vbAncho: 300, vbAlto: 480},
  mateo: {alto: 420, vbAncho: 300, vbAlto: 480},
  invitado: {alto: 560, vbAncho: 400, vbAlto: 660},
};
const COMPONENTE: Record<Quien, React.FC<PropsPersonaje>> = {profe: ProfeEdwin, tempo: Tempo, sofi: Sofi, mateo: Mateo, invitado: Invitado};

const medidas = (quien: Quien, alto?: number) => {
  const m = MEDIDAS[quien];
  const h = alto ?? m.alto;
  return {alto: h, ancho: (h * m.vbAncho) / m.vbAlto};
};

const xLugar = (lugar: Lugar, ancho: number) => {
  switch (lugar) {
    case 'izq':
      return 30;
    case 'izq2':
      return 330;
    case 'der':
      return ANCHO - 30 - ancho;
    case 'der2':
      return ANCHO - 330 - ancho;
    default:
      return ANCHO / 2 - ancho / 2;
  }
};

/** Rectángulo libre para los bloques según dónde están los personajes. */
export const zonaLibre = (elenco: ActorR[]) => {
  let x0 = 70;
  let x1 = ANCHO - 70;
  for (const a of elenco) {
    const {ancho} = medidas(a.quien, a.alto);
    const x = xLugar(a.lugar, ancho);
    if (a.lugar === 'izq' || a.lugar === 'izq2') x0 = Math.max(x0, x + ancho + 10);
    if (a.lugar === 'der' || a.lugar === 'der2') x1 = Math.min(x1, x - 10);
  }
  return {x: x0, y: 118, w: x1 - x0, h: 800};
};

const hablaVoz = (s: number, palabras: Palabra[], voz?: string) => {
  const w = palabras.find((p) => (p as Palabra & {voz?: string}).voz === voz && s >= p.inicio - 0.02 && s <= p.fin + 0.02);
  if (!w) return 0;
  return 0.25 + 0.75 * Math.abs(Math.sin((s - w.inicio) * 15));
};

const Personaje: React.FC<{a: ActorR; palabras: Palabra[]; globos: GloboR[]; plano?: boolean}> = ({a, palabras, globos, plano}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  if (s < a.en - 0.05 || s > a.hasta + 0.4) return null;
  const {alto, ancho} = medidas(a.quien, a.alto);
  const x = xLugar(a.lugar, ancho);
  const desdeIzq = a.lugar === 'izq' || a.lugar === 'izq2' || (a.lugar === 'centro' && false);
  const p = a.en <= 0.05 ? 1 : entrada(s, fps, a.en, 120);
  const sale = progreso(s, a.hasta, 0.35);
  const dx = (1 - p) * (desdeIzq ? -600 : 600) + sale * (desdeIzq ? -600 : 600);
  let expresion = a.expresion;
  let pose = a.pose;
  for (const c of a.cambios) {
    if (s >= c.en) {
      expresion = c.expresion ?? expresion;
      pose = c.pose ?? pose;
    }
  }
  const globo = globos.find((g) => g.quien === a.quien && s >= g.en && s < g.hasta);
  const hablaGlobo = globo && s < globo.en + 1.6 ? Math.abs(Math.sin(s * 16)) : 0;
  const habla = a.quien === 'profe' ? hablaVoz(s, palabras) : a.quien === 'tempo' ? Math.max(hablaVoz(s, palabras, 'tempo'), hablaGlobo) : hablaGlobo;
  const mirar = a.mirar ?? (a.lugar === 'izq' || a.lugar === 'izq2' ? 0.6 : a.lugar === 'centro' ? 0 : -0.6);
  const Comp = COMPONENTE[a.quien];
  return (
    <div style={{position: 'absolute', left: x, top: PISO - alto, width: ancho, height: alto, transform: `translateX(${dx}px)`, zIndex: 20, filter: plano ? 'drop-shadow(0 0 0 #F4F8FF) drop-shadow(3px 0 0 #F4F8FF) drop-shadow(-3px 0 0 #F4F8FF) drop-shadow(0 3px 0 #F4F8FF) drop-shadow(0 -3px 0 #F4F8FF)' : undefined}}>
      {a.quien === 'invitado' ? <Invitado alto={alto} expresion={expresion} pose={pose} habla={habla} mirar={mirar} datos={a.invitado} /> : <Comp alto={alto} expresion={expresion} pose={pose} habla={habla} mirar={mirar} />}
      {a.quien === 'invitado' && a.invitado ? (
        <div style={{position: 'absolute', left: '50%', bottom: -6, transform: 'translateX(-50%)', whiteSpace: 'nowrap', background: C.noche, border: `4px solid ${T}`, borderRadius: 14, padding: '4px 16px', textAlign: 'center', boxShadow: `0 5px 0 ${T}`}}>
          <div style={{fontFamily: FUENTE_TITULO, fontSize: 30, color: C.amarillo}}>{a.invitado.nombre}</div>
          {a.invitado.sub ? <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 20, color: '#fff'}}>{a.invitado.sub}</div> : null}
        </div>
      ) : null}
    </div>
  );
};

const GloboVista: React.FC<{g: GloboR; elenco: ActorR[]}> = ({g, elenco}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const a = elenco.find((x) => x.quien === g.quien);
  if (!a || s < g.en || s >= g.hasta) return null;
  const {alto, ancho} = medidas(a.quien, a.alto);
  const cx = xLugar(a.lugar, ancho) + ancho / 2;
  const anchoG = Math.min(600, Math.max(300, g.texto.length * 19));
  const left = Math.max(24, Math.min(ANCHO - 24 - anchoG, cx - anchoG / 2));
  const bottom = ALTO - (PISO - alto) + 18;
  const p = entrada(s, fps, g.en, 230);
  const sale = 1 - progreso(s, g.hasta - 0.2, 0.2);
  const colaX = Math.max(40, Math.min(anchoG - 40, cx - left));
  const color = g.quien === 'tempo' ? C.cian : g.quien === 'sofi' ? '#FFD6E8' : g.quien === 'mateo' ? '#FFE9B0' : g.quien === 'invitado' ? '#FFF1CF' : '#fff';
  return (
    <div style={{position: 'absolute', left, bottom, width: anchoG, zIndex: 40, opacity: sale, transform: `scale(${0.5 + 0.5 * p})`, transformOrigin: `${colaX}px 100%`}}>
      <div style={{background: color, border: `6px solid ${T}`, borderRadius: 34, padding: '18px 28px', boxShadow: `0 8px 0 ${T}`, fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 36, lineHeight: 1.2, color: T, textAlign: 'center'}}>{g.texto}</div>
      <svg width={60} height={40} style={{position: 'absolute', left: colaX - 30, bottom: -34, overflow: 'visible'}}>
        <path d="M8 0 L30 34 L46 0" fill={color} stroke={T} strokeWidth={6} strokeLinejoin="round" />
        <rect x={10} y={-10} width={34} height={12} fill={color} />
      </svg>
    </div>
  );
};

/* ───────── Subtítulos (Nunito 900, palabra activa en amarillo) ───────── */
const agrupar = (palabras: Palabra[], max = 6) => {
  const grupos: Palabra[][] = [];
  let g: Palabra[] = [];
  palabras.forEach((p, i) => {
    g.push(p);
    const sig = palabras[i + 1];
    const corte = /[.?!…]$/.test(p.texto) || (/[,;:]$/.test(p.texto) && g.length >= 3) || g.length >= max || (sig && sig.inicio - p.fin > 0.6);
    if (corte) {
      grupos.push(g);
      g = [];
    }
  });
  if (g.length) grupos.push(g);
  return grupos;
};

export const SubtitulosA: React.FC<{palabras: Palabra[]; x: number; w: number; tam?: number; abajo?: number; max?: number}> = ({palabras, x, w, tam = 50, abajo = 30, max = 6}) => {
  const s = useSegundos();
  const grupos = React.useMemo(() => agrupar(palabras, max), [palabras, max]);
  const g = grupos.find((gr, i) => s >= gr[0].inicio - 0.08 && s < (grupos[i + 1]?.[0].inicio ?? gr[gr.length - 1].fin + 0.4) - 0.08 && s < gr[gr.length - 1].fin + 0.4);
  if (!g) return null;
  return (
    <div style={{position: 'absolute', left: x, width: w, bottom: abajo, display: 'flex', justifyContent: 'center', zIndex: 60, pointerEvents: 'none'}}>
      <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: tam, lineHeight: 1.2, textAlign: 'center', maxWidth: w, WebkitTextStroke: `${Math.round(tam * 0.18)}px ${T}`, paintOrder: 'stroke fill', textShadow: `0 ${Math.round(tam * 0.1)}px 0 ${T}`}}>
        {g.map((p, i) => {
          const activa = s >= p.inicio - 0.05 && s <= p.fin + 0.05;
          return (
            <span key={i} style={{color: activa ? C.amarillo : '#fff'}}>
              {p.texto}
              {i < g.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ───────── Render de bloques ───────── */
export const RenderBloque: React.FC<{b: BloqueR; W: number; H: number; ninos: boolean}> = ({b, W, H, ninos}) => {
  const d = b.de;
  const n = <X,>(x: X) => x as never;
  switch (b.tipo) {
    case 'titulo':
      return <TituloA lineas={b.lineas} sub={b.sub} rotacion={b.rotacion} desde={d} W={W} />;
    case 'tarjeta':
      return <TarjetaA titulo={b.titulo} texto={b.texto} fig={{icono: b.icono, dibujo: b.dibujo, etiqueta: b.etiqueta}} fuente={b.fuente} color={b.color} desde={d} ancho={Math.min(W - 60, 1200)} />;
    case 'tarjetas':
      return <TarjetasA titulo={b.titulo} items={n(b.items)} desde={d} W={W} />;
    case 'lista':
      return <ListaA titulo={b.titulo} numerada={b.numerada} items={n(b.items)} desde={d} W={W} H={H} />;
    case 'piezas':
      return <PiezasA titulo={b.titulo} columnas={b.columnas} items={n(b.items)} desde={d} W={W} H={H} />;
    case 'comparar':
      return <CompararA titulo={b.titulo} izq={n(b.izq)} der={n(b.der)} desde={d} W={W} />;
    case 'analogia':
      return <AnalogiaA titulo={b.titulo} items={n(b.items)} desde={d} W={W} H={H} />;
    case 'cifra':
      return <CifraA valor={b.valor} texto={b.texto} fuente={b.fuente} color={b.color} icono={b.icono} desde={d} W={W} />;
    case 'barras':
      return <BarrasA titulo={b.titulo} items={n(b.items)} fuente={b.fuente} sufijo={b.sufijo} desde={d} W={W} />;
    case 'chat':
      return <ChatA titulo={b.titulo} mensajes={n(b.mensajes)} nota={b.nota} desde={d} W={W} H={H} />;
    case 'scratch':
      return <ScratchA titulo={b.titulo} pila={n(b.pila)} resaltar={n(b.resaltar)} notas={n(b.notas)} sello={n(b.sello)} desde={d} W={W} H={H} />;
    case 'quiz':
      return <QuizA n={b.n} total={b.total} pregunta={b.pregunta} opciones={b.opciones} correcta={b.correcta} cuenta={n(b.cuenta)} respuesta={n(b.respuesta)} explica={b.explica} desde={d} W={W} />;
    case 'pizarra':
      return <PizarraA titulo={b.titulo} lineas={n(b.lineas)} fuente={b.fuente} desde={d} W={W} H={H} />;
    case 'resumen':
      return <ResumenA titulo={b.titulo} ideas={n(b.ideas)} desde={d} W={W} H={H} />;
    case 'portal':
      return <PortalA titulo={b.titulo} sub={b.sub} anio={b.anio} desde={d} W={W} />;
    case 'figura':
      return <FiguraA icono={b.icono} dibujo={b.dibujo} etiqueta={b.etiqueta} texto={b.texto} sub={b.sub} etiquetas={n(b.etiquetas)} tamano={b.tamano} desde={d} W={W} H={H} />;
    case 'foto':
      return <FotoA src={b.src} titulo={b.titulo} pie={b.pie} ajuste={b.ajuste} desde={d} W={W} H={H} />;
    case 'fracciones':
      return <FraccionesA titulo={b.titulo} items={n(b.items)} nota={n(b.nota)} desde={d} W={W} H={H} />;
    case 'operacion':
      return <OperacionA titulo={b.titulo} pasos={n(b.pasos)} desde={d} W={W} H={H} />;
    case 'cierre':
      return <CierreA siguiente={b.siguiente} ninos={ninos} suscribir={n(b.suscribir)} desde={d} W={W} />;
    case 'pildora':
      return <PildoraA texto={b.texto} desde={d} color={b.color} />;
    case 'sello':
      return <Sello texto={b.texto} bien={b.bien} desde={d} />;
    case 'diagrama':
      return <DiagramaA titulo={b.titulo} elementos={b.elementos as never} alto={b.alto} desde={d} W={W} H={H} />;
    default:
      return null;
  }
};

const Capa: React.FC<{de: number; a: number; children: React.ReactNode; style?: React.CSSProperties}> = ({de, a, children, style}) => {
  const s = useSegundos();
  if (s < de - 0.02 || s >= a) return null;
  const salida = a === Infinity ? 1 : 1 - progreso(s, a - 0.18, 0.18);
  return <div style={{position: 'absolute', opacity: salida, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}>{children}</div>;
};

const Etiqueta: React.FC<{texto: string; en: number; color?: string}> = ({texto, en, color}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const p = entrada(s, fps, en, 200);
  return (
    <div style={{position: 'absolute', left: 36, top: 30, zIndex: 55, transform: `translateX(${(1 - p) * -500}px)`}}>
      <div style={{background: color === 'rojo' ? C.rojo : C.noche, border: `5px solid ${T}`, borderRadius: 18, boxShadow: `0 6px 0 ${T}`, padding: '8px 26px'}}>
        <TextoMarca texto={texto} tam={42} />
      </div>
    </div>
  );
};

/** Cajetín del plano (estilo blueprint): tabla de 2×3 arriba a la derecha. */
const Cajetin: React.FC<{tema: string; rotulo: string; n: number; total: number}> = ({tema, rotulo, n, total}) => {
  const celda: React.CSSProperties = {border: '2.5px solid rgba(244,248,255,0.85)', padding: '4px 12px', fontFamily: FUENTE_MONO, fontWeight: 700, fontSize: 19, color: '#F4F8FF', whiteSpace: 'nowrap'};
  return (
    <div style={{position: 'absolute', right: 30, top: 74, zIndex: 50, display: 'grid', gridTemplateColumns: 'auto auto', background: 'rgba(22,74,153,0.75)'}}>
      <div style={{...celda, gridColumn: '1 / span 2', fontSize: 22}}>LOS ATEMPORALES / {tema.toUpperCase()}</div>
      <div style={celda}>PLANO {String(n).padStart(2, '0')}/{String(total).padStart(2, '0')}</div>
      <div style={celda}>ESCALA 1:1</div>
      <div style={{...celda, maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis'}}>{rotulo.toUpperCase()}</div>
      <div style={celda}>REV A</div>
    </div>
  );
};

const Marca: React.FC = () => (
  <div style={{position: 'absolute', right: 30, top: 26, zIndex: 50, opacity: 0.9}}>
    <TextoMarca texto="LOS ATEMPORALES" tam={30} color="#fff" />
  </div>
);

export const EscenaAtemporales: React.FC<{esp: EscenaA; escena: EscenaManifest; ninos: boolean; sinSubtitulos?: boolean; tema?: string; numPlano?: number; totalPlanos?: number}> = ({esp, escena, ninos, sinSubtitulos, tema, numPlano = 1, totalPlanos = 12}) => {
  const {fps} = useVideoConfig();
  const plan = React.useMemo(() => planificarEscena(esp, escena.palabras, escena.duracion), [esp, escena]);
  const z0 = zonaLibre(plan.elenco);
  // En blueprint el cajetín ocupa la esquina superior derecha: la zona baja para que los títulos no queden debajo.
  const z = esp.fondo === 'blueprint' ? {...z0, y: z0.y + 72, h: z0.h - 62} : z0;
  const enZona = plan.bloques.filter((b) => b.tipo !== 'cortinilla');
  const cortinillas = plan.bloques.filter((b) => b.tipo === 'cortinilla');
  return (
    <AbsoluteFill>
      <FondoAtemporales variante={esp.fondo} semilla={escena.num} />
      <Marca />
      {esp.fondo === 'blueprint' ? <Cajetin tema={tema ?? 'PLANO'} rotulo={esp.plano ?? escena.titulo} n={numPlano} total={totalPlanos} /> : null}
      {enZona.map((b, i) => (
        <Capa key={i} de={b.de} a={b.a} style={{left: z.x, top: z.y, width: z.w, height: z.h, zIndex: b.capa ? 30 : 10}}>
          <FondoDiagrama.Provider value={esp.fondo}>
            <RenderBloque b={b} W={z.w} H={z.h} ninos={ninos} />
          </FondoDiagrama.Provider>
        </Capa>
      ))}
      {plan.elenco.map((a, i) => (
        <Personaje key={i} a={a} palabras={escena.palabras} globos={plan.globos} plano={esp.fondo === 'blueprint'} />
      ))}
      {plan.globos.map((g, i) => (
        <GloboVista key={i} g={g} elenco={plan.elenco} />
      ))}
      {cortinillas.map((b, i) => (
        <Sequence key={`c${i}`} from={Math.round(b.de * fps)} durationInFrames={105} layout="none">
          <AbsoluteFill style={{zIndex: 70}}>
            <CortinillaAtemporales />
          </AbsoluteFill>
        </Sequence>
      ))}
      {plan.etiqueta ? <Etiqueta texto={plan.etiqueta.texto} en={plan.etiqueta.en} color={plan.etiqueta.color} /> : null}
      {!sinSubtitulos && !esp.sinSubtitulos ? <SubtitulosA palabras={escena.palabras} x={Math.max(z.x, 300)} w={Math.min(z.w, 1320)} /> : null}
    </AbsoluteFill>
  );
};

/* ───────── Episodio completo ───────── */
export const EpisodioAtemporales: React.FC<{esp: EpisodioA}> = ({esp}) => {
  const {fps} = useVideoConfig();
  const m = esp.manifest;
  const pausa = m.pausa_entre_escenas ?? 0.4;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {m.escenas.map((e, i) => {
        const desde = Math.round(e.inicio * fps);
        const sig = m.escenas[i + 1];
        const hasta = sig ? Math.round(sig.inicio * fps) : Math.ceil((e.inicio + e.duracion + pausa + 1) * fps);
        const def = esp.escenas[e.num];
        return (
          <Sequence key={e.num} from={desde} durationInFrames={Math.max(1, hasta - desde)} name={`${e.num} · ${e.titulo}`}>
            {def ? <EscenaAtemporales esp={def} escena={e} ninos={esp.ninos} tema={esp.tema} numPlano={i + 1} totalPlanos={m.escenas.length} /> : <AbsoluteFill style={{background: C.noche}} />}
            <Audio src={staticFile(`${esp.canal}/${esp.slug}/${e.audio}`)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/* ───────── Shorts 9:16 ───────── */
export const datosShortA = (esp: EpisodioA, n: number) => {
  const sh = esp.shorts[n];
  const escena = esp.manifest.escenas.find((e) => e.num === sh.escena)!;
  const recorte = sh.desde === undefined ? 0 : Math.max(0, resolverCue(crearT(escena.palabras), sh.desde) - 0.15);
  return {sh, escena, recorte, frames: Math.ceil((escena.duracion - recorte + 1.4) * 30)};
};

export const ShortAtemporales: React.FC<{esp: EpisodioA; n: number}> = ({esp, n}) => {
  const s = useSegundos();
  const {fps} = useVideoConfig();
  const {sh, escena, recorte} = datosShortA(esp, n);
  const def = esp.escenas[sh.escena];
  const escala = 1080 / 1920;
  const fin = escena.duracion - recorte;
  const pg = entrada(s, fps, 0.1, 160);
  return (
    <AbsoluteFill>
      <FondoAtemporales variante="rojo" />
      <div style={{position: 'absolute', top: 150, left: 40, right: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, transform: `scale(${pg}) rotate(-3deg)`}}>
        {sh.gancho.map((l, i) => (
          <TextoMarca key={i} texto={l.texto} tam={Math.min(118, Math.floor(1000 / (l.texto.length * 0.56)))} color={l.color === 'blanco' ? '#fff' : l.color === 'cian' ? C.cian : C.amarillo} />
        ))}
      </div>
      <Sequence from={-Math.round(recorte * fps)} layout="none">
        <div style={{position: 'absolute', top: 640, left: 0, width: 1080, height: 1080 * (1080 / 1920), overflow: 'hidden', borderTop: `10px solid ${T}`, borderBottom: `10px solid ${T}`, boxSizing: 'border-box'}}>
          <div style={{position: 'relative', width: 1920, height: 1080, transform: `scale(${escala})`, transformOrigin: '0 0'}}>
            <EscenaAtemporales esp={def} escena={escena} ninos={esp.ninos} sinSubtitulos />
          </div>
        </div>
        <div style={{position: 'absolute', top: 1290, left: 0, width: 1080, height: 330}}>
          <SubtitulosA palabras={escena.palabras} x={40} w={1000} tam={78} abajo={60} max={3} />
        </div>
        <Audio src={staticFile(`${esp.canal}/${esp.slug}/${escena.audio}`)} />
      </Sequence>
      <div style={{position: 'absolute', bottom: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: progreso(s, fin - 0.4, 0.4)}}>
        <PildoraA texto="Video completo en el canal 👆" desde={fin - 0.4} color="amarillo" tam={54} />
      </div>
      <div style={{position: 'absolute', bottom: 60, right: 30, opacity: 1 - progreso(s, fin - 0.5, 0.3)}}>
        <TextoMarca texto="LOS ATEMPORALES" tam={40} color="#fff" />
      </div>
    </AbsoluteFill>
  );
};

/* ───────── Miniatura 1280×720 ───────── */
export const MiniaturaAtemporales: React.FC<{esp: EpisodioA}> = ({esp}) => {
  const m = esp.miniatura;
  const Comp = COMPONENTE[m.personaje];
  const alto = m.personaje === 'profe' ? 640 : m.personaje === 'tempo' ? 480 : 560;
  return (
    <AbsoluteFill style={{background: C.rojo, border: `14px solid #FF4F8B`, boxSizing: 'border-box', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `repeating-conic-gradient(from 0deg at 72% 60%, ${C.rojoOscuro} 0deg 8deg, ${C.rojo} 8deg 16deg)`, opacity: 0.6}} />
      <AbsoluteFill style={{background: 'radial-gradient(circle at 72% 55%, rgba(255,230,0,0.45) 0%, transparent 45%)'}} />
      <div style={{position: 'absolute', left: 40, top: 40, bottom: 40, width: 760, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 0, transform: 'rotate(-3deg)'}}>
        {m.lineas.map((l, i) => (
          <TextoMarca key={i} texto={l.texto} tam={l.tamano ?? Math.min(150, Math.floor(740 / (l.texto.length * 0.56)))} color={l.color === 'blanco' ? '#fff' : l.color === 'cian' ? C.cian : l.color === 'verde' ? '#7CFF8A' : C.amarillo} borde={14} />
        ))}
      </div>
      {m.figura ? (
        <div style={{position: 'absolute', right: m.personaje === 'profe' ? 360 : 310, top: 18, transform: 'rotate(8deg)'}}>
          <FiguraVista {...m.figura} tam={190} />
        </div>
      ) : null}
      <div style={{position: 'absolute', right: m.personaje === 'tempo' ? -10 : 20, bottom: m.personaje === 'tempo' ? 10 : -30}}>
        <Comp alto={alto} expresion={m.expresion ?? 'sorpresa'} pose={m.pose ?? 'senala'} mirar={-0.6} idle={false} />
      </div>
      {m.insignia ? (
        <div style={{position: 'absolute', left: 36, top: 30, background: C.amarillo, border: `6px solid ${T}`, borderRadius: 18, padding: '6px 22px', fontFamily: FUENTE_TITULO, fontSize: 44, color: T, boxShadow: `0 6px 0 ${T}`, transform: 'rotate(-3deg)'}}>{m.insignia}</div>
      ) : null}
      <Img src={staticFile('los-atemporales/marca/Logo.png')} style={{position: 'absolute', left: 30, bottom: 20, width: 150, height: 150}} />
    </AbsoluteFill>
  );
};
