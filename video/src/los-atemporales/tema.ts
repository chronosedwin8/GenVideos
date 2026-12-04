import {loadFont as cargarLilita} from '@remotion/google-fonts/LilitaOne';
import {loadFont as cargarNunito} from '@remotion/google-fonts/Nunito';

// Fuentes del canal Los Atemporales (ver canales/los-atemporales/marca.md).
export const FUENTE_TITULO = cargarLilita('normal', {subsets: ['latin']}).fontFamily;
export const FUENTE_TEXTO = cargarNunito('normal', {weights: ['700', '900'], subsets: ['latin']}).fontFamily;

export const C = {
  rojo: '#E10600',
  rojoOscuro: '#A80000',
  amarillo: '#FFE600',
  turquesa: '#2EC4B6',
  turquesaOscuro: '#1E9488',
  noche: '#0B1B4D',
  nocheProfunda: '#060E2B',
  cian: '#38E1FF',
  verde: '#22B14C',
  naranja: '#F7941D',
  violeta: '#7B4DFF',
  blanco: '#FFFFFF',
  tinta: '#141414',
  arena: '#FFC93C',
};
