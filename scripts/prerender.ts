import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { RouteManifestEntry, routeManifest } from '../src/content/routes';
import { createPageMeta, renderHeadMarkup } from '../src/seo/Head';
import { getPageData } from '../src/content/pageData';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');
const templateCachePath = path.join(rootDir, 'dist-ssr', 'index-template.html');
const serverPath = pathToFileURL(path.join(rootDir, 'dist-ssr', 'entry-server.js')).href;
const { render } = await import(serverPath) as { render: (url: string) => string };
let template: string;
try {
  template = await readFile(templateCachePath, 'utf8');
} catch {
  template = await readFile(templatePath, 'utf8');
  await writeFile(templateCachePath, template, 'utf8');
}

if (!template.includes('<div id="root"></div>') || !template.includes('<!--PAGE_HEAD-->')) {
  throw new Error('The Vite HTML template is missing the root element or page-head marker.');
}

const testRoute: RouteManifestEntry = {
  path: '/test/',
  name: 'Prerender Test Route',
  priority: 'P1',
  group: 'test',
  template: 'TestPage',
  parent: null,
};
const routes = process.argv.includes('--test-route')
  ? [...routeManifest, testRoute]
  : routeManifest;

function injectPage(html: string, markup: string, meta: ReturnType<typeof createPageMeta>) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace('<!--PAGE_HEAD-->', renderHeadMarkup(meta))
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
}

for (const route of routes) {
  if (!route.path.startsWith('/') || route.path.includes('..')) {
    throw new Error(`Unsafe route path in manifest: ${route.path}`);
  }

  const markup = render(route.path);
  const meta = createPageMeta(route, route.path, getPageData(route.path));
  const html = injectPage(template, markup, meta);
  const outputDir = route.path === '/'
    ? distDir
    : path.resolve(distDir, `.${route.path}`);
  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, 'index.html'), html, 'utf8');
}

const notFoundMeta = createPageMeta(undefined, '/404/');
const notFoundHtml = injectPage(template, render('/__not-found__/'), notFoundMeta);
await writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`Prerendered ${routes.length} routes and a 404 page.`);
