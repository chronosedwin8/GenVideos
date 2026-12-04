import catalogo from './catalogo.json';

/* Catálogo de medios abiertos (solo datos, sin React: lo usan los componentes y el validador de Node). */

export type IconoCat = {body: string; w: number; h: number; color: boolean};
export type ImagenCat = {archivo: string; w: number; h: number; titulo?: string; autor: string; licencia: string; credito: string};

export const ICONOS = (catalogo as unknown as {iconos: Record<string, IconoCat>}).iconos;
export const IMAGENES = (catalogo as unknown as {imagenes: Record<string, ImagenCat>}).imagenes;
/** Efectos de sonido de bibliotecas abiertas ('sfx:ding' → public/medios/sonidos/ding.mp3). */
export const SONIDOS = ((catalogo as unknown as {sonidos?: Record<string, {archivo: string}>}).sonidos ?? {}) as Record<string, {archivo: string}>;

const PATRON = /^(?:img|[a-z][a-z0-9]*(?:-[a-z0-9]+)*):[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** ¿El texto es una referencia a un medio ('fluent-emoji:robot', 'img:eniac') y no un emoji o un texto normal? */
export const esMedio = (v?: string): v is string => Boolean(v && PATRON.test(v));
export const imagenDe = (v: string): ImagenCat | undefined => (v.startsWith('img:') ? IMAGENES[v.slice(4)] : undefined);
export const existeMedio = (v: string) =>
  v.startsWith('img:') ? Boolean(IMAGENES[v.slice(4)]) : v.startsWith('sfx:') ? Boolean(SONIDOS[v.slice(4)]) : Boolean(ICONOS[v]);
/** Proporción ancho/alto de una imagen del catálogo (1 si no se conoce). */
export const proporcion = (src: string) => {
  const img = imagenDe(src);
  return img ? img.w / img.h : 1;
};

/** Recorre los datos de un episodio y devuelve las referencias de medios que no están en el catálogo. */
export const mediosFaltantes = (datos: unknown): string[] => {
  const faltan = new Set<string>();
  const visitar = (x: unknown) => {
    if (typeof x === 'string') {
      if (esMedio(x) && !existeMedio(x)) faltan.add(x);
    } else if (Array.isArray(x)) x.forEach(visitar);
    else if (x && typeof x === 'object') Object.entries(x).forEach(([k, v]) => k !== 'manifest' && visitar(v));
  };
  visitar(datos);
  return [...faltan];
};
