import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { routeManifest } from '../src/content/routes';

const redirects = routeManifest
  .map(({ path: routePath }) => routePath)
  .filter((routePath) => routePath !== '/')
  .map((routePath) => `/${routePath.replace(/^\/+|\/+$/g, '')} ${routePath} 301`)
  .join('\n');

const content = `# Canonicalize every manifest route to its trailing-slash URL.\n${redirects}\n`;
await Promise.all([
  writeFile(path.join(process.cwd(), 'public', '_redirects'), content, 'utf8'),
  writeFile(path.join(process.cwd(), 'dist', '_redirects'), content, 'utf8'),
]);
console.log(`Generated Cloudflare Pages redirects for ${routeManifest.length - 1} routes.`);
