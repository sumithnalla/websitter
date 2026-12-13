import { useEffect } from 'react';
import { RouteManifestEntry } from '../content/routes';
import { canonicalUrl, site } from '../content/site';
import { PageData } from '../types/page';
import { routeManifest } from '../content/routes';
import { pageImages } from '../content/shared/images';

export type PageMeta = {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  schemas: Record<string, unknown>[];
  ogImage: string;
};

export function createPageMeta(route: RouteManifestEntry | undefined, pathname: string, page?: PageData): PageMeta {
  const isHome = pathname === '/';
  const title = page?.seo.title ?? (route
    ? isHome
      ? 'Websitter — Premium Web Design & Development Studio | India'
      : pathname === '/blog/' ? 'Websitter Blog: Practical Digital Guides' : `${route.name} | Websitter`
    : 'Page Not Found | Websitter');
  const description = isHome
    ? site.description
    : page?.seo.description ?? (pathname === '/blog/'
      ? 'Read practical Websitter guides on websites, digital marketing, search, creative work and business technology. Explore useful questions before choosing your next step.'
      : route
      ? `${route.name} by Websitter. Contact us to discuss your requirements.`
      : 'The page you are looking for does not exist or may have moved.');
  const organizationId = `${site.url}/#organization`;
  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': organizationId,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/images/brand/transp.png`,
      email: site.email,
      telephone: site.phoneInternational,
      sameAs: site.sameAs,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: { '@id': organizationId },
      inLanguage: 'en-IN',
    },
  ];

  if (isHome) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#professional-service`,
      name: site.name,
      url: `${site.url}/`,
      description: site.description,
      email: site.email,
      telephone: site.phoneInternational,
      areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
      provider: { '@id': organizationId },
    });
  }

  if (page && route) {
    const breadcrumbItems = page.path.split('/').filter(Boolean).map((segment, index, segments) => {
      const crumbPath = `/${segments.slice(0, index + 1).join('/')}/`;
      const crumbRoute = routeManifest.find((candidate) => candidate.path === crumbPath);
      return { '@type': 'ListItem', position: index + 2, name: crumbRoute?.name ?? segment.replaceAll('-', ' '), item: canonicalUrl(crumbPath) };
    });
    schemas.push({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') }, ...breadcrumbItems],
    });

    if (page.faqs.length) schemas.push({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: page.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });

    if (['ServicePage', 'IndustryPage', 'PackagePage'].includes(page.template)) schemas.push({
      '@context': 'https://schema.org', '@type': 'Service', name: page.hero.h1,
      description: page.seo.description, provider: { '@id': organizationId },
      areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
      url: canonicalUrl(page.path),
    });

    if (page.template === 'LocationPage') {
      const localArea = page.hero.eyebrow.split('·').at(-1)?.trim();
      const areaServed = Array.from(new Set([...site.areaServed, ...(localArea ? [localArea] : [])]));
      schemas.push({
        '@context': 'https://schema.org', '@type': 'ProfessionalService',
        name: site.name, url: canonicalUrl(page.path), description: page.seo.description,
        provider: { '@id': organizationId }, areaServed: areaServed.map((name) => ({ '@type': 'Place', name })),
      });
    }

    if (page.template === 'HubPage') {
      const children = routeManifest.filter((candidate) => candidate.parent === page.path);
      schemas.push({
        '@context': 'https://schema.org', '@type': 'CollectionPage', name: page.hero.h1,
        url: canonicalUrl(page.path), mainEntity: { '@type': 'ItemList', itemListElement: children.map((child, index) => ({ '@type': 'ListItem', position: index + 1, name: child.name, url: canonicalUrl(child.path) })) },
      });
    }

    if (page.template === 'BlogPostPage') schemas.push({
      '@context': 'https://schema.org', '@type': 'Article', headline: page.hero.h1,
      description: page.seo.description, author: { '@type': 'Organization', name: site.name, '@id': organizationId },
      publisher: { '@id': organizationId }, datePublished: page.updated, dateModified: page.updated,
      mainEntityOfPage: canonicalUrl(page.path),
    });
  }

  return {
    title,
    description,
    canonical: canonicalUrl(pathname),
    robots: route && !page?.seo.noindex ? 'index, follow' : 'noindex, follow',
    schemas,
    ogImage: (page && pageImages[page.path]?.og) || page?.seo.ogImage || site.defaultOgImage,
  };
}

const escapeHtml = (value: string) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

export function renderHeadMarkup(meta: PageMeta) {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const canonical = escapeHtml(meta.canonical);
  const image = escapeHtml(meta.ogImage.startsWith('http') ? meta.ogImage : `${site.url}${meta.ogImage}`);
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.schemas })
    .replace(/</g, '\\u003c');

  return [
    `<title>${title}</title>`,
    `<meta name="title" content="${title}" />`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${meta.robots}" />`,
    `<meta name="theme-color" content="#000000" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="${meta.ogImage.endsWith('.svg') ? 'image/svg+xml' : 'image/webp'}" />`,
    `<meta property="og:image:width" content="${meta.ogImage.includes('-og.') ? '1200' : '1521'}" />`,
    `<meta property="og:image:height" content="${meta.ogImage.includes('-og.') ? '630' : '832'}" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${canonical}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script id="websitter-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ].join('\n  ');
}

export default function Head({ meta }: { meta: PageMeta }) {
  useEffect(() => {
    document.title = meta.title;

    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        const [key, name] = selector.match(/\[(name|property)="([^"]+)"\]/)!.slice(1);
        element.setAttribute(key, name);
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    setMeta('meta[name="title"]', 'content', meta.title);
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[name="robots"]', 'content', meta.robots);
    setMeta('meta[property="og:url"]', 'content', meta.canonical);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:image"]', 'content', meta.ogImage.startsWith('http') ? meta.ogImage : `${site.url}${meta.ogImage}`);
    setMeta('meta[name="twitter:url"]', 'content', meta.canonical);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:image"]', 'content', meta.ogImage.startsWith('http') ? meta.ogImage : `${site.url}${meta.ogImage}`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonical;

    let jsonLd = document.getElementById('websitter-jsonld') as HTMLScriptElement | null;
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.id = 'websitter-jsonld';
      jsonLd.type = 'application/ld+json';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.schemas });
  }, [meta]);

  return null;
}
