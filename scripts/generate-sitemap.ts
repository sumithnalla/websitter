import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { routeManifest } from '../src/content/routes';
import { canonicalUrl } from '../src/content/site';
import { allPages } from '../src/content/pageData';

const xmlEscape = (value: string) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

const updatedByPath = new Map(allPages.map((page) => [page.path, page.updated]));
const urls = routeManifest.map(({ path: routePath }) => {
  const lastmod = updatedByPath.get(routePath);
  return `  <url><loc>${xmlEscape(canonicalUrl(routePath))}</loc>${lastmod ? `<lastmod>${xmlEscape(lastmod)}</lastmod>` : ''}</url>`;
}).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

await writeFile(path.join(process.cwd(), 'dist', 'sitemap.xml'), sitemap, 'utf8');
console.log(`Generated sitemap.xml with ${routeManifest.length} routes.`);
