import type {Manifest} from './tipos';

/**
 * Tipos del motor de escenas declarativo (solo datos: sin React, para poder validarlos con Node).
 *
 * Un "cue" marca el momento en que pasa algo:
 *   - 'palabra'        → cuando la voz dice esa palabra (primera vez; coincide por prefijo, sin tildes)
 *   - 'palabra#2'      → la segunda vez que la dice
 *   - 'palabra+0.5'    → medio segundo después (también 'palabra#2-0.3')
 *   - 3.2              → segundo exacto de la escena
 */
export type Cue = string | number;

export type LineaEsp = {texto: string; color?: string; tamano?: number};

type Base = {
  /** Cuándo aparece el bloque (se anticipa 0,25 s a la palabra). */
  en: Cue;
  /** Cuándo desaparece (por defecto, cuando empieza el siguiente bloque normal). */
  hasta?: Cue;
  /** Las capas se superponen a los bloques normales y no los cortan. */
  capa?: boolean;
  /** Efecto de sonido al aparecer: 'sfx:ding' (biblioteca abierta) o false para silenciarlo. Ver comun/Efectos.tsx. */
  sfx?: string | false;
};

export type Bloque = Base &
  (
    | {tipo: 'titulo'; lineas: LineaEsp[]; tamano?: number; rotacion?: number; sub?: string; texto?: string}
    | {tipo: 'tarjeta'; titulo: string; texto: string; icono?: string; fuente?: string; color?: string; ancho?: number}
    | {tipo: 'tarjetas'; titulo?: string; items: {titulo: string; texto: string; icono?: string; fuente?: string; color?: string; desde?: Cue}[]}
    | {tipo: 'lista'; titulo?: string; items: {texto: string; desde: Cue; icono?: string}[]}
    | {tipo: 'cuadricula'; titulo?: string; items: {icono: string; texto: string; desde: Cue}[]}
    | {tipo: 'numero'; n: number; total?: number; texto: string}
    | {tipo: 'cifra'; valor: string; texto: string; fuente?: string; color?: string}
    | {tipo: 'hoja'; hoja: Record<string, unknown>}
    | {
        tipo: 'codigo';
        codigo: string;
        /** Código que ya está escrito cuando aparece el bloque (el resto se escribe con la voz). */
        previo?: string;
        archivo?: string;
        velocidad?: number;
        tamano?: number;
        ancho?: number;
        resaltar?: {lineas: number[]; desde: Cue; hasta?: Cue}[];
        /** Salida de la terminal a la derecha del código. */
        salida?: {texto: string; desde: Cue; color?: string}[];
        salidaY?: number;
        tituloSalida?: string;
      }
    | {tipo: 'terminal'; lineas: {texto: string; desde: Cue; color?: string}[]; titulo?: string; ancho?: number}
    | {tipo: 'chat'; mensajes: {rol: 'yo' | 'ia'; texto: string; desde: Cue; duracion?: number}[]; titulo?: string; panel?: boolean}
    | {
        tipo: 'comparar';
        titulo?: string;
        izq: {titulo: string; icono?: string; color?: string; desde?: Cue; items: {texto: string; desde: Cue; icono?: string}[]};
        der: {titulo: string; icono?: string; color?: string; desde?: Cue; items: {texto: string; desde: Cue; icono?: string}[]};
      }
    | {tipo: 'formula'; formula: string; titulo?: string; escribir?: boolean; partes?: {texto: string; nota: string; desde: Cue; ocurrencia?: number}[]}
    | {tipo: 'cronologia'; titulo?: string; items: {fecha: string; texto: string; desde: Cue; icono?: string; color?: string}[]}
    | {tipo: 'teclas'; teclas: string[]; texto?: string}
    | {tipo: 'barras'; titulo?: string; items: {etiqueta: string; valor: number}[]; ancho?: number; alto?: number; x?: number; y?: number}
    | {tipo: 'cortinilla'; titulo?: string}
    | {tipo: 'cierre'; siguiente: string; suscribir?: Cue; /** Cuándo aparece la píldora "edwinortiz.net/tienda". */ web?: Cue}
    /** `src`: ruta en public/ o 'img:nombre' de la biblioteca abierta (scripts/medios.py). */
    | {tipo: 'imagenes'; titulo?: string; items: {src: string; pie?: string; desde: Cue; ancho?: number; alto?: number}[]}
    /** Foto o ilustración de la biblioteca ('img:nombre'), sola o con título y texto al lado. Lleva el crédito encima. */
    | {tipo: 'foto'; src: string; titulo?: string; texto?: string; pie?: string; lado?: 'izq' | 'der'; ajuste?: 'cover' | 'contain'}
    | {tipo: 'etiquetas'; titulo?: string; columnas?: number; items: {codigo: string; producto: string; ubicacion: string; qr: string; barras: string; desde: Cue}[]}
    | {
        tipo: 'movil';
        app?: string;
        pestana?: string;
        items?: {texto: string; sub?: string; desde: Cue; online?: boolean; icono?: string}[];
        mensajes?: {rol: 'yo' | 'ia'; texto: string; desde: Cue}[];
        notas?: {texto: string; desde: Cue; icono?: string}[];
        qr?: {src: string; desde: Cue; pie?: string};
      }
    | {
        tipo: 'editorpq';
        consulta?: string;
        consultas?: string[];
        estados: {desde: Cue; columnas: string[]; filas: (string | number | null)[][]; resaltarCol?: number[]; resaltarFila?: number[]}[];
        pasos: {texto: string; desde: Cue}[];
        botones?: {pestana: string; texto: string; desde: Cue; hasta?: Cue}[];
        anchos?: number[];
      }
    | {tipo: 'tienda'; texto?: string}
    | {tipo: 'resumen'; titulo?: string; ideas: {texto: string; desde: Cue}[]}
    | {tipo: 'errores'; titulo?: string; items: {mal: string; bien: string; desde: Cue}[]}
    | {tipo: 'logo'; texto?: string}
    | {tipo: 'pildora'; texto: string; abajo?: boolean; tamano?: number}
  );

