import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { allPages } from '../src/content/pageData';
import { routeManifest } from '../src/content/routes';
import { canonicalUrl } from '../src/content/site';

const errors: string[] = [];
const sitemap = await readFile(path.resolve('dist/sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const expectedUrls = routeManifest.map(({ path: routePath }) => canonicalUrl(routePath));
if (new Set(sitemapUrls).size !== sitemapUrls.length) errors.push('sitemap.xml contains duplicate URLs');
if (JSON.stringify([...sitemapUrls].sort()) !== JSON.stringify([...expectedUrls].sort())) errors.push(`sitemap.xml does not contain the exact ${routeManifest.length}-route manifest set`);
const lastmodByUrl = new Map([...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([_, block]) => {
  const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '';
  const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  return [loc, lastmod] as const;
}));
for (const page of allPages) {
  const lastmod = lastmodByUrl.get(canonicalUrl(page.path));
  if (lastmod !== page.updated) errors.push(`${page.path}: sitemap lastmod is missing or does not match page data`);
}

const robots = await readFile(path.resolve('dist/robots.txt'), 'utf8');
if (!robots.includes('Sitemap: https://websitter.in/sitemap.xml')) errors.push('robots.txt is missing the canonical sitemap URL');
const llms = await readFile(path.resolve('dist/llms.txt'), 'utf8');
for (const route of routeManifest) if (!llms.includes(`(${canonicalUrl(route.path)})`)) errors.push(`llms.txt is missing ${route.path}`);
const manifest = JSON.parse(await readFile(path.resolve('dist/site.webmanifest'), 'utf8')) as { icons?: { src: string; sizes: string }[] };
for (const icon of manifest.icons ?? []) {
  try { await stat(path.resolve('dist', icon.src.replace(/^\/+/, ''))); }
  catch { errors.push(`site.webmanifest icon is missing: ${icon.src}`); }
}
if (manifest.icons?.length !== 2 || !manifest.icons.some((icon) => icon.sizes === '192x192') || !manifest.icons.some((icon) => icon.sizes === '512x512')) errors.push('site.webmanifest must declare the 192px and 512px PNG icons');
const favicon = await readFile(path.resolve('dist/favicon.svg'), 'utf8');
if (!favicon.includes('<svg') || !favicon.includes('</svg>')) errors.push('favicon.svg is missing or invalid');

if (errors.length) {
  console.error(`SEO asset check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`SEO asset check passed for ${routeManifest.length} sitemap/llms links and site icon metadata.`);
