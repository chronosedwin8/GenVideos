import type {Manifest} from '../comun/tipos';
import type {Cue} from '../comun/motor-tipos';
import type {Expresion, Pose} from './personajes';

/*
 * Motor declarativo de Los Atemporales (solo datos, sin React, para validarlo con Node).
 * Cada escena = fondo + elenco (personajes con poses que cambian en palabras exactas) + globos + bloques.
 * Los cues funcionan igual que en el motor común: 'palabra', 'palabra#2', 'palabra+0.5', 3.2.
 */
export type {Cue};

export type Quien = 'profe' | 'tempo' | 'sofi' | 'mateo' | 'invitado';

/** Invitado histórico (temporada 9): personaje paramétrico con el mismo trazo del elenco; habla con globos. */
export type DatosInvitado = {
  nombre: string;
  /** Rótulo bajo el nombre, p. ej. «1687» o «Siracusa, s. III a. C.». */
  sub?: string;
  piel?: 'clara' | 'media' | 'oscura';
  pelo?: 'corto' | 'peluca' | 'calvo' | 'largo' | 'mono' | 'canoso' | 'tocado';
  colorPelo?: string;
  barba?: 'no' | 'corta' | 'larga' | 'bigote';
  ropa?: 'tunica' | 'levita' | 'bata' | 'traje' | 'vestido';
  colorRopa?: string;
  accesorio?: 'libro' | 'rollo' | 'lupa' | 'telescopio' | 'baston' | 'ninguno';
  gafas?: boolean;
};
/** Posición en pantalla. izq/der = borde; izq2/der2 = segunda fila hacia el centro; centro = en medio. */
export type Lugar = 'izq' | 'izq2' | 'der' | 'der2' | 'centro';
export type FondoA = 'aula' | 'noche' | 'rojo' | 'pizarra' | 'cuarto' | 'claro' | 'pasado' | 'blueprint';

export type Actor = {
  quien: Quien;
  lugar: Lugar;
  expresion?: Expresion;
  pose?: Pose;
  /** Mira hacia el centro por defecto. -1 izquierda, 1 derecha. */
  mirar?: number;
  en?: Cue;
  hasta?: Cue;
  /** Cambios de expresión o pose en palabras exactas. */
  cambios?: {en: Cue; expresion?: Expresion; pose?: Pose}[];
  alto?: number;
  /** Solo para `quien: 'invitado'`. */
  invitado?: DatosInvitado;
};

export type Globo = {quien: Quien; texto: string; en: Cue; hasta?: Cue};

/** Ilustraciones SVG propias (ver dibujos.tsx). */
export type NombreDibujo =
  | 'torre'
  | 'monitor'
  | 'chip'
  | 'ram'
  | 'ssd'
  | 'disco'
  | 'placa'
  | 'fuente'
  | 'gpu'
  | 'ventilador'
  | 'portatil'
  | 'eniac'
  | 'semaforo'
  | 'pizarra'
  | 'libreta'
  | 'bombillo'
  | 'metro-barra'
  | 'gran-k'
  | 'balanza';

/** Figura de fracción (bloque `fracciones`): barra, círculo o rectángulo de área (multiplicación). */
export type ItemFraccion = {
  forma: 'barra' | 'circulo' | 'rect';
  partes: number;
  grupos?: {n: number; color?: string; desde?: Cue}[];
  filas?: number;
  pintaFila?: {n: number; desde?: Cue};
  figuras?: number;
  /** Expresión debajo: «3/4», «2/8 + 3/8 = 5/8», «1 1/2» (las a/b se apilan). */
  etiqueta?: string;
  desde?: Cue;
  op?: string;
};

/**
 * Un elemento visual: dibujo SVG propio, ícono de la biblioteca abierta ('fluent-emoji:robot'), foto ('img:eniac')
 * o emoji; `etiqueta` (opcional) sobre el chip o la pantalla.
 */
export type Figura = {icono?: string; dibujo?: NombreDibujo; etiqueta?: string};

