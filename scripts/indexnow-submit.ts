import * as fs from 'node:fs';
import * as path from 'node:path';

const INDEXNOW_KEY = '7781c1b9a7e2463d97e1fb18fa4607f9';
const HOST = 'colorindofeh.rogeriomaciel.com.br';
const SITEMAP_PATH = path.resolve(process.cwd(), 'sitemap.xml');

async function submitIndexNow() {
  console.log('🚀 [IndexNow] Submetendo sitemap de Colorindo a Fé para Bing, Yandex & ChatGPT Search...');

  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error('❌ Sitemap não encontrado.');
    process.exit(1);
  }

  const sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  const locMatches = [...sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g)];
  const urls = locMatches.map(m => m[1].trim());

  console.log(`📋 Total de URLs no sitemap: ${urls.length}`);

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
    urlList: urls
  };

  const endpoints = [
    { name: 'IndexNow Global (api.indexnow.org)', url: 'https://api.indexnow.org/indexnow' },
    { name: 'Bing Direct (www.bing.com/indexnow)', url: 'https://www.bing.com/indexnow' }
  ];

  for (const ep of endpoints) {
    try {
      console.log(`⚡ Enviando para ${ep.name}...`);
      const res = await fetch(ep.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload)
      });
      console.log(`Status HTTP: ${res.status} (${res.statusText})`);
    } catch (err: any) {
      console.error(`❌ Erro em ${ep.name}:`, err.message);
    }
  }
}

submitIndexNow();
