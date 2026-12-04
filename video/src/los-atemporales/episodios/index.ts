import type {EpisodioA} from '../motor-tipos';
import {episodio as queEsHardware} from './que-es-hardware';
import {episodio as iaEnElAula} from './ia-en-el-aula';
import {episodio as queEsProgramar} from './que-es-programar';
import {episodio as planearClaseIA} from './planear-clase-ia';
import {episodio as cpuRamAlmacenamiento} from './cpu-ram-almacenamiento';
import {episodio as eticaIAEscuela} from './etica-ia-escuela';
import {episodio as buclesCondicionales} from './bucles-condicionales';
import {episodio as estrategiasIAEstudiantes} from './estrategias-ia-estudiantes';
// Lote ene 2027
import {episodio as graficarFracciones} from './graficar-fracciones';
import {episodio as sumarHomogeneas} from './sumar-fracciones-homogeneas';
import {episodio as sumarHeterogeneas} from './sumar-fracciones-heterogeneas';
import {episodio as multiplicarFracciones} from './multiplicar-fracciones';
import {episodio as dividirFracciones} from './dividir-fracciones';
import {episodio as mixtoFraccionDecimal} from './mixto-a-fraccion-y-decimal';
import {episodio as sumarMixtos} from './sumar-fracciones-mixtas';
import {episodio as decimalAFraccion} from './decimal-a-fraccion';
import {episodio as fraccionesVidaReal} from './fracciones-vida-real';
import {episodio as unidadesDeMedida} from './unidades-de-medida';
import {episodio as queEsElMetro} from './que-es-el-metro';
import {episodio as multiplosMetro} from './multiplos-submultiplos-metro';
import {episodio as queEsElKilogramo} from './que-es-el-kilogramo';
import {episodio as queEsLaLibra} from './que-es-la-libra';
import {episodio as velocidadDeLaLuz} from './velocidad-de-la-luz';
import {TEMPORADA9} from './temporada9';

/** Episodios de Los Atemporales hechos con el motor del canal (src/los-atemporales/motor.tsx). */
export const EPISODIOS_A: EpisodioA[] = [
  queEsHardware,
  iaEnElAula,
  queEsProgramar,
  planearClaseIA,
  cpuRamAlmacenamiento,
  eticaIAEscuela,
  buclesCondicionales,
  estrategiasIAEstudiantes,
  graficarFracciones,
  sumarHomogeneas,
  sumarHeterogeneas,
  multiplicarFracciones,
  dividirFracciones,
  mixtoFraccionDecimal,
  sumarMixtos,
  decimalAFraccion,
  fraccionesVidaReal,
  unidadesDeMedida,
  queEsElMetro,
  multiplosMetro,
  queEsElKilogramo,
  queEsLaLibra,
  velocidadDeLaLuz,
  ...TEMPORADA9,
];
