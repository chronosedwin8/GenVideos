import type {EspecEpisodioCO} from '../motor-tipos';
import {episodio as elipse} from './elipse';
import {episodio as verticeParabola} from './vertice-parabola';

/** Episodios de Cursos online (@solucionarioclick). Root y `npm run validar` los toman de aquí. */
export const EPISODIOS_CO: EspecEpisodioCO[] = [verticeParabola, elipse];