type Base = {en: Cue; hasta?: Cue; capa?: boolean};

export type CatScratch = 'evento' | 'control' | 'movimiento' | 'apariencia' | 'sonido' | 'sensores' | 'operadores' | 'variables' | 'lapiz';

export type BloqueA = Base &
  (
    | {tipo: 'titulo'; lineas: {texto: string; color?: string; tamano?: number}[]; sub?: string; rotacion?: number}
    | {tipo: 'tarjeta'; titulo: string; texto: string; icono?: string; dibujo?: NombreDibujo; etiqueta?: string; fuente?: string; color?: string}
    | {tipo: 'tarjetas'; titulo?: string; items: ({titulo: string; texto: string; desde?: Cue; color?: string; fuente?: string} & Figura)[]}
    | {tipo: 'lista'; titulo?: string; numerada?: boolean; items: {texto: string; desde: Cue; icono?: string; color?: string}[]}
    | {tipo: 'piezas'; titulo?: string; columnas?: number; items: ({texto: string; sub?: string; desde: Cue; color?: string} & Figura)[]}
    | {
        tipo: 'comparar';
        titulo?: string;
        izq: {titulo: string; icono?: string; color?: string; items: {texto: string; desde: Cue; icono?: string}[]};
        der: {titulo: string; icono?: string; color?: string; desde?: Cue; items: {texto: string; desde: Cue; icono?: string}[]};
      }
    | {tipo: 'analogia'; items: ({texto: string; es: string; icono2: string; desde: Cue; color?: string} & Figura)[]; titulo?: string}
    | {tipo: 'cifra'; valor: string; texto: string; fuente?: string; color?: string; icono?: string}
    | {tipo: 'barras'; titulo?: string; items: {texto: string; valor: number; desde?: Cue; color?: string}[]; fuente?: string; sufijo?: string}
    | {tipo: 'chat'; titulo?: string; mensajes: {rol: 'yo' | 'ia'; texto: string; desde: Cue}[]; nota?: string}
    | {
        tipo: 'scratch';
        titulo?: string;
        pila: {texto: string; cat: CatScratch; nivel?: number; c?: boolean; sombrero?: boolean; desde?: Cue; mal?: boolean}[];
        resaltar?: {fila: number; desde: Cue; hasta?: Cue}[];
        notas?: {texto: string; desde: Cue; icono?: string}[];
        /** Marca toda la pila con ✗ (versión equivocada) o ✓. */
        sello?: {tipo: 'mal' | 'bien'; desde: Cue};
      }
    | {
        tipo: 'quiz';
        n: number;
        total: number;
        pregunta: string;
        opciones: string[];
        correcta: number;
        /** Cuándo empieza la cuenta regresiva de 5 s (opcional). */
        cuenta?: Cue;
        /** Cuándo se revela la respuesta. */
        respuesta: Cue;
        explica?: string;
      }
    | {tipo: 'pizarra'; titulo?: string; lineas: {texto: string; desde: Cue; color?: string}[]; fuente?: string}
    | {tipo: 'resumen'; titulo?: string; ideas: {texto: string; desde: Cue; icono?: string}[]}
    | {tipo: 'portal'; titulo: string; sub?: string; anio?: string}
    | {tipo: 'figura'; texto?: string; sub?: string; etiquetas?: {texto: string; desde: Cue}[]; tamano?: number} & Figura
    /** Foto o ilustración de la biblioteca abierta ('img:nombre', ver scripts/medios.py), con crédito encima. */
    | {tipo: 'foto'; src: string; titulo?: string; pie?: string; ajuste?: 'cover' | 'contain'}
    /** Fracciones dibujadas (barras, círculos, rectángulo de área) con operadores entre ellas. */
    | {tipo: 'fracciones'; titulo?: string; items: ItemFraccion[]; nota?: {texto: string; desde?: Cue}}
    /** Cuentas paso a paso con fracciones apiladas («2/8 + 3/8 = 5/8»). */
    | {tipo: 'operacion'; titulo?: string; pasos: {expr: string; desde?: Cue; nota?: string; color?: string}[]}
    | {tipo: 'cortinilla'}
    | {tipo: 'cierre'; siguiente: string; ninos: boolean; suscribir?: Cue}
    | {tipo: 'pildora'; texto: string; abajo?: boolean; color?: string}
    | {tipo: 'sello'; texto: string; bien?: boolean}
    /** Plano técnico (estilo blueprint): primitivas SVG en un lienzo de 1000×600 que se dibujan solas en su cue. */
    | {tipo: 'diagrama'; titulo?: string; elementos: ElementoDiagrama[]; alto?: number}
  );

