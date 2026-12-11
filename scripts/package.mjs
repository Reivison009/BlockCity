import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, build } from './lib/site.mjs';

const release = process.argv.includes('--release');
await build({ release });
execFileSync(process.execPath, [path.join(root, 'scripts/check.mjs'), ...(release ? ['--release'] : [])], { stdio: 'inherit' });
const output = path.resolve(root, 'dist');
if (path.dirname(output) !== path.resolve(root) || path.basename(output) !== 'dist') throw new Error('Diretório de publicação inesperado.');
if (fs.existsSync(output)) {
  if (!fs.existsSync(path.join(output, '.blockcity-generated'))) throw new Error('dist já existe e não foi criado pelo empacotador. Revise antes de substituir.');
  fs.rmSync(output, { recursive: true });
}
fs.mkdirSync(output);
const files = [];
function copy(relative) {
  const source = path.join(root, relative);
  if (fs.lstatSync(source).isSymbolicLink()) throw new Error('Link simbólico não permitido: ' + relative);
  if (fs.statSync(source).isDirectory()) {
    for (const name of fs.readdirSync(source)) copy(path.join(relative, name));
    return;
  }
  if (!/\.(html|css|js|json|png|svg|webp|jpe?g|gif|woff2?|ico)$/i.test(relative) && !['robots.txt', 'sitemap.xml'].includes(relative)) return;
  const target = path.join(output, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
  files.push(relative);
}
for (const file of fs.readdirSync(root).filter(file => file.endsWith('.html'))) copy(file);
for (const entry of ['assets', 'data', 'config/server-config.js', 'robots.txt']) copy(entry);
if (fs.existsSync(path.join(root, 'sitemap.xml'))) copy('sitemap.xml');
fs.writeFileSync(path.join(output, '.blockcity-generated'), 'Pasta gerada por scripts/package.mjs.\n');
console.log(`Publicação preparada em dist/: ${files.length} arquivos, sem fontes, dependências ou backups.`);
