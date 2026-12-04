// Lista, para cada Short vertical nativo, el frame (a 30 fps) en que se ve cada bloque de hoja o fórmula ya armado.
// Sirve para sacar fotogramas de revisión con `npx remotion still`.
import {planificar} from '../src/comun/motor-plan';
import {EPISODIOS} from '../src/edwin-o/episodios/index';

const filtro = process.argv[2];
for (const esp of EPISODIOS) {
  if (!esp.verticales?.length || (filtro && !esp.slug.includes(filtro))) continue;
  for (const v of esp.verticales) {
    for (const e of v.manifest.escenas) {
      const def = v.escenas[e.num];
      if (!def) continue;
      const plan = planificar(def, e.palabras, e.duracion);
      plan.forEach((b) => {
        const tipo = (b as {tipo: string}).tipo;
        if (tipo !== 'hoja' && tipo !== 'formula') return;
        const fin = Math.min(b.a, e.duracion);
        const t = e.inicio + Math.max(b.de + 0.6, fin - 0.4);
        console.log(`${esp.id}-${v.id}\t${Math.round(t * 30)}\t${tipo}\t${esp.slug}/${v.id}/${e.num}`);
      });
    }
  }
}