/** Primitiva de un diagrama. Coordenadas en el lienzo de 1000×600. `color`: blanco (por defecto), cian, amarillo, rojo, verde. */
export type ElementoDiagrama = {desde?: Cue; color?: string; grosor?: number; punteado?: boolean} & (
  | {e: 'linea'; de: [number, number]; a: [number, number]; flecha?: boolean}
  | {e: 'poli'; puntos: [number, number][]; cerrado?: boolean; relleno?: boolean}
  | {e: 'circulo'; c: [number, number]; r: number; relleno?: boolean}
  | {e: 'arco'; c: [number, number]; r: number; de: number; a: number; texto?: string}
  | {e: 'cota'; de: [number, number]; a: [number, number]; texto: string; separa?: number}
  | {e: 'texto'; en: [number, number]; texto: string; tam?: number; ancla?: 'start' | 'middle' | 'end'}
  | {e: 'onda'; de: [number, number]; ancho: number; amp: number; ciclos: number; fase?: number}
  | {e: 'icono'; en: [number, number]; icono: string; tam?: number}
);

export type EscenaA = {
  fondo?: FondoA;
  /** Rótulo del cajetín en el fondo blueprint (por defecto, el título de la escena). */
  plano?: string;
  /** Personajes en pantalla (por defecto: el profe a la izquierda). [] = ninguno. */
  elenco?: Actor[];
  globos?: Globo[];
  /** Etiqueta fija arriba a la izquierda (p. ej. «MISIÓN 1 · Las partes de afuera»). */
  etiqueta?: {texto: string; en?: Cue; color?: string};
  sinSubtitulos?: boolean;
  bloques: BloqueA[];
};

export type ShortA = {id: string; escena: string; desde?: Cue; gancho: {texto: string; color?: string}[]};

export type MiniaturaA = {
  lineas: {texto: string; color?: string; tamano?: number}[];
  personaje: Quien;
  expresion?: Expresion;
  pose?: Pose;
  figura?: Figura;
  insignia?: string;
};

export type EpisodioA = {
  canal: 'los-atemporales';
  slug: string;
  id: string;
  ninos: boolean;
  /** Etiqueta de materia y grado (p. ej. «Tecnología · 3.º a 6.º» o «Para docentes»). */
  materia: string;
  manifest: Manifest;
  escenas: Record<string, EscenaA>;
  shorts: ShortA[];
  miniatura: MiniaturaA;
  /** Estilo del episodio (temporada 9): 'blueprint' pone el cajetín con el tema y numera los planos. */
  estilo?: 'normal' | 'blueprint';
  /** Tema corto para el cajetín del plano (p. ej. «LA PILA»). */
  tema?: string;
  /** Shorts verticales NATIVOS (guion, voz y escenas propias). Si existen, reemplazan a `shorts`. */
  verticales?: VerticalA[];
};

/** Short vertical nativo: su propio manifest (short-N/audio) y escenas pensadas para 1080×1920. */
export type VerticalA = {
  id: string;
  manifest: Manifest;
  /** Personaje que acompaña (abajo). Por defecto, Tempo. */
  quien?: Quien;
  invitado?: DatosInvitado;
  escenas: Record<string, {fondo?: FondoA; expresion?: Expresion; pose?: Pose; bloques: BloqueA[]}>;
};
