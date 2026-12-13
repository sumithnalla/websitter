import { samplePages } from '../src/content/pageData';

const minimumWords: Record<string, number> = { ServicePage: 900, HubPage: 500, PackagePage: 600, IndustryPage: 800, LocationPage: 700, LegalPage: 250, BlogPostPage: 1200 };
const errors: string[] = [];
const countWords = (values: string[]) => values.join(' ').replace(/https?:\/\/\S+/g, '').trim().split(/\s+/).filter(Boolean).length;
const banned = [/lorem ipsum/i, /\bTODO\b/i, /best in class/i];

for (const page of samplePages) {
  const values = [page.hero.h1, page.hero.sub, page.answer, ...page.sections.flatMap((section) => [section.heading, section.intro ?? '', ...(section.paragraphs ?? []), ...(section.items ?? []).flatMap((item) => [item.title, item.body]), ...(section.steps ?? []).flatMap((step) => [step.title, step.body]), ...(section.bullets ?? []), ...(section.table ?? []).flatMap((col) => [col.heading, ...col.cells])]), ...page.faqs.flatMap((faq) => [faq.q, faq.a])];
  const total = countWords(values);
  const minimum = minimumWords[page.template] ?? 0;
  if (total < minimum) errors.push(`${page.path}: visible content is ${total} words; minimum is ${minimum}`);
  if (page.faqs.length < 5 || page.faqs.length > 7) errors.push(`${page.path}: expected 5–7 FAQs`);
  for (const faq of page.faqs) {
    const count = countWords([faq.a]);
    if (count < 40 || count > 80) errors.push(`${page.path}: FAQ answer “${faq.q}” is ${count} words; expected 40–80`);
  }
  for (const text of values) for (const pattern of banned) if (pattern.test(text)) errors.push(`${page.path}: prohibited placeholder or claim: ${pattern}`);
  for (const image of page.images) if (!image.src || !image.alt || image.width <= 0 || image.height <= 0) errors.push(`${page.path}: every image needs a source, descriptive alt text, width and height`);
  if (page.template === 'LegalPage' && !page.legalReview) errors.push(`${page.path}: legal drafts must show the owner review notice`);
}

const templates = new Set(samplePages.map((page) => page.template));
if (templates.size !== 7) errors.push(`Expected one sample page for seven templates; found ${templates.size}`);

if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Content check passed for ${samplePages.length} sample pages.`);
