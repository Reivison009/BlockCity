import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import prettier from 'prettier';
import postcss from 'postcss';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export const read = file => fs.readFileSync(path.join(root, file), 'utf8');
export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function readSettings() {
  const context = { window: {} };
  vm.runInNewContext(read('config/server-config.js'), context, { timeout: 1000 });
  const server = context.window.BLOCK_CITY;
  if (!server?.address || !Number.isInteger(Number(server.bedrockPort)) || Number(server.bedrockPort) < 1 || Number(server.bedrockPort) > 65535) throw new Error('Endereço ou porta inválidos em config/server-config.js.');
  const site = JSON.parse(read('config/site.json'));
  site.baseUrl = normalizeBaseUrl(site.baseUrl);
  if (!site.shareImage || !fs.existsSync(path.join(root, site.shareImage))) throw new Error('Imagem de compartilhamento não encontrada.');
  return { server, site };
}

export function normalizeBaseUrl(value) {
  if (!value) return '';
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) throw new Error('baseUrl precisa ser uma URL HTTP(S), sem credenciais, parâmetros ou fragmentos.');
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || /(^|\.)(example\.(com|org|net)|invalid|test)$/.test(url.hostname)) throw new Error('Use o domínio público real em baseUrl.');
  return url.href.replace(/\/?$/, '/');
}

export function seoMarkup(site, filename) {
  const imageUrl = site.baseUrl ? new URL(site.shareImage, site.baseUrl).href : site.shareImage;
  const tags = [
    `<meta property="og:image" content="${escapeHtml(imageUrl)}">`,
    `<meta property="og:image:alt" content="${escapeHtml(site.shareImageAlt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(site.shareImageAlt)}">`,
  ];
  if (site.baseUrl) {
    const canonical = new URL(filename === 'index.html' ? './' : filename, site.baseUrl).href;
    tags.push(`<link rel="canonical" href="${escapeHtml(canonical)}">`, `<meta property="og:url" content="${escapeHtml(canonical)}">`);
  }
  return tags.join('\n');
}

export async function planBuild(settings = readSettings()) {
  const { server, site } = settings;
  const files = fs.readdirSync(path.join(root, 'src/pages')).filter(f => f.endsWith('.html')).sort();
  const outputs = new Map();
  const shared = Object.fromEntries(['header', 'footer', 'assets'].map(name => [name, read(`src/components/${name}.html`)]));
  for (const file of files) {
    let html = read('src/pages/' + file).replace(/<!-- @(header|footer|assets|seo) -->/g, (_, name) => name === 'seo' ? seoMarkup(site, file) : shared[name]);
    html = html.replace(/<!-- @(survival|creative)-photo -->/g, (_, mode) => {
      const image = `assets/screenshots/${mode}.webp`;
      if (!fs.existsSync(path.join(root, image))) return '';
      const label = mode === 'survival' ? 'Survival' : 'Creative';
      return `<figure class="mode-photo-actual"><img src="${image}" alt="Captura real do mundo ${label} do BlockCity" loading="lazy" width="1370" height="676"><figcaption>${label} do BlockCity · captura real</figcaption></figure>`;
    });
    html = html.replace(/\{\{(address|version|edition|bedrockPort|discordUrl)\}\}/g, (_, name) => escapeHtml(server[name]));
    html = html.replace(/<a\b([^>]*\bhref="([^"]+)"[^>]*)>/g, (tag, attrs, href) => href === file && attrs.includes('class="nav-link"') ? `<a${attrs} aria-current="page">` : tag);
    if (/\{\{[^}]+\}\}|<!-- @(header|footer|assets|seo)/.test(html)) throw new Error('Marcador não resolvido em ' + file);
    html = html.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Gerado por scripts/build.mjs. Edite src/pages/ e src/components/. -->');
    outputs.set(file, await prettier.format(html, { parser: 'html', printWidth: 100 }));
  }
  const css = read('src/styles/site.css');
  postcss.parse(css, { from: 'src/styles/site.css' });
  outputs.set('assets/css/site.css', '/* Gerado por scripts/build.mjs. Edite src/styles/site.css. */\n' + await prettier.format(css, { parser: 'css', printWidth: 100 }));
  outputs.set('robots.txt', 'User-agent: *\nAllow: /\n' + (site.baseUrl ? `\nSitemap: ${new URL('sitemap.xml', site.baseUrl).href}\n` : ''));
  if (site.baseUrl) {
    const urls = files.map(file => new URL(file === 'index.html' ? './' : file, site.baseUrl).href);
    outputs.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Gerado por scripts/build.mjs. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url => `  <url><loc>${escapeHtml(url)}</loc></url>`).join('\n') + '\n</urlset>\n');
  }
  return outputs;
}

export async function build({ check = false, release = false } = {}) {
  const settings = readSettings();
  if (release && !settings.site.baseUrl) throw new Error('Antes de publicar, preencha baseUrl em config/site.json com o endereço público real.');
  const outputs = await planBuild(settings);
  const stale = [];
  for (const [file, body] of outputs) {
    const target = path.join(root, file);
    if (check) { if (!fs.existsSync(target) || read(file) !== body) stale.push(file); }
    else { fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, body); }
  }
  const sitemap = path.join(root, 'sitemap.xml');
  if (!outputs.has('sitemap.xml') && fs.existsSync(sitemap)) {
    if (check) stale.push('sitemap.xml (domínio removido)');
    else if (read('sitemap.xml').includes('Gerado por scripts/build.mjs.')) fs.unlinkSync(sitemap);
    else throw new Error('Há um sitemap manual sem domínio configurado. Revise sitemap.xml.');
  }
  if (stale.length) throw new Error('Arquivos desatualizados: ' + stale.join(', ') + '. Execute node scripts/build.mjs.');
  return { pages: [...outputs.keys()].filter(f => f.endsWith('.html')).length, seoReady: Boolean(settings.site.baseUrl) };
}
