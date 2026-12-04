import type {Bloque, BloqueV, CeldaV, Cue, EspecEscena, EspecEscenaV, LineaEsp} from '../../../comun/motor-tipos';

/**
 * Ayudas de la serie «Funciones esenciales de Excel» (edwin-o, ene–feb 2027).
 * Las fórmulas y resultados vienen de canales/edwin-o/episodios/funcion-<x>/ficha.md (verificados por COM).
 */

export const ENC = {negrita: true, fondo: '#E9F3EC'};
export const VERDE = {fondo: '#DFF7E7', color: '#0F5A32', negrita: true};
export const AMARILLO = {fondo: '#FFF3B0', negrita: true};
export const ROJO = {fondo: '#FDE2E2', color: '#B3261E', negrita: true};
export const der = 'right' as const;

const col = (c: string, k: number) => String.fromCharCode(c.charCodeAt(0) + k);

type OpcTabla = {desde?: Cue; derecha?: number[]; sinEnc?: boolean; estilo?: (fila: number, colum: number) => object | undefined};

/** Celdas de una tabla (HojaExcel 16:9 o vertical) desde su celda superior izquierda. La fila 0 es el encabezado. */
export const tabla = (inicio: string, filas: (string | number | null)[][], o: OpcTabla = {}) => {
  const m = /^([A-Z])(\d+)$/.exec(inicio);
  if (!m) throw new Error(`celda inválida ${inicio}`);
  const out: {ref: string; valor: string | number; desde: Cue; [k: string]: unknown}[] = [];
  filas.forEach((fila, i) =>
    fila.forEach((v, j) => {
      if (v === null) return;
      out.push({
        ref: `${col(m[1], j)}${+m[2] + i}`,
        valor: v,
        desde: o.desde ?? 0,
        ...(i === 0 && !o.sinEnc ? ENC : {}),
        ...(i > 0 && o.derecha?.includes(j) ? {alinear: der} : {}),
        ...(o.estilo?.(i, j) ?? {}),
      });
    }),
  );
  return out;
};

/** Celdas para la hoja vertical (mismo formato, tipado como CeldaV). */
export const tablaV = (inicio: string, filas: (string | number | null)[][], o: OpcTabla = {}) => tabla(inicio, filas, o) as unknown as CeldaV[];

/* ───────── Escenas que se repiten en toda la serie ───────── */

export const presentacion = (n: number, nombre: string, teaser: {titulo: string; texto: string; icono: string}, fondo?: EspecEscena['fondo']): EspecEscena => ({
  fondo,
  bloques: [
    {en: 0, tipo: 'cortinilla', titulo: 'Funciones esenciales de Excel'},
    {en: 'serie', tipo: 'titulo', lineas: [{texto: nombre, color: 'amarillo', tamano: nombre.length > 9 ? 190 : 250}, {texto: 'en Excel', color: 'blanco', tamano: 110}], sub: `Serie · ${n} de 10`},
    {en: 'quedate', tipo: 'tarjeta', icono: teaser.icono, titulo: teaser.titulo, texto: teaser.texto, color: 'magenta'},
  ],
});

export const sintaxis = (formula: string, titulo: string, partes: {texto: string; nota: string; desde: Cue; ocurrencia?: number}[], extra: Bloque[] = []): EspecEscena => ({
  bloques: [{en: 0, tipo: 'formula', titulo, formula, escribir: true, partes}, ...extra],
});

export const aporte = (titulo: string, texto: string, extra: Bloque[] = [], icono = 'fluent-emoji:man-teacher'): EspecEscena => ({
  fondo: 'azul',
  bloques: [{en: 0, tipo: 'tarjeta', icono, titulo, texto, color: 'magenta'}, ...extra],
});

export const reto = (texto: string, hoja?: Record<string, unknown>, cueHoja: Cue = 'tienes'): EspecEscena => ({
  fondo: 'oscuro',
  bloques: [
    {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:bullseye', titulo: 'Tu reto', texto, color: 'magenta'},
    ...(hoja ? [{en: cueHoja, tipo: 'hoja', hoja} as Bloque] : []),
    {en: 'comentarios', capa: true, tipo: 'pildora', texto: '💬 Déjala en los comentarios', abajo: true},
  ],
});

export const resumen = (ideas: [string, string, string], cues: [Cue, Cue, Cue] = ['uno', 'dos', 'tres']): EspecEscena => ({
  bloques: [{en: 0, tipo: 'resumen', titulo: 'Repasemos', ideas: ideas.map((texto, i) => ({texto, desde: cues[i]}))}],
});

export const canalYTienda = (fondo?: EspecEscena['fondo']): EspecEscena => ({
  fondo,
  bloques: [
    {en: 0, tipo: 'tarjeta', icono: 'fluent-emoji:television', titulo: 'Más a fondo en el canal', texto: 'Videos con pantallas reales de Excel, paso a paso.', color: 'azul'},
    {en: 'tienda', tipo: 'tienda', texto: 'Soluciones hechas en Excel'},
  ],
});

export const cierre = (siguiente: string): EspecEscena => ({
  bloques: [{en: 0, tipo: 'cierre', siguiente, suscribir: 'suscribete', web: 'poder'}],
});

/* ───────── Shorts verticales ───────── */

export const gancho = (lineas: LineaEsp[], icono?: string, sub?: string): EspecEscenaV => ({bloques: [{en: 0, tipo: 'gancho', lineas, icono, sub}]});

export const ctaV = (fondo?: EspecEscenaV['fondo']): EspecEscenaV => ({fondo, bloques: [{en: 0, tipo: 'cta'}]});

export const escenaV = (bloques: BloqueV[], fondo?: EspecEscenaV['fondo']): EspecEscenaV => ({fondo, bloques});
