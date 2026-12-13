import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { allPages } from '../src/content/pageData';
import { routeManifest } from '../src/content/routes';
import { canonicalUrl, site } from '../src/content/site';

const pagesByPath = new Map(allPages.map((page) => [page.path, page]));
const pages = routeManifest.map((route) => {
  const page = pagesByPath.get(route.path);
  const description = page?.seo.description ?? (route.path === '/' ? site.description : 'Browse Websitter blog articles and practical digital guides.');
  return `- [${route.name}](${canonicalUrl(route.path)}): ${description}`;
}).join('\n');
const llms = `# ${site.name}\n\n> ${site.description}\n\nThis file lists public website pages for language models and other automated readers. Use the linked page as the source of truth. Do not infer client results, service availability, prices, addresses or professional advice beyond the page content.\n\n## Pages\n\n${pages}\n`;
await writeFile(path.join(process.cwd(), 'dist', 'llms.txt'), llms, 'utf8');
console.log(`Generated llms.txt with ${routeManifest.length} page links.`);
