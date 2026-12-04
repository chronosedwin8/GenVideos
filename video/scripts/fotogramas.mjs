// Renderiza fotogramas de revisión con un solo bundle.
// Uso: node scripts/fotogramas.mjs <lista.tsv: id \t frame \t ... \t nombre> <carpeta_salida> [escala]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [lista, salida, escala = '0.5'] = process.argv.slice(2);
fs.mkdirSync(salida, {recursive: true});
const filas = fs.readFileSync(lista, 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split('\t'));
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comps = {};
for (const [id, frame, , nombre] of filas) {
  comps[id] ??= await selectComposition({serveUrl, id});
  const archivo = path.join(salida, `${(nombre ?? id).replaceAll('/', '_')}_${frame}.png`);
  await renderStill({serveUrl, composition: comps[id], frame: Math.min(Number(frame), comps[id].durationInFrames - 1), output: archivo, scale: Number(escala)});
  console.log('✓', archivo);
}
