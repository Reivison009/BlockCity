import test from 'node:test';
import assert from 'node:assert/strict';
import { planBuild, readSettings, normalizeBaseUrl, seoMarkup } from '../scripts/lib/site.mjs';

test('modo local não inventa domínio, canonical ou sitemap', async () => {
  const settings = readSettings(); settings.site.baseUrl = '';
  const output = await planBuild(settings);
  assert.equal(output.has('sitemap.xml'), false);
  assert.doesNotMatch(output.get('index.html'), /rel="canonical"|property="og:url"/);
  assert.match(output.get('index.html'), /property="og:image"/);
});

test('publicação em subpasta mantém o prefixo em canonical, imagem e sitemap', async () => {
  const settings = readSettings(); settings.site.baseUrl = 'https://blockcity-test.github.io/portal/';
  const output = await planBuild(settings);
  assert.match(output.get('index.html'), /href="https:\/\/blockcity-test.github.io\/portal\/"/);
  assert.match(output.get('modos.html'), /https:\/\/blockcity-test.github.io\/portal\/modos.html/);
  assert.match(output.get('index.html'), /https:\/\/blockcity-test.github.io\/portal\/assets\/blockcity-logo.png/);
  assert.match(output.get('robots.txt'), /Sitemap: https:\/\/blockcity-test.github.io\/portal\/sitemap.xml/);
  assert.equal((output.get('sitemap.xml').match(/<loc>/g) || []).length, 14);
});

test('domínio inválido é rejeitado e caminho recebe barra final', () => {
  assert.equal(normalizeBaseUrl('https://blockcity-test.github.io/portal'), 'https://blockcity-test.github.io/portal/');
  for (const url of ['javascript:alert(1)', 'https://localhost/', 'https://example.com/', 'https://user:secret@host.com/', 'https://host.com/?x=1']) assert.throws(() => normalizeBaseUrl(url));
});

test('porta e cabeçalho são renderizados no HTML estático', async () => {
  const settings = readSettings();
  const output = await planBuild(settings);
  assert.match(output.get('jogar.html'), /id="server-port"[^>]*>\s*19132\s*</);
  for (const [file, body] of output) if (file.endsWith('.html')) {
    assert.match(body, /id="site-header"/);
    assert.match(body, /class="site-footer"/);
    assert.doesNotMatch(body, /\{\{|<!-- @(header|footer|assets|seo)/);
  }
});

test('metadados escapam caracteres de texto alternativo', () => {
  const tags = seoMarkup({baseUrl:'',shareImage:'assets/blockcity-logo.png',shareImageAlt:'Marca "BlockCity" & amigos'}, 'index.html');
  assert.match(tags, /&quot;BlockCity&quot; &amp; amigos/);
});
