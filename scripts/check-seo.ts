import { samplePages } from '../src/content/pageData';
import { routeManifest } from '../src/content/routes';

const errors: string[] = [];
const titles = new Set<string>();
const descriptions = new Set<string>();
const wordCount = (value: string) => value.trim().split(/\s+/).filter(Boolean).length;

for (const page of samplePages) {
  const route = routeManifest.find((entry) => entry.path === page.path);
  if (!route) errors.push(`${page.path}: missing from routes.manifest.json`);
  if (page.seo.title.length >= 60) errors.push(`${page.path}: title must be under 60 characters (${page.seo.title.length})`);
  if (page.seo.description.length < 140 || page.seo.description.length > 160) errors.push(`${page.path}: description must be 140–160 characters (${page.seo.description.length})`);
  if (titles.has(page.seo.title)) errors.push(`${page.path}: duplicate title`);
  if (descriptions.has(page.seo.description)) errors.push(`${page.path}: duplicate description`);
  titles.add(page.seo.title);
  descriptions.add(page.seo.description);

  const content = [page.hero.h1, page.hero.sub, page.answer, ...page.sections.flatMap((section) => [section.heading, section.intro ?? '', ...(section.paragraphs ?? []), ...(section.items ?? []).flatMap((item) => [item.title, item.body]), ...(section.steps ?? []).flatMap((step) => [step.title, step.body]), ...(section.bullets ?? [])]), ...page.faqs.flatMap((faq) => [faq.q, faq.a])].join(' ');
  const keyword = page.seo.primaryKeyword.toLocaleLowerCase();
  if (!page.hero.h1.toLocaleLowerCase().includes(keyword)) errors.push(`${page.path}: primary keyword missing from H1`);
  if (!content.split(/\s+/).slice(0, 100).join(' ').toLocaleLowerCase().includes(keyword)) errors.push(`${page.path}: primary keyword missing from first 100 words`);
  if (!page.sections.some((section) => section.heading.toLocaleLowerCase().includes(keyword))) errors.push(`${page.path}: primary keyword missing from a section heading`);
  if (wordCount(page.answer) < 40 || wordCount(page.answer) > 60) errors.push(`${page.path}: answer block must be 40–60 words (${wordCount(page.answer)})`);
}

if (errors.length) {
  console.error(`SEO check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`SEO check passed for ${samplePages.length} sample pages.`);
