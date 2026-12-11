import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parse } from 'parse5';
import postcss from 'postcss';
import { root, read, build, readSettings } from './lib/site.mjs';

const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };
const documents = new Map();
const walk = (node, callback) => { callback(node); for (const child of node.childNodes || []) walk(child, callback); };
const attributes = node => Object.fromEntries((node.attrs || []).map(a => [a.name, a.value]));

try {
  await build({ check: true, release: process.argv.includes('--release') });
  const pages = fs.readdirSync(root).filter(file => file.endsWith('.html'));
  for (const file of pages) {
    const ids = new Set(), refs = [], elements = [];
    const doc = parse(read(file), { onParseError: error => errors.push(`${file}: HTML inválido (${error.code}).`) });
    walk(doc, node => {
      if (!node.tagName) return;
      const attrs = attributes(node);
      elements.push({ node, attrs });
      if (attrs.id) { assert(!ids.has(attrs.id), `${file}: ID repetido: ${attrs.id}`); ids.add(attrs.id); }
      for (const attr of ['href', 'src']) if (attrs[attr]) refs.push(attrs[attr]);
      if (attrs.srcset) for (const candidate of attrs.srcset.split(',')) refs.push(candidate.trim().split(/\s+/)[0]);
      if (node.tagName === 'img') assert('alt' in attrs, `${file}: imagem sem texto alternativo.`);
      if (attrs['aria-controls']) for (const id of attrs['aria-controls'].split(/\s+/)) refs.push('#' + id);
    });
    assert(elements.filter(e => e.node.tagName === 'h1').length === 1, `${file}: precisa ter um único h1.`);
    assert(elements.some(e => e.node.tagName === 'title'), `${file}: título ausente.`);
    assert(elements.some(e => e.attrs.name === 'description' && e.attrs.content), `${file}: descrição ausente.`);
    assert(elements.some(e => e.attrs.property === 'og:image'), `${file}: prévia de compartilhamento ausente.`);
    documents.set(file, { ids, refs, elements });
  }
  let references = 0;
  for (const [file, doc] of documents) {
    for (const ref of doc.refs) {
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(ref)) continue;
      references++;
      const url = new URL(ref, 'https://local.invalid/' + file);
      const relative = decodeURIComponent(url.pathname).replace(/^\//, '') || 'index.html';
      const target = path.resolve(root, relative);
      assert(target.startsWith(root) && fs.existsSync(target), `${file}: referência ausente ${ref}`);
      if (url.hash && documents.has(relative)) assert(documents.get(relative).ids.has(decodeURIComponent(url.hash.slice(1))), `${file}: âncora ausente ${ref}`);
    }
  }
  const css = postcss.parse(read('assets/css/site.css'));
  css.walkDecls(decl => {
    for (const match of decl.value.matchAll(/url\(\s*["']?([^)'"\s]+)["']?\s*\)/g)) {
      if (/^(?:data:|https?:|#|\/\/)/.test(match[1])) continue;
      assert(fs.existsSync(path.resolve(root, 'assets/css', match[1].split(/[?#]/)[0])), `CSS: arquivo ausente ${match[1]}`);
    }
  });
  const news = JSON.parse(read('data/novidades.json'));
  assert(Array.isArray(news), 'Novidades precisam ser uma lista.');
  if (Array.isArray(news)) for (const [i, item] of news.entries()) {
    for (const key of ['title', 'description', 'tag']) assert(typeof item[key] === 'string' && item[key].trim(), `Notícia ${i + 1}: ${key} ausente.`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(item.date) && !Number.isNaN(Date.parse(item.date)) && new Date(item.date).toISOString().slice(0, 10) === item.date, `Notícia ${i + 1}: data inválida.`);
  }
  const jsFiles = fs.readdirSync(path.join(root, 'assets/js')).filter(f => f.endsWith('.js')).map(f => 'assets/js/' + f).concat('config/server-config.js');
  for (const file of jsFiles) execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'pipe' });
  const { server } = readSettings();
  assert(Number(server.bedrockPort) === 19132, 'A porta Bedrock configurada deve ser 19132, conforme confirmado pela administração.');
  if (errors.length) throw new Error(errors.join('\n'));
  console.log(`OK: ${pages.length} páginas, ${references} referências locais e âncoras, ${jsFiles.length} scripts, CSS e notícias válidos. HTML gerado atualizado.`);
} catch (error) { console.error(error.message); process.exitCode = 1; }
