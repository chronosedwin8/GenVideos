// Tipos del motor de tablero de Cursos online (@solucionarioclick).
// Cada video es un archivo de datos (episodios/<slug>.ts) con escenas hechas de bloques que se «escriben» en el tablero
// en la palabra exacta en que la voz los nombra (mismos cues que el motor común: 'palabra', 'palabra#2', 'palabra+0.5', 3.2).
import type {Manifest} from '../comun/tipos';

export type Cue = string | number;
export type ColorCO = 'tiza' | 'amarillo' | 'naranja' | 'celeste' | 'verde' | 'rojo';
/** Columna del tablero: izquierda (desarrollo), derecha (gráfica, foto) o todo el ancho. */
export type Columna = 'izq' | 'der';

type Base = {
  en: Cue;
  /** Desaparece en este momento (si no, dura hasta que el tablero se borra o termina la escena). */
  hasta?: Cue;
  col?: Columna;
  /** Alto que ocupa en la columna (px); si falta, se estima. */
  alto?: number;
  /** Fuerza que el tablero se borre antes de este bloque. */
  borrar?: boolean;
  /** Separación extra arriba (px). */
  margen?: number;
};

export type PuntoCO = {
  x: number;
  y: number;
  tex: string;
  color: ColorCO;
  en: Cue;
  lado?: 'izq' | 'der' | 'arriba' | 'abajo';
  /** Centro de la etiqueta en unidades del plano (con línea guía). */
  etiqueta?: [number, number];
};

export type BloqueCO = Base &
  (
    | {tipo: 'renglon'; izq?: string; der: string; nota?: string; color?: ColorCO; tam?: number; colIzq?: number}
    | {tipo: 'tex'; tex: string; tam?: number; color?: ColorCO; centrado?: boolean; nota?: string}
    | {tipo: 'texto'; texto: string; tam?: number; color?: ColorCO; centrado?: boolean; titulo?: boolean}
    | {tipo: 'caja'; rotulo: string; lineas: string[]; color?: ColorCO; tam?: number; centrado?: boolean; aparecen?: Cue[]}
    | {tipo: 'lista'; items: string[]; aparecen?: Cue[]; numerada?: boolean; tam?: number; color?: ColorCO}
    | {tipo: 'resultado'; tex: string; nota?: string; tam?: number}
    | {tipo: 'error'; etiqueta: string; mal: string; bien: string; tachar: Cue; corregir: Cue; nota?: string; tam?: number}
    | {
        tipo: 'grafica';
        /** Función y = f(x). Para curvas que no son funciones (elipse), usa `param`. */
        f?: (x: number) => number;
        /** Curva paramétrica; con ella, `trazo.rango` es el intervalo de t. */
        param?: {x: (t: number) => number; y: (t: number) => number; t0: number; t1: number};
        /** Una unidad mide lo mismo en x y en y (la ventana se amplía lo necesario). */
        igualEscala?: boolean;
        /** false: sin números en la escala (diagramas de teoría). */
        numeros?: boolean;
        segmentos?: {de: [number, number]; a: [number, number]; color: ColorCO; en: Cue; hasta?: Cue; discontinua?: boolean; grosor?: number; tex?: string; texEn?: [number, number]}[];
        /** Punto P que recorre la curva paramétrica (una vuelta en `dur` s) unido a los dos focos, con un rótulo fijo. */
        movil?: {desde: Cue; dur: number; focos: [[number, number], [number, number]]; tex: string; texEn: [number, number]; hasta?: Cue};
        ventana: {x0: number; x1: number; y0: number; y1: number; pasoY?: number};
        rotX?: string;
        rotY?: string;
        trazo: {desde: Cue; dur?: number; rango: [number, number]};
        puntos?: PuntoCO[];
        eje?: {x: number; en: Cue; tex?: string};
        /** Rango resaltado sobre el eje y; lado = de qué lado del eje va su etiqueta (por defecto, derecha). */
        rango?: {y: number; en: Cue; tex: string; lado?: 'izq' | 'der'};
        ancho?: number;
        tamNum?: number;
        /** Ecuación que se escribe sobre la gráfica. */
        titulo?: string;
      }
    | {tipo: 'foto'; src: string; titulo?: string; encuadre?: {x: number; y: number; zoom: number}; ancho?: number}
    | {tipo: 'logo'; titulo: string; subtitulo?: string}
    | {tipo: 'temporizador'; segundos: number}
    | {tipo: 'siguiente'; titulo: string; tex?: string; suscribir?: Cue}
  );

export type EscenaCO = {
  /** Rótulo arriba a la izquierda (texto con $…$ para matemática), p. ej. 'Paso 3 · Calcular $k$'. */
  rotulo?: string;
  /** Ecuación fija arriba (el ejercicio que se está resolviendo). */
  encabezado?: string;
  bloques: BloqueCO[];
  sinSubtitulos?: boolean;
};

export type EspecVerticalCO = {
  id: string;
  /** Carpeta dentro de public/ con los mp3 del Short (p. ej. 'cursos-online/vertice-parabola/short-1'). */
  base: string;
  manifest: Manifest;
  titulo: string;
  escenas: Record<string, EscenaCO>;
};

export type MiniaturaCO = {
  pregunta: string;
  ecuacion: string;
  f?: (x: number) => number;
  param?: {x: (t: number) => number; y: (t: number) => number; t0: number; t1: number};
  igualEscala?: boolean;
  ventana: {x0: number; x1: number; y0: number; y1: number};
  /** Vértice de la parábola (con su eje de simetría). */
  vertice?: [number, number];
  /** Puntos marcados (si se dan, reemplazan al vértice). */
  puntos?: {x: number; y: number; tex: string; color: ColorCO; lado?: 'izq' | 'der' | 'arriba' | 'abajo'}[];
  /** Eje vertical punteado (por defecto, el del vértice). */
  eje?: number;
  pildora: string;
  tamEcuacion?: number;
};

export type EspecEpisodioCO = {
  id: string;
  slug: string;
  titulo: string;
  base: string;
  manifest: Manifest;
  escenas: Record<string, EscenaCO>;
  verticales: EspecVerticalCO[];
  miniatura: MiniaturaCO;
};
