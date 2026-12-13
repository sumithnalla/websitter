import { allPages } from '../src/content/pageData';
import { routeManifest } from '../src/content/routes';

const errors: string[] = [];
const routes = new Set(routeManifest.map(({ path }) => path));
const inbound = new Set<string>();
const authoredPaths = new Set(allPages.map(({ path }) => path));
const staticRoutes = new Set(['/', '/blog/']);
for (const route of routeManifest) {
  if (!authoredPaths.has(route.path) && !staticRoutes.has(route.path)) errors.push(`${route.path}: manifest route has no registered page data`);
}
// Keep this list aligned with the persistent links in Navigation and Footer.
const sitewideLinks = ['/services/', '/packages/', '/about-us/', '/portfolio/', '/contact-us/', '/privacy-policy/', '/terms-and-conditions/', '/blog/', '/digital-marketing-agency-in-hyderabad/', '/website-development-company-in-hyderabad/', '/digital-marketing-for-real-estate-in-hyderabad/', '/digital-marketing-agency-in-hitech-city/'];
sitewideLinks.forEach((path) => inbound.add(path));

for (const page of allPages) {
  const route = routeManifest.find((entry) => entry.path === page.path);
  if (!route) errors.push(`${page.path}: page has no manifest route`);
  for (const target of page.related) {
    if (!routes.has(target)) errors.push(`${page.path}: related route does not exist: ${target}`);
    inbound.add(target);
  }
  for (const link of page.sections.flatMap((section) => section.links ?? [])) {
    if (!link.href.startsWith('/')) continue;
    if (!routes.has(link.href)) errors.push(`${page.path}: section link does not exist: ${link.href}`);
    inbound.add(link.href);
  }
  if (!['LegalPage', 'BlogPostPage'].includes(page.template) && page.related.length < 4) errors.push(`${page.path}: add a hub, three useful related links and a package link`);
  if (page.template === 'HubPage') {
    const children = routeManifest.filter((entry) => entry.parent === page.path);
    if (!children.length) errors.push(`${page.path}: hub has no manifest children`);
    for (const child of children) inbound.add(child.path);
  }
}

for (const sample of allPages) {
  const parent = routeManifest.find((entry) => entry.path === sample.path)?.parent;
  if (parent === '/blog/') inbound.add(sample.path);
  else if (!inbound.has(sample.path)) errors.push(`${sample.path}: no inbound link from sample data or its hub`);
}

if (errors.length) {
  console.error(`Link check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Link check passed for ${allPages.length} content pages; all ${routeManifest.length} manifest routes are covered and internal links are valid.`);
