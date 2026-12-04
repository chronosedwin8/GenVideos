// Valida con KaTeX (modo estricto) cada línea [PIZARRA] de los guiones de un episodio de cursos-online.
// Uso (desde video/): node scripts/validar_pizarra.mjs <canal> <slug>
// Falla si una línea no compila o si KaTeX advierte algo (símbolo sin métrica, unicode en modo matemático…).
import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';

const [canal = 'cursos-online', slug] = process.argv.slice(2);
if (!slug) {
  console.error('Uso: node scripts/validar_pizarra.mjs <canal> <slug>');
  process.exit(2);
}
const base = path.resolve('..', 'canales', canal, 'episodios', slug);
const guiones = [path.join(base, 'guion.md')];
for (const d of fs.readdirSync(base)) if (/^short-\d+$/.test(d)) guiones.push(path.join(base, d, 'guion.md'));

let errores = 0;
let total = 0;
for (const g of guiones) {
  if (!fs.existsSync(g)) continue;
  let escena = '';
  let modo = null;
  for (const linea of fs.readFileSync(g, 'utf8').split(/\r?\n/)) {
    const t = linea.trim();
    const m = t.match(/^##\s+ESCENA\s+(\d+)/i);
    if (m) {
      escena = m[1];
      modo = null;
      continue;
    }
    const e = t.match(/^\[([A-ZÁÉÍÓÚ]+)\]/);
    if (e) {
      modo = e[1];
      continue;
    }
    if (modo !== 'PIZARRA' || !t || t.startsWith('<!--')) continue;
    const tex = t.split('%%')[0].trim();
    total++;
    const avisos = [];
    try {
      katex.renderToString(tex, {
        displayMode: true,
        throwOnError: true,
        strict: (codigo, msg) => {
          avisos.push(`${codigo}: ${msg}`);
          return 'ignore';
        },
      });
    } catch (err) {
      avisos.push(String(err.message || err));
    }
    if (avisos.length) {
      errores++;
      console.log(`✗ ${path.relative(base, g)} · escena ${escena}\n   ${tex}\n   → ${avisos.join('\n   → ')}`);
    }
  }
}
console.log(`${total} líneas de tablero revisadas · ${errores} con problemas`);
process.exit(errores ? 1 : 0);
