import { build } from './lib/site.mjs';

try {
  const result = await build({ check: process.argv.includes('--check'), release: process.argv.includes('--release') });
  console.log(`${result.pages} páginas ${process.argv.includes('--check') ? 'conferidas' : 'geradas'}, menu e rodapé compartilhados, CSS consolidado.`);
  if (!result.seoReady) console.log('Modo local: defina baseUrl em config/site.json para gerar canonical, og:url e sitemap.xml.');
} catch (error) { console.error(error.message); process.exitCode = 1; }