/** Fondos disponibles (ver Fondo en Basicos.tsx). */
export type NombreFondo = 'naranja' | 'azul' | 'claro' | 'oscuro' | 'verde' | 'morado' | 'turquesa' | 'noche' | 'coral' | 'cuadricula' | 'indigo';

export type EspecEscena = {
  fondo?: NombreFondo;
  sinSubtitulos?: boolean;
  /** false = sin efectos de sonido en esta escena. */
  sonidos?: boolean;
  /** Etiqueta "PASO N" arriba a la izquierda. */
  paso?: {n: number | string; texto?: string; prefijo?: string; en?: Cue};
  bloques: Bloque[];
};

export type EspecShort = {
  id: string;
  /** Escena del video largo que se reutiliza (su audio: no gasta créditos). */
  escena: string;
  /** Palabra donde empieza el Short (recorta lo anterior). */
  desde?: Cue;
  gancho: LineaEsp[];
};

export type EspecMiniatura = {
  lineas: LineaEsp[];
  pildora?: string;
  insignia?: string;
  /** Fondo de la miniatura (por defecto, naranja) y lado del apoyo visual (por defecto, izquierda). */
  fondo?: NombreFondo;
  apoyoA?: 'izq' | 'der';
  /** Sticker grande con el resultado o la emoción (p. ej. '= 80 ✅', '¡ERROR!'). */
  sticker?: string;
  /** Color del marco grueso alrededor de la miniatura. */
  marco?: string;
  /** Apoyo visual: mini hoja de Excel o mini código. */
  filas?: (string | number)[][];
  formula?: string;
  resaltarFila?: number;
  codigo?: string;
  /** Apoyo visual de la biblioteca abierta: ícono ('fluent-emoji:robot') o foto ('img:nombre'). */
  figura?: string;
};

export type EspecEpisodio = {
  canal: string;
  slug: string;
  /** Id de la composición en Remotion (p. ej. 'EdwinO-FormulasConIA'). */
  id: string;
  manifest: Manifest;
  escenas: Record<string, EspecEscena>;
  /** Fondo de las escenas que no definen el suyo (para variar el look entre videos). */
  fondoBase?: NombreFondo;
  /** Shorts viejos (escena 16:9 incrustada). Los nuevos van en `verticales`. */
  shorts: EspecShort[];
  /** Shorts verticales nativos, con guion y voz propios (regla desde el 28 nov 2026). */
  verticales?: EspecVertical[];
  miniatura: EspecMiniatura;
};

/* ───────── Shorts verticales nativos (1080×1920) ───────── */

export type CeldaV = {ref: string; valor: string | number; desde?: Cue; hasta?: Cue; negrita?: boolean; fondo?: string; color?: string; alinear?: 'left' | 'right' | 'center'};

export type BloqueV = Base &
  (
    /** Título gigante apilado (gancho). `icono`: ícono de la biblioteca o emoji encima. */
    | {tipo: 'gancho'; lineas: LineaEsp[]; icono?: string; sub?: string}
    /** Hoja de Excel compacta pensada para vertical: pocas columnas, letra grande, barra de fórmulas que envuelve. */
    | {
        tipo: 'hoja';
        archivo?: string;
        /** Anchos de columna en px (la suma debería rondar 860). La primera columna es `primeraCol`. */
        anchos: number[];
        primeraCol?: string;
        filas?: number;
        celdas: CeldaV[];
        escritura?: {celda: string; texto: string; desde: Cue; duracion?: number; enter?: Cue}[];
        resaltes?: {rango: string; desde: Cue; hasta?: Cue; color?: string}[];
        notas?: {texto: string; desde: Cue; hasta?: Cue; color?: string}[];
        /** Fórmula fija en la barra (cuando no hay escritura). */
        fx?: string;
      }
    /** Fórmula grande partida en renglones, con notas por parte. */
    | {tipo: 'formula'; formula: string; titulo?: string; partes?: {texto: string; nota: string; desde: Cue; color?: string}[]}
    | {tipo: 'cifra'; valor: string; texto: string; color?: string; icono?: string}
    | {tipo: 'lista'; titulo?: string; items: {texto: string; desde: Cue; icono?: string}[]}
    | {tipo: 'comparar'; arriba: {titulo: string; texto: string; icono?: string; color?: string}; abajo: {titulo: string; texto: string; icono?: string; color?: string; desde: Cue}}
    | {tipo: 'teclas'; teclas: string[]; texto?: string}
    | {tipo: 'icono'; icono: string; texto?: string; sub?: string}
    | {tipo: 'foto'; src: string; titulo?: string; texto?: string}
    /** Cierre: logo, «video completo en el canal», tienda y «sígueme». */
    | {tipo: 'cta'; texto?: string}
    | {tipo: 'pildora'; texto: string; abajo?: boolean}
  );

export type EspecEscenaV = {fondo?: NombreFondo; bloques: BloqueV[]};

export type EspecVertical = {
  id: string;
  /** Manifest de la voz propia del Short (episodios/<slug>/short-N/audio/manifest.json). */
  manifest: Manifest;
  /** Etiqueta fija arriba (p. ej. 'EXCEL · SUMA'). */
  cabecera?: string;
  fondo?: NombreFondo;
  escenas: Record<string, EspecEscenaV>;
};
