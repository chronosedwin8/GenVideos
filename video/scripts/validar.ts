import {validarEpisodio} from '../src/comun/motor-plan';
import {EPISODIOS} from '../src/edwin-o/episodios/index';
import {validarVideoF} from '../src/fundales/motor-plan';
import {VIDEOS_FUNDALES} from '../src/fundales/videos/index';
import {validarEpisodioA} from '../src/los-atemporales/motor-plan';
import {EPISODIOS_A} from '../src/los-atemporales/episodios/index';

import {validarEpisodioCO} from '../src/cursos-online/motor-plan';
import {EPISODIOS_CO} from '../src/cursos-online/episodios/index';
import {mediosFaltantes} from '../src/comun/medios/catalogo';

// Íconos e imágenes de la biblioteca abierta que se citan pero no están en el catálogo.
const medios = (datos: unknown) => mediosFaltantes(datos).map((m) => `falta el medio '${m}': python scripts/medios.py sincronizar (íconos) o imagen <id> <nombre> (fotos)`);

let total = 0;
for (const esp of EPISODIOS) {
  const errores = [...validarEpisodio(esp), ...medios(esp)];
  total += errores.length;
  console.log(`${errores.length ? '✗' : '✓'} ${esp.slug} (${esp.manifest.escenas.length} escenas, ${(esp.manifest.duracion_total / 60).toFixed(1)} min)`);
  errores.forEach((e) => console.log('   ' + e));
}
for (const v of VIDEOS_FUNDALES) {
  const errores = [...validarVideoF(v), ...medios(v)];
  total += errores.length;
  console.log(`${errores.length ? '✗' : '✓'} fundales/${v.slug} (${v.manifest.escenas.length} escenas, ${v.manifest.duracion_total.toFixed(0)} s)`);
  errores.forEach((e) => console.log('   ' + e));
}
for (const esp of EPISODIOS_A) {
  const errores = [...validarEpisodioA(esp), ...medios(esp)];
  total += errores.length;
  console.log(`${errores.length ? '✗' : '✓'} los-atemporales/${esp.slug} (${esp.manifest.escenas.length} escenas, ${(esp.manifest.duracion_total / 60).toFixed(1)} min)`);
  errores.forEach((e) => console.log('   ' + e));
}
for (const esp of EPISODIOS_CO) {
  const errores = [...validarEpisodioCO(esp), ...medios(esp)];
  total += errores.length;
  console.log(`${errores.length ? '✗' : '✓'} cursos-online/${esp.slug} (${esp.manifest.escenas.length} escenas, ${(esp.manifest.duracion_total / 60).toFixed(1)} min)`);
  errores.forEach((e) => console.log('   ' + e));
}
process.exit(total ? 1 : 0);
