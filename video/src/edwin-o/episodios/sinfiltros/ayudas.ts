import type {Bloque, Cue, EspecEscena, NombreFondo} from '../../../comun/motor-tipos';

/**
 * Ayudas de la serie «Excel sin filtros» (edwin-o, mar–jun 2027).
 * Todo dato en pantalla viene de canales/edwin-o/episodios/<slug>/codigo/resultados*.{md,txt} (pruebas reales).
 */
export {AMARILLO, ROJO, VERDE, ENC, der, tabla, tablaV, canalYTienda, cierre, ctaV, escenaV, gancho} from '../funciones/ayudas';

/** Presentación: cortinilla de la serie + título + tarjeta de «quédate hasta el final». */
export const presentacion = (n: number, teaser: {titulo: string; texto: string; icono: string}, fondo?: NombreFondo, cueTitulo: Cue = 'filtros'): EspecEscena => ({
  fondo,
  bloques: [
    {en: 0, tipo: 'cortinilla', titulo: 'Excel sin filtros'},
    {en: cueTitulo, tipo: 'titulo', lineas: [{texto: 'EXCEL', color: 'blanco', tamano: 150}, {texto: 'SIN FILTROS', color: 'amarillo', tamano: 190}], sub: `Mitos, errores y verdades · ${n}`},
    {en: 'quedate', tipo: 'tarjeta', icono: teaser.icono, titulo: teaser.titulo, texto: teaser.texto, color: 'magenta'},
  ],
});

/** Píldora que acompaña toda pantalla de IA: es una recreación animada de una respuesta real. */
export const RECREACION: Bloque = {en: 0, capa: true, tipo: 'pildora', texto: '💬 Respuesta real · recreación', tamano: 40, sfx: false};

/** Chat con una respuesta real (recreación) + la píldora de aviso. */
export const chatReal = (titulo: string, mensajes: {rol: 'yo' | 'ia'; texto: string; desde: Cue; duracion?: number}[], en: Cue = 0): Bloque[] => [
  {en, tipo: 'chat', titulo: `${titulo} · respuesta real (recreada)`, mensajes, sfx: 'sfx:notificacion'},
];

export const aporte = (titulo: string, texto: string, extra: Bloque[] = [], icono = 'fluent-emoji:man-teacher'): EspecEscena => ({
  fondo: 'azul',
  bloques: [{en: 0, tipo: 'tarjeta', icono, titulo, texto, color: 'magenta'}, ...extra],
});

export const debate = (pregunta: string, fondo: NombreFondo = 'oscuro'): EspecEscena => ({
  fondo,
  bloques: [
    {en: 0, tipo: 'titulo', lineas: [{texto: 'TU TURNO', color: 'amarillo', tamano: 170}], sub: 'Déjalo en los comentarios'},
    {en: 0.6, capa: true, tipo: 'pildora', texto: `💬 ${pregunta}`, abajo: true, tamano: 46},
  ],
});

/** Veredicto: lo que sigue valiendo vs. lo que conviene dejar de hacer a la antigua. */
export const veredicto = (
  vale: {texto: string; desde: Cue}[],
  deja: {texto: string; desde: Cue}[],
  cueDeja: Cue,
): Bloque => ({
  en: 0,
  tipo: 'comparar',
  titulo: 'El veredicto',
  izq: {titulo: 'Sigue valiendo', icono: 'fluent-emoji:check-mark-button', color: 'verde', items: vale.map((v) => ({...v, icono: '✓'}))},
  der: {titulo: 'Deja de hacerlo así', icono: 'fluent-emoji:cross-mark', color: 'rojo', desde: cueDeja, items: deja.map((v) => ({...v, icono: '✗'}))},
});
