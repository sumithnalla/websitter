import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { allPages } from '../src/content/pageData';
import { routeManifest } from '../src/content/routes';
import { canonicalUrl } from '../src/content/site';

const errors: string[] = [];
const pagesByPath = new Map(allPages.map((page) => [page.path, page]));
const pageHtmlPath = (routePath: string) => routePath === '/'
  ? path.resolve('dist/index.html')
  : path.resolve('dist', routePath.replace(/^\/+|\/+$/g, ''), 'index.html');
for (const route of routeManifest) {
  let html: string;
  try {
    html = await readFile(pageHtmlPath(route.path), 'utf8');
  } catch {
    errors.push(`${route.path}: prerendered HTML is missing`);
    continue;
  }
  const match = html.match(/<script id="websitter-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!match) {
    errors.push(`${route.path}: JSON-LD script is missing`);
    continue;
  }
  let graph: Record<string, unknown>[];
  try {
    const parsed = JSON.parse(match[1]) as { '@context'?: string; '@graph'?: Record<string, unknown>[] };
    if (parsed['@context'] !== 'https://schema.org' || !Array.isArray(parsed['@graph'])) throw new Error('invalid JSON-LD graph root');
    graph = parsed['@graph'];
  } catch (error) {
    errors.push(`${route.path}: invalid JSON-LD (${error instanceof Error ? error.message : 'parse error'})`);
    continue;
  }
  if (!graph.some((node) => node['@type'] === 'Organization') || !graph.some((node) => node['@type'] === 'WebSite')) errors.push(`${route.path}: Organization and WebSite nodes are required`);
  for (const node of graph) {
    if (node['@context'] !== 'https://schema.org') errors.push(`${route.path}: schema node is missing schema.org context`);
    if (typeof node['@type'] !== 'string' || !node['@type']) errors.push(`${route.path}: schema node has no @type`);
  }
  const canonical = canonicalUrl(route.path);
  if (!html.includes(`<link rel="canonical" href="${canonical}" />`)) errors.push(`${route.path}: canonical URL does not match the route`);

  const page = pagesByPath.get(route.path);
  if (page?.faqs.length) {
    const faq = graph.find((node) => node['@type'] === 'FAQPage') as { mainEntity?: unknown[] } | undefined;
    const expected = page.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }));
    if (!faq || JSON.stringify(faq.mainEntity) !== JSON.stringify(expected)) errors.push(`${route.path}: FAQPage JSON-LD does not match the visible FAQ data`);
  }
  if (page?.template === 'LocationPage') {
    const service = graph.find((node) => node['@type'] === 'ProfessionalService') as { areaServed?: { name?: string }[] } | undefined;
    const localArea = page.hero.eyebrow.split('·').at(-1)?.trim();
    if (!service?.areaServed?.some((place) => place.name === localArea)) errors.push(`${route.path}: ProfessionalService areaServed does not include ${localArea}`);
  }
  if (page?.template === 'BlogPostPage') {
    const article = graph.find((node) => node['@type'] === 'Article') as { headline?: string; mainEntityOfPage?: string; datePublished?: string; dateModified?: string } | undefined;
    if (!article || article.headline !== page.hero.h1 || article.mainEntityOfPage !== canonical || article.datePublished !== page.updated || article.dateModified !== page.updated) errors.push(`${route.path}: Article JSON-LD fields do not match the page`);
  }
}

if (errors.length) {
  console.error(`Structured data check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Structured data check passed for all ${routeManifest.length} prerendered routes; FAQ, location and article data match page content.`);
