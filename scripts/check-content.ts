import { allPages, samplePages } from '../src/content/pageData';
import { pageImages } from '../src/content/shared/images';
import { existsSync } from 'node:fs';
import path from 'node:path';

const minimumWords: Record<string, number> = { ServicePage: 900, HubPage: 500, PackagePage: 600, IndustryPage: 800, LocationPage: 700, LegalPage: 250, BlogPostPage: 1200, CorePage: 500, AuditLandingPage: 500, PortfolioPage: 500 };
const errors: string[] = [];
const countWords = (values: string[]) => values.join(' ').replace(/https?:\/\/\S+/g, '').trim().split(/\s+/).filter(Boolean).length;
const banned = [/lorem ipsum/i, /\bTODO\b/i, /best in class/i];

for (const page of allPages) {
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
  const generated = pageImages[page.path];
  if (!generated) errors.push(`${page.path}: generated mockup and OG card are missing`);
  else if (generated) {
    if (!generated.alt.trim() || generated.width <= 0 || generated.height <= 0) errors.push(`${page.path}: generated mockup needs alt text and dimensions`);
    const candidates = generated.srcSet.split(',').map((item) => item.trim().split(/\s+/));
    if (candidates.length !== 3 || candidates.map((item) => item[1]).join(',') !== '640w,1024w,1600w') errors.push(`${page.path}: generated mockup needs 640/1024/1600 srcset variants`);
    for (const [src] of candidates) if (!existsSync(path.resolve('public', `.${src}`))) errors.push(`${page.path}: generated image file is missing: ${src}`);
    if (!existsSync(path.resolve('public', `.${generated.og}`))) errors.push(`${page.path}: generated OG card is missing: ${generated.og}`);
  }
  if (page.template === 'LegalPage' && !page.legalReview) errors.push(`${page.path}: legal drafts must show the owner review notice`);
}

const locationPages = allPages.filter((page) => page.template === 'LocationPage');
const shingles = (page: (typeof locationPages)[number]) => {
  const text = [page.hero.h1, page.hero.sub, page.answer, ...page.sections.flatMap((section) => [section.heading, section.intro ?? '', ...(section.paragraphs ?? []), ...(section.items ?? []).flatMap((item) => [item.title, item.body]), ...(section.steps ?? []).flatMap((step) => [step.title, step.body])]), ...page.faqs.flatMap((faq) => [faq.q, faq.a])]
    .join(' ').toLowerCase().replace(/https?:\/\/\S+/g, '').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  const result = new Set<string>();
  for (let i = 0; i <= text.length - 5; i++) result.add(text.slice(i, i + 5).join(' '));
  return result;
};
const locationShingles = locationPages.map((page) => ({ page, text: shingles(page) }));
let maxLocationSimilarity = 0;
for (let i = 0; i < locationShingles.length; i++) for (let j = i + 1; j < locationShingles.length; j++) {
  const left = locationShingles[i];
  const right = locationShingles[j];
  let intersection = 0;
  for (const phrase of left.text) if (right.text.has(phrase)) intersection++;
  const union = left.text.size + right.text.size - intersection;
  const similarity = union ? intersection / union : 0;
  maxLocationSimilarity = Math.max(maxLocationSimilarity, similarity);
  if (similarity > 0.4) errors.push(`${left.page.path} and ${right.page.path}: location-page five-word shingle Jaccard similarity is ${(similarity * 100).toFixed(1)}%; maximum is 40%`);
}

const templates = new Set(samplePages.map((page) => page.template));
if (templates.size !== 7) errors.push(`Expected one sample page for seven templates; found ${templates.size}`);

if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Content check passed for ${allPages.length} content pages. Highest location-page five-word shingle Jaccard similarity: ${(maxLocationSimilarity * 100).toFixed(1)}%.`);
